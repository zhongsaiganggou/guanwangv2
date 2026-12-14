#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
GSC 过桥脚本（中赛钢构）
------------------------------------------------
为什么需要它：云主机出口被挡在 Google 之外，GSC 拉不到；但本地 Windows 能。
于是让本地这台机器拉数 → 落成 docs/gsc-history/gsc-queries-YYYY-MM-DD.json → 直接 commit + push。
云主机下一轮 `git pull` 就能读到新数据，数据走 GitHub 过桥，不需要开白名单。

用法（在本地 Windows 的仓库根目录或任意位置执行）：
    python scripts\\gsc-bridge.py                  # 近 28 天，自动提交并推送
    python scripts\\gsc-bridge.py --days 90
    python scripts\\gsc-bridge.py --dry            # 只拉数据打印概要，不写文件、不提交
    python scripts\\gsc-bridge.py --no-push        # 写文件并提交，但不推送
    python scripts\\gsc-bridge.py --repo D:\\中赛钢构官网
    python scripts\\gsc-bridge.py --key D:\\中赛钢构官网\\credentials\\gsc-full-service-account.json

凭据查找顺序（找到即用）：
    --key 参数
    → 环境变量 GSC_SERVICE_ACCOUNT_KEY_PATH
    → <repo>/../credentials.env 中的 GSC_SERVICE_ACCOUNT_KEY_PATH
    → <repo>/credentials/gsc-full-service-account.json
    → <repo>/../gsc_keys/zhongsai-gsc-reader.json

依赖：google-auth（首选），或 cryptography / rsa（任一即可，用于签 JWT）。
    缺依赖会给出 pip 安装提示，不会静默失败。

