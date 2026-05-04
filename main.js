// ===== CONFIG =====
const API_BASE = window.location.hostname === 'localhost' ||
                 window.location.hostname === '127.0.0.1'
  ? 'http://localhost:4000'
  : 'https://master-comp-skills-backend.onrender.com';

// ===== AUTO-LOGIN CHECK =====
// If student already paid, show "Continue Learning" banner instead of
// redirecting — they stay on homepage and can browse the site.
(function checkExistingAccess() {
  var savedPhone = localStorage.getItem('sf_phone');
  var savedName  = localStorage.getItem('sf_name');
  if (savedPhone && savedName) {
    var banner = document.getElementById('continueBanner');
    var nameEl = document.getElementById('continueName');
    var form   = document.getElementById('enrollForm');
    if (banner) {
      if (nameEl) nameEl.textContent = 'Welcome back, ' + savedName + '! 👋';
      banner.classList.add('visible');
      if (form) form.style.display = 'none';
    }
    var continueBtn = document.getElementById('continueBtn');
    if (continueBtn) {
      continueBtn.addEventListener('click', function() {
        window.location.href = 'dashboard.html?phone=' + encodeURIComponent(savedPhone);
      });
    }
  }
})();

// ===== HAMBURGER =====
var hamburger = document.getElementById('hamburger');
var navMobile = document.getElementById('navMobile');
if (hamburger) {
  hamburger.addEventListener('click', function() { navMobile.classList.toggle('open'); });
}

// ===== NAVBAR SHADOW =====
window.addEventListener('scroll', function() {
  var nav = document.getElementById('navbar');
  if (nav) nav.style.boxShadow = window.scrollY > 40 ? '0 2px 20px rgba(0,0,0,0.08)' : 'none';
});

// ===== ROTATING WORDS =====
var rWords = document.querySelectorAll('.rw');
if (rWords.length) {
  var cur = 0;
  setInterval(function() {
    rWords[cur].classList.remove('active');
    rWords[cur].classList.add('exit');
    var prev = cur;
    setTimeout(function() { rWords[prev].classList.remove('exit'); }, 420);
    cur = (cur + 1) % rWords.length;
    rWords[cur].classList.add('active');
  }, 2600);
}

// ===== COPY LINK =====
var copyBtn  = document.getElementById('copyLinkBtn');
var copyText = document.getElementById('copyBtnText');
if (copyBtn) {
  copyBtn.addEventListener('click', function() {
    var url = window.location.href.split('#')[0];
    navigator.clipboard.writeText(url).then(function() {
      if (copyText) copyText.textContent = 'Link Copied!';
      setTimeout(function() { if (copyText) copyText.textContent = 'Copy Link'; }, 2500);
    }).catch(function() {
      var el = document.createElement('textarea');
      el.value = url; document.body.appendChild(el); el.select();
      document.execCommand('copy'); document.body.removeChild(el);
      if (copyText) copyText.textContent = 'Copied!';
      setTimeout(function() { if (copyText) copyText.textContent = 'Copy Link'; }, 2500);
    });
  });
}

// ===== PAYMENT STATE =====
var payBtn     = document.getElementById('payBtn');
var resumeBtn  = document.getElementById('resumeBtn');
var payStatus  = document.getElementById('paymentStatus');
var enrollForm = document.getElementById('enrollForm');

var currentPhone = '';
var currentName  = '';
var pollTimer    = null;

