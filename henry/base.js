/* Shared by HENRY V2 to V5: helpers, the join flow, the app mock-up, the pinned-scroll engine, and the sections every version ends with. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ez = (t) => t < .5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
const rand = (seed) => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const short = (n) => n >= 1e7 ? `₹${+(n / 1e7).toFixed(n < 1e8 ? 2 : 1)} Cr` : n >= 1e5 ? `₹${+(n / 1e5).toFixed(n < 1e6 ? 1 : 0)} L` : inr(n);
const ICONS = {"pie":"<path d=\"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z\"/>",
"lineUp":"<path d=\"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z\"/>",
"basket":"<path d=\"M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.950-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z\"/>",
"dollar":"<path d=\"M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z\"/>",
"strategy":"<path d=\"M76,152a36,36,0,1,0,36,36A36,36,0,0,0,76,152Zm0,56a20,20,0,1,1,20-20A20,20,0,0,1,76,208ZM42.34,106.34,56.69,92,42.34,77.66A8,8,0,0,1,53.66,66.34L68,80.69,82.34,66.34A8,8,0,0,1,93.66,77.66L79.31,92l14.35,14.34a8,8,0,0,1-11.32,11.32L68,103.31,53.66,117.66a8,8,0,0,1-11.32-11.32Zm187.32,96a8,8,0,0,1-11.32,11.32L204,199.31l-14.34,14.35a8,8,0,0,1-11.32-11.32L192.69,188l-14.35-14.34a8,8,0,0,1,11.32-11.32L204,176.69l14.34-14.35a8,8,0,0,1,11.32,11.32L215.31,188Zm-45.19-89.51c-6.18,22.33-25.32,41.630-46.53,46.93A8.13,8.13,0,0,1,136,160a8,8,0,0,1-1.93-15.76c15.63-3.91,30.35-18.91,35-35.68,3.19-11.5,3.22-29-14.71-46.9L152,59.31V80a8,8,0,0,1-16,0V40a8,8,0,0,1,8-8h40a8,8,0,0,1,0,16H163.31l2.35,2.34C183.9,68.59,190.58,90.78,184.47,112.83Z\"/>",
"sliders":"<path d=\"M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z\"/>",
"briefcase":"<path d=\"M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z\"/>",
"vault":"<path d=\"M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,152H40V56H216v64H199.32a48,48,0,1,0,0,16H216v56Zm-50.16-72a16,16,0,1,0,0,16H183a32,32,0,1,1,0-16Z\"/>",
"rocket":"<path d=\"M223.85,47.12a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.41,27.07L132.69,64H74.36A15.91,15.91,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.940,15.940,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.910,15.910,0,0,0,153,227.3L187.32,193A15.910,15.910,0,0,0,192,181.64V123.31l4.77-4.77C223.45,91.86,224.6,59.71,223.85,47.12ZM74.36,80h42.33L77.16,119.52,40,114.34Zm74.41-9.45a76.65,76.65,0,0,1,59.11-22.47,76.46,76.46,0,0,1-22.42,59.16L128,164.68,91.32,128ZM176,181.64,141.67,216l-5.19-37.17L176,139.31Zm-74.16,9.5C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Z\"/>",
"bell":"<path d=\"M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z\"/>",
"globe":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,16a87.5,87.5,0,0,1,48,14.28V74L153.83,99.74,122.36,104l-.31-.22L102.38,90.92A16,16,0,0,0,79.87,95.1L58.93,126.4a16,16,0,0,0-2.7,8.81L56,171.44l-3.27,2.15A88,88,0,0,1,128,40ZM62.29,186.47l2.52-1.65A16,16,0,0,0,72,171.53l.21-36.23L93.17,104a3.62,3.62,0,0,0,.32.22l19.67,12.87a15.94,15.94,0,0,0,11.35,2.77L156,115.59a16,16,0,0,0,10-5.41l22.17-25.76A16,16,0,0,0,192,74V67.67A87.87,87.87,0,0,1,211.77,155l-16.14-14.76a16,16,0,0,0-16.93-3l-30.46,12.65a16.08,16.08,0,0,0-9.68,12.45l-2.39,16.19a16,16,0,0,0,11.77,17.81L169.4,202l2.36,2.37A87.88,87.88,0,0,1,62.29,186.47ZM185,195l-4.3-4.31a16,16,0,0,0-7.26-4.18L152,180.85l2.39-16.19L184.84,152,205,170.48A88.43,88.43,0,0,1,185,195Z\"/>",
"crown":"<path d=\"M248,80a28,28,0,1,0-51.12,15.77l-26.79,33L146,73.4a28,28,0,1,0-36.06,0L85.91,128.74l-26.79-33a28,28,0,1,0-26.6,12L47,194.63A16,16,0,0,0,62.78,208H193.22A16,16,0,0,0,209,194.63l14.47-86.85A28,28,0,0,0,248,80ZM128,40a12,12,0,1,1-12,12A12,12,0,0,1,128,40ZM24,80A12,12,0,1,1,36,92,12,12,0,0,1,24,80ZM193.22,192H62.78L48.86,108.52,81.790,149A8,8,0,0,0,88,152a7.830,7.830,0,0,0,1.08-.07,8,8,0,0,0,6.26-4.74l29.3-67.4a27,27,0,0,0,6.72,0l29.3,67.4a8,8,0,0,0,6.26,4.74A7.83,7.83,0,0,0,168,152a8,8,0,0,0,6.21-3l32.93-40.52ZM220,92a12,12,0,1,1,12-12A12,12,0,0,1,220,92Z\"/>"};
const ic = (k) => `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${ICONS[k]}</svg>`;

/* ================= Parts every page shares. A page asks for one with data-part="...". ================= */
const X = '<button type="button" class="x" aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg></button>';
const RANGES = ['Under ₹10 L','₹10 L to ₹1 Cr','₹1 Cr to ₹8 Cr','₹8 Cr to ₹20 Cr','Over ₹20 Cr'];
const PART = {
  form: (id, note) => `<form class="form" novalidate><label class="sr" for="cc-${id}">Country code</label><select id="cc-${id}">${['+91','+971','+1','+44','+65','+61','+49'].map(c => `<option value="${c}">${c}</option>`).join('')}</select><label class="sr" for="phone-${id}">Mobile number</label><input id="phone-${id}" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="Mobile number"><button class="btn" type="submit" aria-label="Join the waitlist">Join<span class="lg">&nbsp;the waitlist</span></button></form><p class="err" role="status">${note}</p>`,
  trust: () => `<section class="band" id="trust"><div class="wrap"><h2>We can see it. We can’t move it.</h2><div class="facts">
    <div><h3>Linking is read-only</h3><p>Billions reads the accounts you connect so it can show you the full picture. It can’t take money out of them.</p></div>
    <div><h3>You can take it back</h3><p>Linking runs on your consent, through Account Aggregators licensed by the RBI. Stop it whenever you like.</p></div>
    <div><h3>It stays in your name</h3><p>Your shares sit in your own demat account, held with Dhan, a SEBI-registered broker.</p></div></div>
    <div class="lic"><span>Mutual fund distributor</span><span>PMS distributor</span><span>Research analyst</span><span>Category I AIF</span><span>Broking with Dhan</span></div></div></section>`,
  questions: () => `<section class="band" id="questions"><div class="wrap g"><h2>Fair questions</h2><div>
    <details open><summary>Do I need a crore to join?</summary><p>No. Billions works at every stage. What you can invest in changes as you grow, and the app shows you what’s next.</p></details>
    <details><summary>What can I do on day one?</summary><p>Track your funds, stocks, NPS and bank accounts, and invest in US stocks, PMS and private markets if you’re eligible. Mutual funds, SIFs, Indian stocks and stock baskets come after launch.</p></details>
    <details><summary>Who can invest in startups and private funds?</summary><p>Accredited investors, under SEBI’s rules. It depends on your income, your net worth or both. If you’re close, the app will tell you what’s missing.</p></details>
    <details><summary>I was with Infinyte. Do I start over?</summary><p>No. Infinyte is now Billions. Use the same phone number, set a new PIN and carry on.</p></details>
    <details><summary>Why do you ask for my net worth?</summary><p>So we know what to show you first and who should speak to you. A rough range is enough. We never ask for the exact number here.</p></details></div></div></section>`,
  join: (id, note, el) => `<section class="band" id="join"><div class="wrap g"><h2>${el.dataset.title}</h2><div><div class="slot">${PART.form('join', 'We’ll only message you about Billions.')}</div></div></div></section>`,
  footer: () => `<footer><div class="wrap"><span class="wm">BILLIONS</span><div class="c">
    <p>Investments in securities markets are subject to market risks. Read all related documents carefully before investing. Mutual fund investments are subject to market risks, read all scheme related documents carefully. Nothing on this page is investment advice or an offer to buy any security or fund.</p>
    <p>Registration numbers (AMFI ARN, APMI, SEBI RA, SEBI AIF and Dhan’s broking registration) will be listed here before launch. The portfolios shown are samples. Infinyte is now Billions. © 2026 Billions.</p></div></div></footer>`,
  sheet: () => `<dialog id="sheet" aria-labelledby="sheet-t"><form novalidate>${X}<h2 id="sheet-t">Two quick things</h2><p class="to"><span id="sheet-no"></span><button type="button" id="sheet-edit">Change</button></p>
    <label class="fl" for="sheet-name">Your name</label><input type="text" id="sheet-name" autocomplete="name">
    <fieldset><legend class="fl">Net worth, roughly</legend><div class="nws">${RANGES.map((r, i) => `<label><input type="radio" name="worth-range" id="nw-${i}" value="${r}"><span>${r}</span></label>`).join('')}</div></fieldset>
    <p class="why">A rough range is fine. It decides what we show you first.</p><p class="bad" role="alert"></p><button class="btn" type="submit">Join the waitlist</button></form>
    <div id="last" hidden>${X}<h2 id="last-t" tabindex="-1"></h2><p class="to">You’re in, <span id="last-n"></span>. One tap, so we know what to help with first.</p><div class="chips"></div><button type="button" class="skip">Skip</button></div></dialog>`
};
$$('[data-part]').forEach(e => { const h = PART[e.dataset.part](e.dataset.id, e.dataset.note, e); if (e.classList.contains('slot')) e.innerHTML = h; else e.outerHTML = h; });

