/* Floating "My account" button. Add to any page: <script src="account.js" defer></script> */
(() => {
  if (document.getElementById('acct-link')) return;
  const a = document.createElement('a');
  a.id = 'acct-link'; a.href = 'my-orders.html'; a.textContent = 'My account';
  a.style.cssText = 'position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:95;padding:12px 18px;background:#A78BFA;color:#080808;font:600 14px system-ui,sans-serif;text-decoration:none';
  document.body.appendChild(a);
})();
