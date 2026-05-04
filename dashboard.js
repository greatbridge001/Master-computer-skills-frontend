// ===== DASHBOARD LOGIC =====
const API_BASE = window.location.hostname === 'localhost'
  ? 'http://localhost:4000'
  : 'https://master-comp-skills-backend.onrender.com';

const urlParams   = new URLSearchParams(window.location.search);
const phone       = urlParams.get('phone') || localStorage.getItem('sf_phone');
const studentName = localStorage.getItem('sf_name') || 'Student';

// Guard — no phone = not paid, send home
if (!phone) window.location.href = 'index.html';

document.getElementById('welcomeMsg').textContent = 'Welcome back, ' + studentName + ' 👋';
document.getElementById('navStudentName').textContent = studentName;
const refDisp = document.getElementById('refDisplay');
if (refDisp) refDisp.textContent = 'Logged in as: ' + phone;

let completedModules = JSON.parse(localStorage.getItem('sf_progress') || '[]');

// ── PROGRESS ─────────────────────────────────────────────────
function updateProgressBar() {
  const pct = Math.round((completedModules.length / MODULES.length) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = completedModules.length + ' of ' + MODULES.length + ' modules';
}

// ── DIAGRAMS per module ────────────────────────────────────────
const MODULE_DIAGRAMS = {
  1: `<div class="lesson-diagram">
    <div class="diagram-title">How a Computer Works</div>
    <div class="diagram-flow">
      <div class="df-box">⌨️<br>Input</div>
      <div class="df-arrow">→</div>
      <div class="df-box">🧠<br>Processing<br><small style="font-size:10px;color:#94a3b8;">CPU + RAM</small></div>
      <div class="df-arrow">→</div>
      <div class="df-box">💾<br>Storage</div>
      <div class="df-arrow">→</div>
      <div class="df-box">🖥️<br>Output</div>
    </div>
  </div>
  <div class="lesson-diagram" style="margin-top:12px;">
    <div class="diagram-title">Types of Computers</div>
    <div class="diagram-grid">
      <div class="dg-item"><div class="dg-icon">🖥️</div><div class="dg-label">Desktop</div><div class="dg-sub">Home & Office</div></div>
      <div class="dg-item"><div class="dg-icon">💻</div><div class="dg-label">Laptop</div><div class="dg-sub">Portable</div></div>
      <div class="dg-item"><div class="dg-icon">📱</div><div class="dg-label">Tablet / Phone</div><div class="dg-sub">Handheld</div></div>
      <div class="dg-item"><div class="dg-icon">🏢</div><div class="dg-label">Mainframe</div><div class="dg-sub">Banks / Govt</div></div>
      <div class="dg-item"><div class="dg-icon">🔬</div><div class="dg-label">Supercomputer</div><div class="dg-sub">Research</div></div>
    </div>
  </div>`,
  2: `<div class="lesson-diagram">
    <div class="diagram-title">Computer Hardware Components</div>
    <div class="diagram-grid">
      <div class="dg-item"><div class="dg-icon">🧠</div><div class="dg-label">CPU</div><div class="dg-sub">Processes instructions</div></div>
      <div class="dg-item"><div class="dg-icon">📋</div><div class="dg-label">RAM</div><div class="dg-sub">Working memory</div></div>
      <div class="dg-item"><div class="dg-icon">💾</div><div class="dg-label">HDD / SSD</div><div class="dg-sub">Permanent storage</div></div>
      <div class="dg-item"><div class="dg-icon">🖥️</div><div class="dg-label">Monitor</div><div class="dg-sub">Output display</div></div>
      <div class="dg-item"><div class="dg-icon">⌨️</div><div class="dg-label">Keyboard</div><div class="dg-sub">Text input</div></div>
      <div class="dg-item"><div class="dg-icon">🖱️</div><div class="dg-label">Mouse</div><div class="dg-sub">Pointer input</div></div>
    </div>
  </div>
  <div class="lesson-diagram" style="margin-top:12px;">
    <div class="diagram-title">Input → Process → Output Flow</div>
    <div class="diagram-flow">
      <div class="df-box">Type on keyboard</div>
      <div class="df-arrow">→</div>
      <div class="df-box">CPU processes key signal</div>
      <div class="df-arrow">→</div>
      <div class="df-box">Letter appears on screen</div>
    </div>
  </div>`,
  3: `<div class="lesson-diagram">
    <div class="diagram-title">Microsoft Word Interface Layout</div>
    <div style="background:white;border:2px solid var(--gray-200);border-radius:8px;overflow:hidden;font-size:11px;text-align:left;">
      <div style="background:#2563EB;color:white;padding:6px 12px;font-weight:700;font-size:11px;">📄 My Document.docx — Microsoft Word</div>
      <div style="background:#EEF2FF;padding:4px 12px;border-bottom:1px solid var(--gray-200);display:flex;gap:16px;font-weight:700;font-size:11px;color:var(--primary);">
        <span>Home</span><span>Insert</span><span>Page Layout</span><span>Review</span><span>View</span>
      </div>
      <div style="background:#F8FAFC;padding:6px 12px;border-bottom:1px solid var(--gray-200);display:flex;gap:10px;font-size:12px;align-items:center;">
        <span style="font-weight:700;background:white;padding:2px 8px;border:1px solid var(--gray-200);border-radius:4px;">B</span>
        <span style="font-style:italic;background:white;padding:2px 8px;border:1px solid var(--gray-200);border-radius:4px;">I</span>
        <span style="text-decoration:underline;background:white;padding:2px 8px;border:1px solid var(--gray-200);border-radius:4px;">U</span>
        <span style="color:var(--gray-400);">|</span>
        <span style="background:white;padding:2px 8px;border:1px solid var(--gray-200);border-radius:4px;">Calibri ▾</span>
        <span style="background:white;padding:2px 8px;border:1px solid var(--gray-200);border-radius:4px;">12 ▾</span>
      </div>
      <div style="background:white;min-height:60px;padding:12px 24px;font-size:12px;color:var(--gray-600);">
        Type your document here...<span style="border-right:2px solid #2563EB;margin-left:1px;">&nbsp;</span>
      </div>
      <div style="background:var(--gray-50);padding:4px 12px;border-top:1px solid var(--gray-200);font-size:10px;color:var(--gray-400);">Page 1 of 1 &nbsp;|&nbsp; Words: 0 &nbsp;|&nbsp; English (Kenya)</div>
    </div>
    <div style="margin-top:6px;font-size:11px;color:var(--gray-400);">↑ The ribbon contains all your formatting tools organized in tabs</div>
  </div>`,
  4: `<div class="lesson-diagram">
    <div class="diagram-title">Excel Spreadsheet Structure</div>
    <div style="background:white;border:2px solid var(--gray-200);border-radius:8px;overflow:hidden;font-size:11px;">
      <div style="background:#217346;color:white;padding:6px 12px;font-weight:700;font-size:11px;">📊 Student Scores.xlsx — Microsoft Excel</div>
      <div style="display:grid;grid-template-columns:36px repeat(4,1fr);gap:0;text-align:center;">
        <div style="background:#F8FAFC;padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-400);font-size:10px;"></div>
        <div style="background:#F8FAFC;padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-600);">A</div>
        <div style="background:#F8FAFC;padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-600);">B</div>
        <div style="background:#F8FAFC;padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-600);">C</div>
        <div style="background:#EEF2FF;padding:6px;border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--primary);">D (Formula)</div>
        <div style="background:#F8FAFC;padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-400);font-size:10px;">1</div>
        <div style="padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-900);">Name</div>
        <div style="padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-900);">Maths</div>
        <div style="padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-900);">English</div>
        <div style="padding:6px;border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--primary);">Average</div>
        <div style="background:#F8FAFC;padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);font-weight:700;color:var(--gray-400);font-size:10px;">2</div>
        <div style="padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);color:var(--gray-700);">Mary</div>
        <div style="padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);color:var(--gray-700);">85</div>
        <div style="padding:6px;border-right:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);color:var(--gray-700);">78</div>
        <div style="padding:6px;border-bottom:1px solid var(--gray-200);color:var(--primary);font-weight:700;">=AVERAGE(B2:C2)</div>
      </div>
    </div>
    <div style="margin-top:6px;font-size:11px;color:var(--gray-400);">↑ Cell D2 uses a formula — Excel calculates the result automatically</div>
  </div>`,
  5: `<div class="lesson-diagram">
    <div class="diagram-title">Database Structure: Tables, Fields & Records</div>
    <div class="diagram-grid" style="grid-template-columns:1fr 1fr;">
      <div class="dg-item" style="text-align:left;padding:16px;">
        <div class="dg-label" style="margin-bottom:8px;">📋 Students Table</div>
        <div style="font-size:10px;color:var(--primary);font-weight:700;margin-bottom:4px;">FIELDS (Columns)</div>
        <div style="font-size:11px;color:var(--gray-600);">StudentID | Name | Class | Score</div>
        <div style="font-size:10px;color:var(--gray-400);margin-top:8px;">Each row = one RECORD</div>
      </div>
      <div class="dg-item" style="text-align:left;padding:16px;">
        <div class="dg-label" style="margin-bottom:8px;">🔍 Query Result</div>
        <div style="font-size:10px;color:var(--primary);font-weight:700;margin-bottom:4px;">WHERE Score &gt; 70</div>
        <div style="font-size:11px;color:var(--gray-600);">Shows only matching records</div>
        <div style="font-size:10px;color:var(--gray-400);margin-top:8px;">Filter without deleting data</div>
      </div>
    </div>
    <div class="diagram-flow" style="margin-top:12px;">
      <div class="df-box">Table<br><small style="font-size:10px;">stores data</small></div>
      <div class="df-arrow">→</div>
      <div class="df-box">Query<br><small style="font-size:10px;">filters data</small></div>
      <div class="df-arrow">→</div>
      <div class="df-box">Form<br><small style="font-size:10px;">enter data</small></div>
      <div class="df-arrow">→</div>
      <div class="df-box">Report<br><small style="font-size:10px;">print data</small></div>
    </div>
  </div>`,
  6: `<div class="lesson-diagram">
    <div class="diagram-title">How the Internet Works</div>
    <div class="diagram-flow" style="flex-wrap:wrap;gap:6px;">
      <div class="df-box">Your Device<br>📱</div>
      <div class="df-arrow">→</div>
      <div class="df-box">Router / Data<br>📡</div>
      <div class="df-arrow">→</div>
      <div class="df-box">Internet<br>🌐</div>
      <div class="df-arrow">→</div>
      <div class="df-box">Web Server<br>🖥️</div>
      <div class="df-arrow">→</div>
      <div class="df-box">Website loads<br>✅</div>
    </div>
  </div>
  <div class="lesson-diagram" style="margin-top:12px;">
    <div class="diagram-title">Parts of an Email Address</div>
    <div style="display:flex;align-items:center;justify-content:center;gap:0;font-size:15px;font-weight:700;flex-wrap:wrap;">
      <span style="background:#EEF2FF;color:var(--primary);padding:8px 14px;border-radius:8px 0 0 8px;border:2px solid var(--primary);">mary.wanjiku</span>
      <span style="background:var(--gray-100);color:var(--gray-500);padding:8px 6px;border-top:2px solid var(--gray-200);border-bottom:2px solid var(--gray-200);">@</span>
      <span style="background:#ECFEFF;color:var(--accent);padding:8px 14px;border-radius:0 8px 8px 0;border:2px solid var(--accent);">gmail.com</span>
    </div>
    <div style="display:flex;justify-content:center;gap:60px;margin-top:8px;font-size:11px;color:var(--gray-400);">
      <span>← Username</span><span>Domain →</span>
    </div>
  </div>`,
  7: `<div class="lesson-diagram">
    <div class="diagram-title">File and Folder Hierarchy</div>
    <div style="text-align:left;padding:8px;font-size:12px;font-family:monospace;">
      <div style="color:var(--gray-900);font-weight:700;">📁 My Course Work</div>
      <div style="margin-left:20px;color:var(--gray-700);">📁 Notes</div>
      <div style="margin-left:40px;color:var(--gray-500);">📄 Module-1-Notes.docx</div>
      <div style="margin-left:40px;color:var(--gray-500);">📄 Module-2-Notes.docx</div>
      <div style="margin-left:20px;color:var(--gray-700);">📁 Assignments</div>
      <div style="margin-left:40px;color:var(--gray-500);">📄 Excel-Task.xlsx</div>
      <div style="margin-left:20px;color:var(--gray-700);">📁 Downloads</div>
      <div style="margin-left:40px;color:var(--gray-500);">📄 offline-mod1.html</div>
    </div>
  </div>
  <div class="lesson-diagram" style="margin-top:12px;">
    <div class="diagram-title">Backup Options</div>
    <div class="diagram-grid">
      <div class="dg-item"><div class="dg-icon">🔌</div><div class="dg-label">External HDD</div><div class="dg-sub">Large capacity</div></div>
      <div class="dg-item"><div class="dg-icon">💾</div><div class="dg-label">USB Flash Drive</div><div class="dg-sub">Portable & quick</div></div>
      <div class="dg-item"><div class="dg-icon">☁️</div><div class="dg-label">Google Drive</div><div class="dg-sub">Access anywhere</div></div>
    </div>
  </div>`,
  8: `<div class="lesson-diagram">
    <div class="diagram-title">Design Principles at a Glance</div>
    <div class="diagram-grid">
      <div class="dg-item"><div class="dg-icon">⚖️</div><div class="dg-label">Balance</div><div class="dg-sub">Even visual weight</div></div>
      <div class="dg-item"><div class="dg-icon">🔆</div><div class="dg-label">Contrast</div><div class="dg-sub">Make key items stand out</div></div>
      <div class="dg-item"><div class="dg-icon">📐</div><div class="dg-label">Alignment</div><div class="dg-sub">Lines up neatly</div></div>
      <div class="dg-item"><div class="dg-icon">🔁</div><div class="dg-label">Repetition</div><div class="dg-sub">Consistent style</div></div>
      <div class="dg-item"><div class="dg-icon">🤝</div><div class="dg-label">Proximity</div><div class="dg-sub">Group related items</div></div>
      <div class="dg-item"><div class="dg-icon">⬜</div><div class="dg-label">White Space</div><div class="dg-sub">Room to breathe</div></div>
    </div>
  </div>
  <div class="lesson-diagram" style="margin-top:12px;">
    <div class="diagram-title">Color Psychology</div>
    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
      <div style="background:#EF4444;color:white;padding:8px 14px;border-radius:8px;font-size:11px;font-weight:700;">🔴 Urgency / Energy</div>
      <div style="background:#3B82F6;color:white;padding:8px 14px;border-radius:8px;font-size:11px;font-weight:700;">🔵 Trust / Calm</div>
      <div style="background:#10B981;color:white;padding:8px 14px;border-radius:8px;font-size:11px;font-weight:700;">🟢 Growth / Health</div>
      <div style="background:#F59E0B;color:white;padding:8px 14px;border-radius:8px;font-size:11px;font-weight:700;">🟡 Optimism / Warmth</div>
    </div>
  </div>`,
  9: `<div class="lesson-diagram">
    <div class="diagram-title">Common Cyber Threats</div>
    <div class="diagram-grid">
      <div class="dg-item"><div class="dg-icon">🦠</div><div class="dg-label">Virus</div><div class="dg-sub">Infects your files</div></div>
      <div class="dg-item"><div class="dg-icon">🪱</div><div class="dg-label">Worm</div><div class="dg-sub">Spreads on its own</div></div>
      <div class="dg-item"><div class="dg-icon">🔒</div><div class="dg-label">Ransomware</div><div class="dg-sub">Locks your files</div></div>
      <div class="dg-item"><div class="dg-icon">🎣</div><div class="dg-label">Phishing</div><div class="dg-sub">Fake email scams</div></div>
      <div class="dg-item"><div class="dg-icon">🕵️</div><div class="dg-label">Spyware</div><div class="dg-sub">Steals your data</div></div>
      <div class="dg-item"><div class="dg-icon">📢</div><div class="dg-label">Adware</div><div class="dg-sub">Unwanted ads</div></div>
    </div>
  </div>
  <div class="lesson-diagram" style="margin-top:12px;">
    <div class="diagram-title">Strong vs Weak Passwords</div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
      <div style="border:2px solid #EF4444;border-radius:8px;padding:10px 16px;font-size:12px;">
        <div style="color:#EF4444;font-weight:700;margin-bottom:4px;">❌ Weak</div>
        <div style="font-family:monospace;">password123</div>
        <div style="font-family:monospace;">john1990</div>
      </div>
      <div style="border:2px solid #10B981;border-radius:8px;padding:10px 16px;font-size:12px;">
        <div style="color:#10B981;font-weight:700;margin-bottom:4px;">✅ Strong</div>
        <div style="font-family:monospace;">M@ry#2024!Ke</div>
        <div style="font-family:monospace;">Tr0pical$Tree7</div>
      </div>
    </div>
  </div>`,
};

// ── RENDER MODULE ─────────────────────────────────────────────
function renderModule(moduleId) {
  const mod = MODULES.find(m => m.id === moduleId);
  if (!mod) return;

  document.querySelectorAll('.sidebar-nav a').forEach(a => {
    a.classList.toggle('active', parseInt(a.dataset.mod) === moduleId);
  });

  const area = document.getElementById('lessonArea');
  const done = completedModules.includes(moduleId);
  const diagram = MODULE_DIAGRAMS[moduleId] || '';

  const lessonsHTML = mod.lessons.map((l, i) => `
    <div class="lesson-section">
      <h3>Lesson ${i + 1} — ${l.title}</h3>
      ${l.notes.split('\n\n').map(p => `<p>${p}</p>`).join('')}
      ${i === 0 && diagram ? diagram : ''}
    </div>
  `).join('');

  // Assignment submit form
  const assignKey = 'assign_sub_' + moduleId;
  const prevSub = localStorage.getItem(assignKey) || '';
  const submitForm = `
    <div class="assignment-submit">
      <p style="font-size:13px;font-weight:700;color:var(--gray-700);margin-bottom:8px;">📤 Submit Your Assignment</p>
      <textarea id="assignText_${moduleId}" placeholder="Type your assignment answer here...">${prevSub}</textarea>
      <button class="btn-submit-assignment" onclick="submitAssignment(${moduleId})">
        📨 Submit Assignment
      </button>
      <div class="submit-success" id="submitOk_${moduleId}">✅ Submitted successfully!</div>
    </div>
  `;

  area.innerHTML = `
    <div class="lesson-card">
      <div class="lesson-card-header">
        <div>
          <div style="font-size:11px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:0.12em;margin-bottom:6px;">Module ${mod.id} of ${MODULES.length}</div>
          <h2>${mod.title}</h2>
        </div>
        ${done ? '<span class="module-lock done">✓ Completed</span>' : ''}
      </div>
      <div class="lesson-card-body">
        ${lessonsHTML}
        <div class="lesson-section">
          <h3>Key Points</h3>
          <ul>${mod.keyPoints.map(kp => `<li>${kp}</li>`).join('')}</ul>
        </div>
        <div class="lesson-section">
          <h3>Practical Task</h3>
          <p>${mod.practicalTask}</p>
        </div>
        <div class="lesson-section">
          <h3>Assignment</h3>
          <div class="assignment-box">
            <div class="ab-label">📝 Assignment</div>
            <p>${mod.assignment}</p>
          </div>
          ${assignForm(moduleId)}
        </div>
      </div>
      <div class="lesson-actions">
        ${!done
          ? `<button class="btn-primary" onclick="markComplete(${mod.id})">✓ Mark as Complete</button>`
          : `<span style="font-size:14px;color:var(--success);font-weight:700;">✓ Module completed</span>`
        }
        <button class="btn-ghost" onclick="downloadModule(${mod.id})" style="color:var(--gray-700);">⬇ Download Offline</button>
        ${moduleId < MODULES.length
          ? `<button class="btn-ghost" onclick="renderModule(${moduleId + 1})" style="margin-left:auto;">Next Module →</button>`
          : '<span style="margin-left:auto;font-size:13px;color:var(--success);font-weight:700;">🎉 Final Module!</span>'
        }
      </div>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── ASSIGNMENT FORM ───────────────────────────────────────────
function assignForm(moduleId) {
  const assignKey = 'assign_sub_' + moduleId;
  const prevSub = localStorage.getItem(assignKey) || '';
  return `
    <div class="assignment-submit">
      <p style="font-size:13px;font-weight:700;color:var(--gray-700);margin-bottom:8px;">📤 Submit Your Assignment</p>
      <textarea id="assignText_${moduleId}" placeholder="Type your assignment answer here...">${prevSub}</textarea>
      <button class="btn-submit-assignment" onclick="submitAssignment(${moduleId})">
        📨 Submit Assignment
      </button>
      <div class="submit-success" id="submitOk_${moduleId}">${prevSub ? '✅ Previously submitted. You can update it.' : ''}</div>
    </div>
  `;
}

// ── SUBMIT ASSIGNMENT — saves locally + sends to backend ──────
async function submitAssignment(moduleId) {
  const textarea = document.getElementById('assignText_' + moduleId);
  const okMsg    = document.getElementById('submitOk_' + moduleId);
  const btn      = textarea ? textarea.nextElementSibling : null;
  const text     = (textarea ? textarea.value : '').trim();
  if (!text) { showDashToast('Please write your assignment before submitting.', 'error'); return; }

  // Save locally
  localStorage.setItem('assign_sub_' + moduleId, text);

  const mod  = MODULES.find(m => m.id === moduleId);
  const name = studentName;

  // Send to backend (which forwards to admin and WhatsApp)
  try {
    if (btn) { btn.textContent = 'Submitting...'; btn.disabled = true; }
    await fetch(API_BASE + '/api/assignments/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone,
        name,
        moduleId,
        moduleTitle: mod ? mod.title : 'Module ' + moduleId,
        answer: text,
      }),
    });
  } catch(e) {
    // Silent — still saved locally
  } finally {
    if (btn) { btn.textContent = '📨 Submit Assignment'; btn.disabled = false; }
  }

  if (okMsg) { okMsg.textContent = '✅ Submitted! Your instructor will review it.'; okMsg.style.display = 'block'; }
  showDashToast('Assignment submitted!', 'success');
}

// ── MARK COMPLETE ─────────────────────────────────────────────
function markComplete(id) {
  if (!completedModules.includes(id)) {
    completedModules.push(id);
    localStorage.setItem('sf_progress', JSON.stringify(completedModules));
  }
  updateProgressBar();
  renderModule(id);
  if (id < MODULES.length) setTimeout(() => renderModule(id + 1), 800);
}

// ── DOWNLOAD OFFLINE ──────────────────────────────────────────
function downloadModule(moduleId) {
  const mod = MODULES.find(m => m.id === moduleId);
  if (!mod) return;
  const diagramHTML = MODULE_DIAGRAMS[moduleId] || '';
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${mod.title} — Smartfuture</title>
  <style>
    body{font-family:'Segoe UI',Arial,sans-serif;max-width:720px;margin:40px auto;padding:0 24px;color:#1e293b;line-height:1.8;background:#fff;}
    .top{background:linear-gradient(135deg,#4F46E5,#3730A3);color:white;padding:28px 32px;border-radius:14px;margin-bottom:36px;}
    .top .mod-tag{font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.6);margin-bottom:6px;}
    .top h2{font-size:26px;margin:0;font-weight:800;}
    h3{font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#4F46E5;margin:28px 0 10px;border-bottom:2px solid #EEF2FF;padding-bottom:6px;}
    p{margin-bottom:14px;color:#475569;}
    ul{padding-left:18px;margin-bottom:14px;}
    li{margin-bottom:8px;color:#475569;}
    .kbox{background:#F8FAFC;border-left:4px solid #4F46E5;padding:16px 20px;border-radius:6px;margin:16px 0;}
    .tbox{background:#FFFBEB;border:1px solid #FED7AA;padding:16px 20px;border-radius:8px;margin:16px 0;}
    .ft{margin-top:48px;border-top:1px solid #e2e8f0;padding-top:16px;font-size:12px;color:#94a3b8;}
    @media print{body{max-width:100%;}}
  </style>
</head>
<body>
  <div class="top">
    <div class="mod-tag">Smartfuture Digital Skills · Module ${mod.id}</div>
    <h2>${mod.title}</h2>
  </div>
  ${mod.lessons.map((l, i) => `
    <h3>Lesson ${i + 1}: ${l.title}</h3>
    ${l.notes.split('\n\n').map(p => `<p>${p}</p>`).join('')}
  `).join('')}
  <h3>Key Points</h3>
  <div class="kbox"><ul>${mod.keyPoints.map(kp => `<li>${kp}</li>`).join('')}</ul></div>
  <h3>Practical Task</h3>
  <div class="tbox"><p>${mod.practicalTask}</p></div>
  <h3>Assignment</h3>
  <div class="tbox"><p>${mod.assignment}</p></div>
  <div class="ft">Smartfuture Digital Skills &nbsp;|&nbsp; WhatsApp Support: +254 769 642 043 &nbsp;|&nbsp; Offline copy</div>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = `Module-${mod.id}-${mod.title.replace(/\s+/g, '-')}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

// ── SIDEBAR CLICK ─────────────────────────────────────────────
document.getElementById('sidebarNav').addEventListener('click', e => {
  const link = e.target.closest('a[data-mod]');
  if (link) { e.preventDefault(); renderModule(parseInt(link.dataset.mod)); }
});

// ── TOAST ─────────────────────────────────────────────────────
function showDashToast(msg, type) {
  var t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position:'fixed', bottom:'90px', right:'24px',
    background: type === 'error' ? '#EF4444' : '#10B981',
    color:'white', padding:'12px 20px', borderRadius:'10px',
    fontSize:'14px', fontWeight:'600', zIndex:'9999',
    boxShadow:'0 4px 16px rgba(0,0,0,0.15)',
    fontFamily:'Inter,sans-serif', animation:'toastIn 0.3s ease',
  });
  document.body.appendChild(t);
  setTimeout(function() { if (t.parentNode) t.remove(); }, 4000);
}

// ── INIT ──────────────────────────────────────────────────────
updateProgressBar();
renderModule(1);