// ── PAY BUTTON ────────────────────────────────────────────────
if (payBtn) {
  payBtn.addEventListener('click', async function() {
    var name  = (document.getElementById('studentName').value || '').trim();
    var phone = (document.getElementById('studentPhone').value || '').trim();

    if (!name)  { showToast('Please enter your full name.', 'error'); return; }
    if (!phone || !/^(07|01|\+?2547|\+?2541)\d{7,}$/.test(phone.replace(/\s/g,''))) {
      showToast('Please enter a valid Kenyan phone number e.g. 0712345678.', 'error');
      return;
    }

    payBtn.disabled    = true;
    payBtn.textContent = 'Sending M-Pesa request...';
    currentName = name;

    try {
      var res  = await fetch(API_BASE + '/api/pay/initiate', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ name: name, phone: phone }),
      });
      var data = await res.json();

      // Already paid — show continue banner, no redirect
      if (data.alreadyEnrolled) {
        localStorage.setItem('sf_phone', data.phone);
        localStorage.setItem('sf_name',  data.name || name);
        showContinueBanner(data.name || name, data.phone);
        return;
      }

      if (data.success) {
        currentPhone = data.phone;
        localStorage.setItem('sf_phone', currentPhone);
        localStorage.setItem('sf_name',  name);
        showWaitingUI();
      } else {
        showToast(data.message || 'Payment initiation failed. Please try again.', 'error');
        payBtn.disabled    = false;
        payBtn.textContent = 'Pay KSh 1 via M-Pesa';
      }
    } catch (e) {
      showToast('Network error. Check your connection and try again.', 'error');
      payBtn.disabled    = false;
      payBtn.textContent = 'Pay KSh 1 via M-Pesa';
    }
  });
}

