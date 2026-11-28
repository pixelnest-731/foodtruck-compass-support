'use strict';
// 運営者のお問い合わせ用メールアドレスに置き換えてください
const CONTACT_EMAIL = 'idm.online.35@gmail.com';
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.currentTarget;
  if (!f.reportValidity()) return;
  const d = new FormData(f);
  const clean = v => String(v || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, 2000);
  const subject = `[フードトラックコンパス] ${clean(d.get('kind'))}`;
  const body = `お名前：${clean(d.get('name'))}\nメール：${clean(d.get('email'))}\n\n${clean(d.get('body'))}`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