安全：只读取密钥文件，不打印任何密钥内容；只 git add 本次生成的那一个 JSON 文件。
"""
import argparse
import base64
import json
import os
import pathlib
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

CST = timezone(timedelta(hours=8))
PROPERTY_DEFAULT = "sc-domain:zhongsai-steelstructure.com"
API = "https://searchconsole.googleapis.com/webmasters/v3/sites/{site}/searchAnalytics/query"
SCOPE = "https://www.googleapis.com/auth/webmasters.readonly"


# ---------------------------------------------------------------- 基础工具
def die(msg, code=1):
    print(f"[ERROR] {msg}", file=sys.stderr)
    sys.exit(code)


def info(msg):
    print(msg, flush=True)


def find_repo(start: pathlib.Path) -> pathlib.Path:
    """向上找带 .git 与 docs/gsc-history 的目录。"""
    for p in [start, *start.parents]:
        if (p / ".git").exists() and (p / "docs").is_dir():
            return p
    die("找不到仓库根目录（需要包含 .git 与 docs/）。请用 --repo 指定，例如 --repo D:\\中赛钢构官网")


def load_env_file(path: pathlib.Path) -> dict:
    out = {}
    if not path.exists():
        return out
    for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, _, v = line.partition("=")
            out[k.strip()] = v.strip().strip('"').strip("'")
    return out


def resolve_key(repo, cli_key):
    envfile = load_env_file(repo.parent / "credentials.env")
    envfile.update(load_env_file(repo / "credentials.env"))
    candidates = []
    if cli_key:
        candidates.append(pathlib.Path(cli_key))
    if os.environ.get("GSC_SERVICE_ACCOUNT_KEY_PATH"):
        candidates.append(pathlib.Path(os.environ["GSC_SERVICE_ACCOUNT_KEY_PATH"]))
    if envfile.get("GSC_SERVICE_ACCOUNT_KEY_PATH"):
        candidates.append(pathlib.Path(envfile["GSC_SERVICE_ACCOUNT_KEY_PATH"]))
    candidates += [
        repo / "credentials" / "gsc-full-service-account.json",
        repo / "credentials" / "gsc-reader.json",
        repo.parent / "gsc_keys" / "zhongsai-gsc-reader.json",
        pathlib.Path(r"D:\中赛钢构官网\credentials\gsc-full-service-account.json"),
    ]
    for c in candidates:
        if c and c.is_file():
            return c
    die(
        "找不到 GSC service account 密钥文件。请用 --key 指定，或在 credentials.env 里设置 "
        "GSC_SERVICE_ACCOUNT_KEY_PATH。已尝试：\n  " + "\n  ".join(str(c) for c in candidates if c)
    )


# ---------------------------------------------------------------- JWT / token
def _b64u(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode()


def _jwt_claims(sa):
    now = int(time.time())
    header = {"alg": "RS256", "typ": "JWT"}
    if sa.get("private_key_id"):
        header["kid"] = sa["private_key_id"]
    claims = {
        "iss": sa["client_email"],
        "scope": SCOPE,
        "aud": "https://oauth2.googleapis.com/token",
        "iat": now,
        "exp": now + 3600,
    }
    signing_input = f"{_b64u(json.dumps(header).encode())}.{_b64u(json.dumps(claims).encode())}"
    return signing_input, sa["private_key"]


def _sign(signing_input, pem):
    """按可用后端依次尝试签名。"""
    data = signing_input.encode()
    try:  # 1) cryptography
        from cryptography.hazmat.primitives import hashes, serialization
        from cryptography.hazmat.primitives.asymmetric import padding

        key = serialization.load_pem_private_key(pem.encode(), password=None)
        return key.sign(data, padding.PKCS1v15(), hashes.SHA256())
    except ImportError:
        pass
    try:  # 2) rsa + pyasn1（google-auth 的依赖）
        import rsa

        key = rsa.PrivateKey.load_pkcs1(pem.encode())
        return rsa.sign(data, key, "SHA-256")
    except ImportError:
        pass
    try:  # 3) google-auth 自带签名器
        from google.auth import crypt

        return crypt.RSASigner.from_service_account_info(
            {"private_key": pem, "private_key_id": "k"}
        ).sign(data)
    except ImportError:
        pass
    die(
        "缺少签名依赖。请安装任意一个即可：\n"
        "    pip install cryptography\n"
        "  或 pip install rsa\n"
        "  或 pip install google-auth"
    )


def get_token(sa):
    signing_input, pem = _jwt_claims(sa)
    assertion = f"{signing_input}.{_b64u(_sign(signing_input, pem))}"
    body = urllib.parse.urlencode(
        {"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": assertion}
    ).encode()
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=body,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)["access_token"]


# ---------------------------------------------------------------- API 取数
def query(token, site, start, end, dimension):
    rows, start_row, limit = [], 0, 25000
    url = API.format(site=urllib.parse.quote(site, safe=""))
    while True:
        payload = {
            "startDate": start,
            "endDate": end,
            "dimensions": [dimension],
            "rowLimit": limit,
            "startRow": start_row,
            "type": "web",
        }
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode(),
            headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=120) as r:
            batch = json.load(r).get("rows", [])
        rows += batch
        if len(batch) < limit:
            return rows
        start_row += limit


def normalize(rows):
    out = []
    for r in rows:
        out.append(
            {
                "keys": r.get("keys", []),
                "clicks": r.get("clicks", 0),
                "impressions": r.get("impressions", 0),
                "ctr": round(r.get("ctr", 0), 4),
                "position": round(r.get("position", 0), 1),
            }
        )
    return sorted(out, key=lambda x: -x["impressions"])


# ---------------------------------------------------------------- git
def run(cmd, cwd, check=True):
    p = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True, shell=False)
    if check and p.returncode != 0:
        die(f"命令失败：{' '.join(cmd)}\n{p.stdout}\n{p.stderr}")
    return p


def git_sync(repo: pathlib.Path, rel_file: str, end_date: str, do_push: bool):
    run(["git", "add", rel_file], repo)
    staged = run(["git", "diff", "--cached", "--name-only"], repo).stdout.strip()
    if not staged:
        info("内容与上一版一致，无改动，跳过提交。")
        return False
    run(["git", "commit", "-m", f"[CF-Pages-Skip] data: GSC export {end_date} (bridge)"], repo)
    info(f"已提交：{rel_file}")
    # 先 rebase 再推，避免被云主机的提交挡回去
    run(["git", "pull", "--rebase", "--autostash", "origin", "main"], repo, check=False)
    if do_push:
        p = run(["git", "push", "origin", "main"], repo, check=False)
        if p.returncode != 0:
            info("推送失败（可能需要登录或网络）：\n" + (p.stderr or p.stdout))
            return False
        info("已推送到 GitHub，云主机下一轮 git pull 即可读取。")
    else:
        info("已按 --no-push 跳过推送。")
    return True


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description="拉取 GSC 数据并推送回仓库（云主机出口被墙时的过桥方案）")
    ap.add_argument("--repo", help="仓库根目录，默认从脚本位置向上查找")
    ap.add_argument("--key", help="service account JSON 路径")
    ap.add_argument("--site", default=PROPERTY_DEFAULT, help=f"GSC 属性，默认 {PROPERTY_DEFAULT}")
    ap.add_argument("--days", type=int, default=28, help="窗口天数，默认 28")
    ap.add_argument("--end", help="窗口结束日 YYYY-MM-DD，默认 今天-3（GSC 有 2–3 天延迟）")
    ap.add_argument("--dry", action="store_true", help="只打印概要，不写文件、不提交")
    ap.add_argument("--no-push", action="store_true", help="提交但不推送")
    args = ap.parse_args()

    repo = pathlib.Path(args.repo).expanduser().resolve() if args.repo else find_repo(
        pathlib.Path(__file__).resolve().parent
    )
    info(f"仓库：{repo}")

    key_path = resolve_key(repo, args.key)
    info(f"密钥：{key_path.name}（内容不打印）")
    try:
        sa = json.loads(key_path.read_text(encoding="utf-8"))
    except Exception as e:
        die(f"密钥文件无法解析：{e}")
    if "client_email" not in sa or "private_key" not in sa:
        die("密钥文件缺少 client_email / private_key，确认是 service account JSON。")
    info(f"服务账号：{sa['client_email']}")

    end = args.end or (datetime.now(CST) - timedelta(days=3)).strftime("%Y-%m-%d")
    start = (datetime.strptime(end, "%Y-%m-%d") - timedelta(days=args.days - 1)).strftime("%Y-%m-%d")
    info(f"窗口：{start} ~ {end}（{args.days} 天）")

    try:
        token = get_token(sa)
        q = normalize(query(token, args.site, start, end, "query"))
        p = normalize(query(token, args.site, start, end, "page"))
    except Exception as e:
        hint = ""
        if isinstance(e, (TimeoutError, OSError)) or "timed out" in str(e).lower():
            hint = (
                "\n  网络到不了 Google。请确认：① 这台机器能正常打开 google.com；"
                "② 若走了代理，设置 HTTPS_PROXY 后重试；③ 本脚本必须在能连 Google 的机器上跑（云主机不行）。"
            )
        elif "403" in str(e) or "PERMISSION" in str(e).upper():
            hint = "\n  403：该服务账号可能没有此属性权限，去 GSC「设置 → 用户和权限」确认它是 Full 或 Restricted 用户。"
        die(f"GSC 取数失败：{type(e).__name__}: {e}{hint}")

    payload = {
        "property": args.site,
        "startDate": start,
        "endDate": end,
        "fetchedAt": datetime.now(CST).isoformat(timespec="seconds"),
        "queries": q,
        "pages": p,
        "aiPages": [],
        "aiQueries": [],
        "aiUnavailable": "Search Analytics API 不暴露生成式 AI 展现维度；需从 GSC UI 导出。",
    }

    info(f"\n查询词 {len(q)} 条，页面 {len(p)} 条")
    info(f"合计曝光 {sum(x['impressions'] for x in q)}，点击 {sum(x['clicks'] for x in q)}")
    info("\nTop 10 查询词：")
    for x in q[:10]:
        info(f"  {x['impressions']:6} imp {x['clicks']:3} clk pos {x['position']:5}  {x['keys'][0]}")
    info("\nTop 10 页面：")
    for x in p[:10]:
        info(f"  {x['impressions']:6} imp {x['clicks']:3} clk pos {x['position']:5}  {x['keys'][0]}")

    if not q and not p:
        info("\n[WARN] 窗口内没有任何数据行（新站或被限流）。不写入文件。")
        return

    if args.dry:
        info("\n--dry：不写文件、不提交。")
        return

    out_dir = repo / "docs" / "gsc-history"
    out_dir.mkdir(parents=True, exist_ok=True)
    out_file = out_dir / f"gsc-queries-{end}.json"
    out_file.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    info(f"\n已写入 {out_file.relative_to(repo)}")

    git_sync(repo, str(out_file.relative_to(repo)).replace("\\", "/"), end, not args.no_push)


if __name__ == "__main__":
    main()