/* ================= Joining: mobile number, then name and net worth, then one optional question ================= */
function join({ question, answers, said }){
  const send = async (data) => { const B = window.BILLIONS || {}; if (!B.endpoint) return; const r = await fetch(B.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page: 'henry', version: B.version, ...data }) }); if (!r.ok) throw new Error(r.status); };
  const sheet = $('#sheet'), sName = $('#sheet-name'), sBad = $('.bad', sheet), nws = $$('.nws input'); let who = null;
  $$('.slot form').forEach(f => f.addEventListener('submit', (e) => {
    e.preventDefault(); const cc = $('select', f).value, inp = $('input', f), no = inp.value.replace(/\D/g, ''), msg = f.nextElementSibling, ok = cc === '+91' ? /^[6-9]\d{9}$/.test(no) : no.length >= 7 && no.length <= 12;
    if (!ok) { msg.textContent = cc === '+91' ? 'That needs to be a 10-digit Indian mobile number.' : 'Check that number, it looks too short or too long.'; inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    inp.removeAttribute('aria-invalid'); who = { cc, no, inp }; $('#sheet-no').textContent = `${cc} ${no}`; sBad.textContent = '';
    inp.blur(); sheet.showModal(); if (matchMedia('(pointer:fine)').matches) sName.focus();
  }));
  $$('.x', sheet).forEach(x => x.addEventListener('click', () => sheet.close()));
  $('#sheet-edit').addEventListener('click', () => { sheet.close(); who.inp.focus(); });
  sheet.addEventListener('input', () => { sBad.textContent = ''; });
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
  $('form', sheet).addEventListener('submit', async (e) => {
    e.preventDefault(); const name = sName.value.trim(), nw = nws.find(x => x.checked);
    sName.toggleAttribute('aria-invalid', name.length < 2);
    if (name.length < 2) { sBad.textContent = 'Add your name to continue.'; sName.focus(); return; }
    if (!nw) { sBad.textContent = 'Pick the range closest to your net worth.'; nws[0].focus(); return; }
    const b = $('[type=submit]', sheet); b.disabled = true; sBad.textContent = '';
    try { await send({ name, phone: who.cc + who.no, networth: nw.value }); who.name = name;
      $('form', sheet).hidden = true; $('#last').hidden = false; $('#last-t').textContent = question; $('#last-n').textContent = name.split(/\s+/)[0]; sheet.setAttribute('aria-labelledby', 'last-t');
      $('#last .chips').innerHTML = answers.map(a => `<button type="button" aria-pressed="false">${a}</button>`).join(''); $('#last-t').focus();
    } catch { sBad.textContent = 'That didn’t go through. Try again in a moment.'; } b.disabled = false;
  });
  $('#last').addEventListener('click', (e) => {
    if (e.target.closest('.skip')) return sheet.close();
    const b = e.target.closest('.chips button'); if (!b || who.said) return;
    who.said = b.textContent; b.setAttribute('aria-pressed', 'true'); send({ phone: who.cc + who.no, question, answer: who.said }).catch(() => {}); setTimeout(() => sheet.close(), 260);
  });
  sheet.addEventListener('close', () => {
    if (!who?.name) return; const here = who.inp.closest('.slot'), { cc, no } = who;
    $$('.slot').forEach(s => {
      s.innerHTML = `<div class="done" role="status"><h3 tabindex="-1">You’re on the list, <span class="who"></span>.</h3><p>We’ll message <b class="no"></b> when it’s your turn.<span class="said"></span></p>${window.BILLIONS?.endpoint ? '' : '<small>Preview: this form isn’t connected yet, so nothing was saved.</small>'}</div>`;
      $('.who', s).textContent = who.name.split(/\s+/)[0]; $('.no', s).textContent = `${cc} ${no.slice(0, 2)}${'•'.repeat(Math.max(0, no.length - 5))}${no.slice(-3)}`;
      if (who.said) $('.said', s).textContent = ' ' + said(who.said);
      if (!RM.matches) s.firstElementChild.animate([{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
    $('h3', here).focus({ preventScroll: true }); dispatchEvent(new Event('joined'));
  });
  const kb = () => { const v = window.visualViewport; if (v) sheet.style.setProperty('--kb', Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)) + 'px'); };
  window.visualViewport?.addEventListener('resize', kb); window.visualViewport?.addEventListener('scroll', kb);
}

/* ================= The app mock-up. phone(where, ['portfolio','inbox']) returns show(n). ================= */
const card = (i, t, d, u) => `<div class="cd"><i>${ic(i)}</i><b>${t}</b><span>${d}</span><u>${u}</u></div>`;
const HOLD = [['Mutual funds','pie',84],['PMS','briefcase',52],['Savings','dollar',45],['Stocks & ETFs','lineUp',32],['US stocks','globe',14],['NPS','bell',13]]; // sample, in lakh; adds up to ₹2.4 Cr
const SCREEN = {
  portfolio: ['Portfolio', () => { let a = 0; const C = 2 * Math.PI * 38, col = ['#348ff9','#dce9ff','#8fbfff','#1f5fb8','#bcd6f5','#2b4f8a'], sum = HOLD.reduce((s, h) => s + h[2], 0);
    return `<div class="scr end"><div class="ph1"><h4>Portfolio</h4><p class="cap">Your assets</p><p class="amt">₹${(sum / 100).toFixed(2)}<small>Cr</small></p><svg class="ring" viewBox="0 0 100 100">${HOLD.map(([, , v], i) => { const l = v / sum * C, s = `<circle cx="50" cy="50" r="38" fill="none" stroke="${col[i]}" stroke-width="16" stroke-dasharray="${Math.max(0, l - 1.5)} ${C}" stroke-dashoffset="${-a}" transform="rotate(-90 50 50)"/>`; a += l; return s; }).join('')}</svg><div class="key"><span>${HOLD.length} asset classes</span><em>View allocation</em></div></div><div class="lst"><h4>Your assets</h4>${HOLD.map(([n, i, v]) => `<div class="rw"><i>${ic(i)}</i><div>${n}<span>${+(v / sum * 100).toFixed(1)}% allocation</span></div><span>₹${v}.00 L</span></div>`).join('')}</div></div>`; }],
  inbox: ['Home', () => `<div class="scr"><div class="scr2"><p class="big" style="margin-bottom:20px">Good morning</p><h4>Your Inbox</h4>${card('dollar','₹45 L sitting in savings','No movement for 4 months','See options')}${card('pie','Two funds, same stocks','Most of what they hold overlaps','Compare them')}${card('bell','Call with Ananya','Tomorrow, 6:30 pm','Reschedule')}</div></div>`],
  overlap: ['Home', () => `<div class="scr"><div class="scr2"><p class="big" style="margin-bottom:20px">Good morning</p><h4>Your Inbox</h4>${card('pie','Two funds, same stocks','Most of what they hold overlaps','Compare them')}${card('globe','Nothing outside India','All your funds invest at home','See US stocks')}${card('dollar','₹45 L sitting in savings','No movement for 4 months','See options')}</div></div>`],
  managed: ['Invest', () => `<div class="scr"><div class="scr2"><p class="big">Invest</p><div class="tabs"><span>Private</span><span class="on">Managed</span><span>Global</span></div>${card('briefcase','PMS','From ₹50 L, in your own demat','Talk it through')}${card('strategy','Compare strategies','Fees, terms and track record','Open')}${card('bell','Talk to an expert','A 30-minute call, at your time','Pick a slot')}<div class="rm"><i>AM</i><div><b>Ananya Mehta</b><span>Your relationship manager</span></div></div></div></div>`],
  global: ['Invest', () => `<div class="scr"><div class="scr2"><p class="big">Invest</p><div class="tabs"><span>Private</span><span>Managed</span><span class="on">Global</span></div>${card('dollar','US Wallet','Add rupees, invest in dollars','Add funds')}${card('globe','US stocks and ETFs','Brokerage of 0.1%','Browse')}${card('strategy','Themes','A few, picked by our research team','See themes')}</div></div>`],
  priv: ['Invest', () => `<div class="scr dk"><div class="scr2"><p class="big">Invest</p><div class="tabs"><span class="on">Private</span><span>Managed</span><span>Global</span></div>${card('rocket','Health tech company','Early stage. Name opens once you join the fund','Read the deal note')}${card('vault','Private credit fund','Category II AIF, accredited investors','See terms')}${card('lineUp','Pre-IPO','Shares before they list','See what’s open')}</div></div>`]
};
function phone(where, keys){
  where.classList.add('phw'); where.setAttribute('aria-hidden', 'true');
  where.innerHTML = `<div class="ph"><div class="ps">${keys.map(k => SCREEN[k][1]()).join('')}<div class="pnav">${['Home','Invest','Club','Portfolio'].map(n => `<span>${n}</span>`).join('')}</div></div></div>`;
  const s = $$('.scr', where), nav = $$('.pnav span', where);
  const show = (n) => { s.forEach((e, i) => { e.classList.toggle('on', i === n); e.classList.toggle('was', i < n); }); nav.forEach(e => e.classList.toggle('on', e.textContent === SCREEN[keys[n]][0])); };
  show(0); return show;
}

/* ================= Pinned scroll. len = screens of scroll per state. Each state moves first, then holds still to be read. ================= */
function pinned({ len, measure, beat, frame }){
  const story = $('#story'), stage = $('#stage'), at = []; let sum = 0; for (const l of len) { at.push(sum); sum += l; }
  const S = { W: 0, H: 0, V: 0, b: -1, wide: true, on: true }; let ys = null, seen = '';
  const size = () => { S.W = stage.clientWidth; S.H = stage.clientHeight; S.V = Math.min(S.H, innerHeight); S.wide = S.W > 900; const k = S.W + 'x' + S.H + 'x' + S.V; if (k === seen) return; seen = k; story.style.height = (sum + 1) * S.H + 'px'; measure?.(S); };
  const set = (b) => { const from = S.b; S.b = b; stage.dataset.b = b; $$('[data-on]', stage).forEach(e => e.classList.toggle('on', e.dataset.on.split(' ').includes(String(b)))); beat?.(b, from, S); };
  const tick = (now) => {
    requestAnimationFrame(tick); if (!S.on) return;
    const y = cl(-story.getBoundingClientRect().top / S.H, 0, sum - .0001);
    ys = ys === null || RM.matches || Math.abs(y - ys) > 2.5 ? y : Math.abs(y - ys) < .0004 ? y : mix(ys, y, .16);
    let b = len.length - 1; while (at[b] > ys) b--; const d = ys - at[b];
    if (b !== S.b) set(b);
    frame?.(b, d, d / len[b], RM.matches ? 0 : now / 1000, S);
  };
  size(); addEventListener('resize', size); addEventListener('joined', () => { seen = ''; size(); }); document.fonts?.ready.then(() => { seen = ''; size(); });
  new IntersectionObserver(([e]) => { S.on = e.isIntersecting; }).observe(story);
  requestAnimationFrame(tick); return S;
}