// ── SHOW CONTINUE BANNER (called after payment confirmed) ─────
function showContinueBanner(name, phone) {
  var banner = document.getElementById('continueBanner');
  var nameEl = document.getElementById('continueName');
  if (banner) {
    if (nameEl) nameEl.textContent = 'Payment confirmed! Welcome, ' + name + ' 🎉';
    banner.classList.add('visible');
  }
  if (enrollForm) enrollForm.style.display = 'none';
  if (payStatus)  payStatus.classList.add('hidden');

  var continueBtn = document.getElementById('continueBtn');
  if (continueBtn) {
    continueBtn.onclick = function() {
      window.location.href = 'dashboard.html?phone=' + encodeURIComponent(phone || currentPhone);
    };
  }
  // Scroll to the banner
  if (banner) banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ── WAITING UI ────────────────────────────────────────────────
function showWaitingUI() {
  if (enrollForm) enrollForm.style.display = 'none';
  if (!payStatus) return;
  payStatus.classList.remove('hidden');

  payStatus.innerHTML =
    '<h3>M-Pesa Request Sent</h3>' +
    '<p style="margin-bottom:16px;">Check your phone and enter your M-Pesa PIN. ' +
    'The course will unlock the moment payment is confirmed.</p>' +
    '<div class="progress-bar-wrap" style="margin:16px 0 8px;">' +
      '<div class="progress-bar-fill" id="pollBar" style="width:0%;"></div>' +
    '</div>' +
    '<p id="pollMsg" style="font-size:13px;color:#94a3b8;margin-bottom:20px;">Waiting for confirmation...</p>' +
    '<button id="manualBtn" style="display:none;width:100%;padding:14px;background:var(--primary);' +
      'color:white;border:none;border-radius:12px;font-size:15px;font-weight:700;' +
      'cursor:pointer;font-family:Inter,sans-serif;margin-bottom:12px;">' +
      'I Have Paid — Open My Course' +
    '</button>' +
    '<a href="https://wa.me/254769642043" target="_blank" id="waHelpLink" ' +
      'style="display:none;font-size:13px;color:#25D366;font-weight:700;text-align:center;' +
      'justify-content:center;gap:8px;">' +
      '📞 Need help? WhatsApp Support' +
    '</a>';

  var manualBtn = document.getElementById('manualBtn');
  if (manualBtn) manualBtn.addEventListener('click', manualConfirm);

  setTimeout(function() {
    var btn = document.getElementById('manualBtn');
    var wa  = document.getElementById('waHelpLink');
    if (btn) btn.style.display = 'block';
    if (wa)  wa.style.display  = 'flex';
  }, 20000);

  startPolling();
}

// ── POLLING ───────────────────────────────────────────────────
function startPolling() {
  var attempts = 0, maxAttempts = 40;
  pollTimer = setInterval(async function() {
    attempts++;
    var bar = document.getElementById('pollBar');
    if (bar) bar.style.width = Math.min((attempts / maxAttempts) * 90, 90) + '%';
    try {
      var res  = await fetch(API_BASE + '/api/pay/status?phone=' + encodeURIComponent(currentPhone));
      var data = await res.json();
      if (data.status === 'paid') {
        clearInterval(pollTimer);
        showContinueBanner(data.name || currentName, currentPhone);
        return;
      }
      if (data.status === 'failed') {
        clearInterval(pollTimer);
        var msg = document.getElementById('pollMsg');
        if (msg) msg.textContent = 'Payment was not completed. Please try again.';
        setTimeout(function() { location.reload(); }, 3000);
        return;
      }
    } catch(e) {}
    if (attempts >= maxAttempts) {
      clearInterval(pollTimer);
      var msg2 = document.getElementById('pollMsg');
      if (msg2) msg2.textContent = 'Timed out. If you paid, click the button below.';
    }
  }, 3000);
}

// ── MANUAL CONFIRM ────────────────────────────────────────────
async function manualConfirm() {
  var btn = document.getElementById('manualBtn');
  if (btn) { btn.textContent = 'Checking...'; btn.disabled = true; }
  try {
    var res  = await fetch(API_BASE + '/api/pay/status?phone=' + encodeURIComponent(currentPhone));
    var data = await res.json();
    if (data.status === 'paid') {
      clearInterval(pollTimer);
      showContinueBanner(data.name || currentName, currentPhone);
    } else {
      if (btn) { btn.textContent = 'I Have Paid — Open My Course'; btn.disabled = false; }
      showToast('Payment not yet confirmed. If M-Pesa deducted money, contact WhatsApp support.', 'error');
    }
  } catch(e) {
    if (btn) { btn.textContent = 'I Have Paid — Open My Course'; btn.disabled = false; }
    showToast('Network error. Try again.', 'error');
  }
}

// ── RETURN LEARNER BUTTON ─────────────────────────────────────
if (resumeBtn) {
  resumeBtn.addEventListener('click', async function() {
    var phoneInput = document.getElementById('returnPhone');
    var phone = ((phoneInput ? phoneInput.value : '') || '').trim();
    if (!phone || !/^(07|01|\+?2547|\+?2541)\d{7,}$/.test(phone.replace(/\s/g,''))) {
      showToast('Please enter the phone number you paid with.', 'error');
      return;
    }
    resumeBtn.disabled    = true;
    resumeBtn.textContent = 'Checking...';
    try {
      var res  = await fetch(API_BASE + '/api/access/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: phone }),
      });
      var data = await res.json();
      if (data.success) {
        localStorage.setItem('sf_phone', data.phone);
        localStorage.setItem('sf_name',  data.name);
        showContinueBanner(data.name, data.phone);
      } else {
        showToast('No paid enrolment found for this number. Please pay to enroll.', 'error');
        resumeBtn.disabled    = false;
        resumeBtn.textContent = 'Continue Learning \u2192';
      }
    } catch(e) {
      showToast('Network error. Check your connection and try again.', 'error');
      resumeBtn.disabled    = false;
      resumeBtn.textContent = 'Continue Learning \u2192';
    }
  });
}

// ── TOAST ─────────────────────────────────────────────────────
function showToast(message, type) {
  var existing = document.querySelector('.sf-toast');
  if (existing) existing.remove();
  var t = document.createElement('div');
  t.className = 'sf-toast';
  t.textContent = message;
  Object.assign(t.style, {
    position: 'fixed', top: '80px', right: '20px',
    background: type === 'error' ? '#EF4444' : '#10B981',
    color: 'white', padding: '14px 22px', borderRadius: '12px',
    fontSize: '14px', fontWeight: '600', zIndex: '9999',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    fontFamily: 'Inter, sans-serif', maxWidth: '340px',
    animation: 'toastIn 0.3s ease',
  });
  document.body.appendChild(t);
  setTimeout(function() { if (t.parentNode) t.remove(); }, 5000);
}
