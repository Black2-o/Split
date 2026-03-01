const input = document.getElementById('valueInput');
const r1 = document.getElementById('r1');
const r2 = document.getElementById('r2');
const modeBtns = document.querySelectorAll('.mode-btn');

let mode = 'a'; // a: 100% → 90+10 | b: 90% → 10+100

modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mode = btn.dataset.mode;
    calculate();
  });
});

input.addEventListener('input', calculate);

function fmt(n) {
  const fixed = parseFloat(n.toFixed(4));
  return fixed % 1 === 0 ? fixed.toLocaleString() : fixed.toLocaleString(undefined, { maximumFractionDigits: 4 });
}

function calculate() {
  const val = parseFloat(input.value);

  if (isNaN(val) || input.value === '') {
    r1.textContent = '—';
    r2.textContent = '—';
    r1.classList.remove('filled');
    r2.classList.remove('filled');
    return;
  }

  let a, b;

  if (mode === 'a') {
    // input is the "100%" → split into 90% and 10%
    a = val * 0.9;
    b = val * 0.1;
  } else {
    // input is the "90%" → give back 10% and 100%
    const full = val / 0.9;
    a = full * 0.1;
    b = full;
  }

  r1.textContent = fmt(a);
  r2.textContent = fmt(b);
  r1.classList.add('filled');
  r2.classList.add('filled');
}