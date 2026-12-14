@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0.."
echo === GSC 过桥：拉取数据 -> 写入 docs/gsc-history -> 提交并推送 ===
where python >nul 2>nul
if %errorlevel%==0 (
  python "scripts\gsc-bridge.py" %*
) else (
  py -3 "scripts\gsc-bridge.py" %*
)
echo.
echo 退出码：%errorlevel%
pause