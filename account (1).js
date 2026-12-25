/* Floating account button. Add to any page: <script src="account.js" defer></script>
   Signed in  -> "ACCOUNT" (opens account.html)
   Signed out -> "SIGN IN" (opens Google sign-in, then returns to account.html) */
(() => {
  if (document.getElementById('acct-link')) return;
  let user = null;
  try { user = JSON.parse(localStorage.getItem('upcycled_user') || 'null'); } catch (e) { /* storage blocked */ }
  const a = document.createElement('a');
  a.id = 'acct-link';
  a.href = user && user.email ? 'account.html' : 'login.html?next=account.html';
  a.setAttribute('aria-label', user && user.email ? 'My account' : 'Sign in');
  const dot = document.createElement('i');
  dot.style.cssText = 'width:7px;height:7px;border-radius:50%;background:' + (user && user.email ? '#A78BFA' : '#858585') + ';flex:none';
  a.append(dot, document.createTextNode(user && user.email ? 'ACCOUNT' : 'SIGN IN'));
  a.style.cssText = 'position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:95;display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 18px;background:rgba(8,8,8,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#F1F0EB;border:1px solid #A78BFA;font:500 12px "DM Mono",ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em;text-decoration:none;transition:background .25s,color .25s';
  a.addEventListener('mouseenter', () => { a.style.background = '#A78BFA'; a.style.color = '#080808'; });
  a.addEventListener('mouseleave', () => { a.style.background = 'rgba(8,8,8,.82)'; a.style.color = '#F1F0EB'; });
  document.body.appendChild(a);
})();
