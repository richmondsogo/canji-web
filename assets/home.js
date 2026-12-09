/* Home interactive demo + smooth accordion (native DOM APIs only) */
(function () {
  const EUR_PER = { EUR: 1, USD: 1.1165, NGN: 1785, GBP: 0.854, CAD: 1.542, JPY: 169.4, AUD: 1.685, CHF: 0.942 };
  const SYM = { USD: '$', NGN: '₦', GBP: '£', CAD: 'CA$', JPY: '¥', EUR: '€' };
  const DEC = { USD: 2, NGN: 0, GBP: 2, CAD: 2, JPY: 0, EUR: 2 };
  const CYCLE = [
    { converted: true, cur: 'USD' },
    { converted: true, cur: 'NGN' },
    { converted: true, cur: 'GBP' },
    { converted: false, cur: 'USD' }
  ];

  let cycleIdx = 0;
  let isConverted = true;
  let targetCur = 'USD';
  let displayMode = 'replace';
  let looping = true;

  const curSelect = document.getElementById('cur-select');
  const islandPair = document.getElementById('island-pair');
  const islandDot = document.getElementById('island-dot');
  const loopBtn = document.getElementById('loop-btn');
  const hosts = document.querySelectorAll('.price-host');
  const tryIn = document.getElementById('try-in');
  const tryOut = document.getElementById('try-out');
  const tryRateNote = document.getElementById('try-rate-note');

  const accItems = document.querySelectorAll('#faq-accordion .acc-item');
  accItems.forEach(item => {
    const btn = item.querySelector('.acc-trigger');
    btn.addEventListener('click', () => {
      const isOpen = item.dataset.open === 'true';
      accItems.forEach(other => {
        other.dataset.open = 'false';
        other.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.dataset.open = 'true';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  function setLoopIcon(playing) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '10');
    svg.setAttribute('height', '10');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'currentColor');
    if (playing) {
      const r1 = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      r1.setAttribute('x', '3'); r1.setAttribute('y', '2.5'); r1.setAttribute('width', '3.5'); r1.setAttribute('height', '11'); r1.setAttribute('rx', '1');
      const r2 = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      r2.setAttribute('x', '9.5'); r2.setAttribute('y', '2.5'); r2.setAttribute('width', '3.5'); r2.setAttribute('height', '11'); r2.setAttribute('rx', '1');
      svg.append(r1, r2);
    } else {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', 'M4.5 2.8L13 8l-8.5 5.2V2.8z');
      svg.appendChild(p);
    }
    loopBtn.replaceChildren(svg);
  }

  function pauseLoop() {
    if (!looping) return;
    looping = false;
    setLoopIcon(false);
  }

  function fmt(amount, cur) {
    return SYM[cur] + amount.toLocaleString('en-US', { minimumFractionDigits: DEC[cur], maximumFractionDigits: DEC[cur] });
  }

  function parsePrice(raw) {
    const s = raw.trim();
    if (!s) return null;
    let src = 'EUR';
    if (/ca\$|cad/i.test(s)) src = 'CAD';
    else if (/au\$|aud/i.test(s)) src = 'AUD';
    else if (/chf/i.test(s)) src = 'CHF';
    else if (s.includes('£') || /gbp/i.test(s)) src = 'GBP';
    else if (s.includes('¥') || /jpy/i.test(s)) src = 'JPY';
    else if (s.includes('₦') || /ngn/i.test(s)) src = 'NGN';
    else if (s.includes('$') || /usd/i.test(s)) src = 'USD';
    const m = s.replace(/,/g, '').match(/[0-9]+(?:\.[0-9]+)?/);
    return m ? { src, amt: parseFloat(m[0]) } : null;
  }

  function renderTry() {
    const p = parsePrice(tryIn.value);
    if (!p) {
      tryOut.textContent = '0.00';
      tryRateNote.textContent = 'Try €249, £68, ¥14,800, or ₦185,000';
      return;
    }
    const rate = EUR_PER[targetCur] / EUR_PER[p.src];
    tryOut.textContent = fmt(p.amt * rate, targetCur);
    const rf = rate >= 100 ? Math.round(rate).toLocaleString('en-US') : rate.toFixed(rate < 1 ? 4 : 2);
    tryRateNote.textContent = '1 ' + p.src + ' = ' + rf + ' ' + targetCur;
  }

  function renderStore() {
    curSelect.value = targetCur;
    islandDot.style.opacity = isConverted ? '1' : '0.35';
    islandPair.textContent = isConverted ? 'EUR → ' + targetCur : 'EUR (Original)';

    document.querySelectorAll('#island-seg button').forEach(b => {
      b.classList.toggle('active', (b.dataset.state === 'conv') === isConverted);
    });

    const rate = EUR_PER[targetCur];
    const rf = rate >= 100 ? Math.round(rate).toLocaleString('en-US') : rate.toFixed(4);

    hosts.forEach(h => {
      const eur = Number(h.dataset.eur);
      const orig = h.dataset.orig;
      const convStr = fmt(eur * rate, targetCur);
      const mainEl = h.querySelector('.p-main');
      const besideEl = h.querySelector('.price-beside');
      const tipMain = h.querySelector('.cc-tip-main');
      const tipSub = h.querySelector('.cc-tip-sub');

      h.classList.toggle('style-highlight', isConverted && displayMode === 'highlight');

      if (!isConverted) {
        mainEl.textContent = orig;
        besideEl.textContent = '';
        tipMain.textContent = 'Original price: ' + orig;
        tipSub.textContent = 'Click Converted to view in ' + targetCur;
      } else if (displayMode === 'beside') {
        mainEl.textContent = orig;
        besideEl.textContent = '(' + convStr + ')';
        tipMain.textContent = 'Original: ' + orig + ' → ' + convStr;
        tipSub.textContent = '1 EUR = ' + rf + ' ' + targetCur + ' · Daily rate';
      } else {
        mainEl.textContent = convStr;
        besideEl.textContent = '';
        tipMain.textContent = 'Original: ' + orig + ' → ' + convStr;
        tipSub.textContent = '1 EUR = ' + rf + ' ' + targetCur + ' · Daily rate';
      }
    });

    renderTry();
  }

  setInterval(() => {
    if (!looping || document.activeElement === tryIn) return;
    cycleIdx = (cycleIdx + 1) % CYCLE.length;
    isConverted = CYCLE[cycleIdx].converted;
    targetCur = CYCLE[cycleIdx].cur;
    renderStore();
  }, 3200);

  document.getElementById('island-seg').addEventListener('click', e => {
    const b = e.target.closest('button[data-state]');
    if (!b) return;
    pauseLoop();
    isConverted = b.dataset.state === 'conv';
    renderStore();
  });

  curSelect.addEventListener('change', () => {
    pauseLoop();
    targetCur = curSelect.value;
    isConverted = true;
    renderStore();
  });

  document.getElementById('mode-pills').addEventListener('click', e => {
    const b = e.target.closest('button[data-mode]');
    if (!b) return;
    pauseLoop();
    displayMode = b.dataset.mode;
    isConverted = true;
    document.querySelectorAll('#mode-pills button').forEach(x => x.classList.toggle('active', x === b));
    renderStore();
  });

  loopBtn.addEventListener('click', () => {
    looping = !looping;
    setLoopIcon(looping);
  });

  tryIn.addEventListener('input', () => {
    pauseLoop();
    renderTry();
  });

  document.getElementById('try-samples').addEventListener('click', e => {
    const b = e.target.closest('button[data-val]');
    if (!b) return;
    pauseLoop();
    tryIn.value = b.dataset.val;
    renderTry();
  });

  renderStore();
})();
