/**
 * email-copy.js
 * 邮箱“一键复制”交互：
 *  - 监听所有 [data-email-copy] 按钮，复制 data-email 中的地址
 *  - 提供“已复制 / Copied”toast 反馈（含剪贴板 API 降级方案）
 *  - 复制成功后上报 GA4 事件 contact_email_copy
 *  - 样式通过注入 <style> 自包含，不依赖各页面样式表
 */

const TOAST_ID = 'zs-email-toast';
const STYLE_ID = 'zs-email-copy-style';

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
.email-copy-toast{
  position:fixed;left:50%;bottom:88px;transform:translate(-50%,12px);
  background:rgba(16,24,40,.94);color:#fff;
  font-size:.875rem;line-height:1;font-weight:600;
  padding:12px 18px;border-radius:10px;
  box-shadow:0 8px 24px rgba(16,24,40,.28);
  opacity:0;visibility:hidden;pointer-events:none;
  transition:opacity .2s ease,transform .2s ease,visibility .2s;
  z-index:9999;max-width:88vw;
}
.email-copy-toast.show{opacity:1;visibility:visible;transform:translate(-50%,0);}
@media (min-width:1025px){.email-copy-toast{bottom:32px;}}
@media (prefers-reduced-motion:reduce){
  .email-copy-toast{transition:none;}
}
`;
  document.head.appendChild(style);
}

function ensureToast() {
  let toast = document.getElementById(TOAST_ID);
  if (toast) return toast;
  toast = document.createElement('div');
  toast.id = TOAST_ID;
  toast.className = 'email-copy-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  return toast;
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-9999px';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      /* 回退到 execCommand 方案 */
    }
  }
  return fallbackCopy(text);
}

function showToast(message) {
  const toast = ensureToast();
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function isZh() {
  return (document.documentElement.lang || 'en').toLowerCase().startsWith('zh');
}

export function initEmailCopy(root = document) {
  injectStyle();
  const buttons = root.querySelectorAll('[data-email-copy]');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    if (btn._zsEmailBound) return;
    btn._zsEmailBound = true;

    btn.addEventListener('click', async (event) => {
      event.preventDefault();
      const email = (btn.getAttribute('data-email') || '').trim();
      if (!email) return;

      const ok = await copyText(email);
      if (ok) {
        showToast(isZh() ? '邮箱已复制 ✓' : 'Email copied ✓');
        if (typeof window.trackEvent === 'function') {
          window.trackEvent('contact_email_copy', {
            destination: email,
            cta_text: (btn.getAttribute('data-cta-label') || btn.textContent || 'Copy email').trim().replace(/\s+/g, ' ').slice(0, 80),
          });
        }
      } else {
        showToast(isZh() ? '复制失败，请手动选择地址' : 'Copy failed — please select the address manually');
      }
    });
  });
}

function boot() {
  initEmailCopy(document);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}
