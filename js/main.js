// ---- Hero Slider ----
(function () {
  const track = document.getElementById('sliderTrack');
  if (!track) return;
  const slides = track.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  let current  = 0;
  let timer;

  function goSlide(n) {
    slides[current].classList.remove('active');
    dots[current] && dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current] && dots[current].classList.add('active');
  }

  function autoPlay() { timer = setInterval(() => goSlide(current + 1), 4000); }

  // Expose goSlide for onclick attrs
  window.goSlide = function (n) {
    clearInterval(timer);
    goSlide(n);
    autoPlay();
  };

  slides[0].classList.add('active');
  autoPlay();
})();

// ---- Mobile nav toggle ----
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const navUl  = document.querySelector('nav ul');
  if (!toggle || !navUl) return;

  toggle.addEventListener('click', () => navUl.classList.toggle('open'));

  navUl.querySelectorAll('li > a').forEach(link => {
    if (link.nextElementSibling?.classList.contains('dropdown')) {
      link.addEventListener('click', e => {
        if (window.innerWidth <= 640) {
          e.preventDefault();
          link.parentElement.classList.toggle('open-sub');
        }
      });
    }
  });
})();

// ---- Mortgage Calculator ----
function calcMortgage() {
  const price  = parseFloat(document.getElementById('mc-price')?.value) || 0;
  const down   = parseFloat(document.getElementById('mc-down')?.value)  || 0;
  const rate   = parseFloat(document.getElementById('mc-rate')?.value)  || 0;
  const years  = parseInt(document.getElementById('mc-years')?.value)   || 25;

  const principal = price - down;
  if (principal <= 0 || rate <= 0) return;

  const monthlyRate = rate / 100 / 12;
  const n = years * 12;
  const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);

  const result = document.getElementById('mc-result');
  if (result) {
    result.innerHTML = `<div class="calc-result-box">
      <p><strong>Loan Amount:</strong> ${fmt(principal)}</p>
      <p><strong>Monthly Payment:</strong> <span class="big-num">${fmt(payment)}</span></p>
      <p><strong>Total Paid:</strong> ${fmt(payment * n)}</p>
      <p><strong>Total Interest:</strong> ${fmt(payment * n - principal)}</p>
    </div>`;
  }
}

// ---- Land Transfer Tax ----
function calcLTT() {
  const price = parseFloat(document.getElementById('ltt-price')?.value) || 0;
  const firstTime = document.getElementById('ltt-firsttime')?.checked;

  let ltt = 0;
  if (price <= 55000)       ltt = price * 0.005;
  else if (price <= 250000) ltt = 275 + (price - 55000) * 0.01;
  else if (price <= 400000) ltt = 2225 + (price - 250000) * 0.015;
  else if (price <= 2000000)ltt = 4475 + (price - 400000) * 0.02;
  else                      ltt = 36475 + (price - 2000000) * 0.025;

  const rebate = firstTime ? Math.min(ltt, 4000) : 0;

  const result = document.getElementById('ltt-result');
  if (result) {
    result.innerHTML = `<div class="calc-result-box">
      <p><strong>Provincial LTT:</strong> ${fmt(ltt)}</p>
      ${firstTime ? `<p><strong>First-Time Buyer Rebate:</strong> -${fmt(rebate)}</p>` : ''}
      <p><strong>Net LTT Payable:</strong> <span class="big-num">${fmt(ltt - rebate)}</span></p>
    </div>`;
  }
}

// ---- Affordability Calculator ----
function calcAffordability() {
  const income = parseFloat(document.getElementById('aff-income')?.value) || 0;
  const debt   = parseFloat(document.getElementById('aff-debt')?.value)   || 0;
  const down   = parseFloat(document.getElementById('aff-down')?.value)   || 0;
  const rate   = parseFloat(document.getElementById('aff-rate')?.value)   || 5;

  const monthlyIncome = income / 12;
  const maxPayment = Math.min(monthlyIncome * 0.32, monthlyIncome * 0.44 - debt);
  const monthlyRate = rate / 100 / 12;
  const n = 25 * 12;
  const maxLoan = maxPayment * ((Math.pow(1 + monthlyRate, n) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, n)));
  const maxPrice = maxLoan + down;

  const result = document.getElementById('aff-result');
  if (result) {
    result.innerHTML = `<div class="calc-result-box">
      <p><strong>Max Monthly Payment:</strong> ${fmt(maxPayment)}</p>
      <p><strong>Max Loan Amount:</strong> ${fmt(maxLoan)}</p>
      <p><strong>Estimated Max Home Price:</strong> <span class="big-num">${fmt(maxPrice)}</span></p>
      <p style="font-size:0.78rem;color:#888;margin-top:6px;">Based on 25-year amortization at ${rate}%.</p>
    </div>`;
  }
}

function fmt(n) {
  return '$' + Math.round(n).toLocaleString('en-CA');
}
