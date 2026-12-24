/* Shared by every HENRY version (V1 to V5).
   endpoint:   to go live, put your sign-up URL here. Empty = preview, nothing is saved.
   showSwitch: the V1 to V5 switch at the top right. Set to false before real visitors arrive. */
window.BILLIONS = { endpoint: '', showSwitch: true };

{
const LIST = [['V1', 'Money gets messy', ''], ['V2', 'The night shift', 'v2/'], ['V3', 'A free Tuesday', 'v3/'], ['V4', 'Customer to owner', 'v4/'], ['V5', 'One fund, nine times', 'v5/']];
const root = new URL('.', document.currentScript.src).href, file = /github\.io$|billions/.test(location.hostname) ? '' : 'index.html';
const now = Math.max(0, LIST.findIndex(([, , p]) => p && location.pathname.includes('/' + p)));
window.BILLIONS.version = LIST[now][0].toLowerCase();

if (window.BILLIONS.showSwitch) {
  const css = document.createElement('style');
  css.textContent = `
.vs{position:fixed;z-index:51;top:14px;right:20px;height:54px;display:flex;align-items:center;font:500 15px/1 'Instrument Sans',Inter,system-ui,sans-serif}
.vs a{display:grid;place-items:center;width:36px;height:44px;text-decoration:none;color:#fff}
.vs .all{display:flex;padding:0 6px;border-radius:10px;background:rgba(11,19,38,.78);box-shadow:0 0 0 1px rgba(197,206,221,.22)}
.vs .all a{opacity:.72}.vs .all a:hover{opacity:1}
.vs .all a[aria-current]{opacity:1;font-weight:700;color:#ccff00}
.vb{display:none;border:0;background:none;color:#0b1326;font:600 15px/1 'Instrument Sans',Inter,system-ui,sans-serif;min-width:48px;min-height:44px;padding:0 8px;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1.5px}
.vm{position:fixed;z-index:52;right:12px;top:78px;margin:0;padding:6px;border:0;border-radius:10px;background:#f5f4f1;color:#0b1326;box-shadow:0 0 0 1px rgba(11,19,38,.1),0 24px 60px rgba(5,10,25,.35);font:500 16px/1.2 'Instrument Sans',Inter,system-ui,sans-serif;min-width:248px}
.vm[hidden]{display:none}
.vm a{display:flex;gap:14px;align-items:center;min-height:46px;padding:0 14px;border-radius:7px;color:inherit;text-decoration:none}
.vm a b{font-weight:700;width:24px}.vm a:hover{background:#e6eaf1}.vm a[aria-current]{background:#0b1326;color:#fff}
@media(max-width:1120px){.vs{display:none}.vb{display:block;margin-left:auto}.nav .vb+.btn{margin-left:0}}`;
  document.head.append(css);
  const link = (i, label) => `<a href="${root + LIST[i][2] + file}"${i === now ? ' aria-current="page"' : ''} title="${LIST[i][1]}">${label}</a>`;
  addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('nav'); bar.className = 'vs'; bar.setAttribute('aria-label', 'Page version');
    bar.innerHTML = `<div class="all">${LIST.map((v, i) => link(i, v[0])).join('')}</div>`; document.body.append(bar);
    const cta = document.querySelector('.nav .btn'), b = document.createElement('button'), m = document.createElement('nav');
    b.type = 'button'; b.className = 'vb'; b.textContent = LIST[now][0]; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', `Version ${now + 1} of 5. Change version`);
    m.className = 'vm'; m.hidden = true; m.setAttribute('aria-label', 'Page version'); m.innerHTML = LIST.map((v, i) => link(i, `<b>${v[0]}</b>${v[1]}`)).join('');
    cta.before(b); document.body.append(m);
    const open = (y) => { m.hidden = !y; b.setAttribute('aria-expanded', y); };
    b.addEventListener('click', (e) => { e.stopPropagation(); open(m.hidden); });
    document.addEventListener('click', (e) => { if (!m.contains(e.target)) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
    addEventListener('scroll', () => { if (!m.hidden) open(false); }, { passive: true });
  });
}
}
