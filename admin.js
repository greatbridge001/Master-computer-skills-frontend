// ===== ADMIN PANEL LOGIC =====
const API_BASE = window.location.hostname === 'localhost'
  ? 'http://localhost:4000'
  : 'https://master-comp-skills-backend.onrender.com'; // <-- UPDATE after deploying to Render

let allStudents = [];

// ===== LOGIN =====
document.getElementById('adminLoginBtn').addEventListener('click', async () => {
  const pass = document.getElementById('adminPass').value;
  if (!pass) return;

  try {
    const res = await fetch(`${API_BASE}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pass })
    });
    const data = await res.json();
    if (data.success) {
      sessionStorage.setItem('sf_admin', data.token);
      document.getElementById('adminLogin').classList.add('hidden');
      document.getElementById('adminDashboard').classList.remove('hidden');
      loadDashboard();
      // Show callback URL in settings
      document.getElementById('callbackDisplay').textContent =
        `${API_BASE}/api/pay/callback`;
    } else {
      document.getElementById('loginError').style.display = 'block';
    }
  } catch (e) {
    document.getElementById('loginError').textContent = 'Cannot reach server. Check your backend URL in admin.js.';
    document.getElementById('loginError').style.display = 'block';
  }
});

document.getElementById('adminPass').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('adminLoginBtn').click();
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem('sf_admin');
  location.reload();
});

// ===== TABS =====
document.querySelectorAll('.admin-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// ===== LOAD DASHBOARD DATA =====
async function loadDashboard() {
  const token = sessionStorage.getItem('sf_admin');
  try {
    const res = await fetch(`${API_BASE}/api/admin/students`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.students) {
      allStudents = data.students;
      document.getElementById('statStudents').textContent = data.students.length;
      document.getElementById('statPayments').textContent =
        data.students.filter(s => s.status === 'paid').length;
      renderStudentsTable(data.students);
    }
    // Load current price
    const settingsRes = await fetch(`${API_BASE}/api/admin/settings`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const settingsData = await settingsRes.json();
    if (settingsData.settings) {
      document.getElementById('statPrice').textContent = `KSh ${settingsData.settings.price}`;
      document.getElementById('priceInput').value = settingsData.settings.price;
    }
  } catch (e) {
    document.getElementById('studentsTableBody').innerHTML =
      `<tr><td colspan="5" style="text-align:center;color:#d92b2b;padding:32px;">
        Could not load data. Check that the backend is running and the URL is correct in admin.js.
      </td></tr>`;
  }
}

// ===== RENDER STUDENTS TABLE =====
function renderStudentsTable(students) {
  const tbody = document.getElementById('studentsTableBody');
  if (!students.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#9ca3af;padding:32px;">No students enrolled yet.</td></tr>`;
    return;
  }
  // Sort newest first
  const sorted = [...students].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  tbody.innerHTML = sorted.map(s => `
    <tr>
      <td style="font-weight:600;color:#111;">${s.name}</td>
      <td>${s.phone}</td>
      <td><code style="background:#f5f5f3;padding:2px 8px;border-radius:5px;font-size:12px;color:#d92b2b;">${s.reference}</code></td>
      <td>${new Date(s.createdAt).toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
      <td><span class="status-badge ${s.status !== 'paid' ? 'status-pending' : ''}">${s.status.toUpperCase()}</span></td>
    </tr>
  `).join('');
}

// ===== SEARCH STUDENTS =====
function filterStudents() {
  const q = document.getElementById('searchStudents').value.toLowerCase();
  const filtered = allStudents.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.phone.includes(q) ||
    s.reference.toLowerCase().includes(q)
  );
  renderStudentsTable(filtered);
}

// ===== SAVE MODULE NOTES =====
document.getElementById('saveModuleBtn').addEventListener('click', async () => {
  const moduleId = document.getElementById('moduleSelect').value;
  const notes = document.getElementById('moduleNotes').value;
  const token = sessionStorage.getItem('sf_admin');
  const fb = document.getElementById('saveFeedback');

  try {
    const res = await fetch(`${API_BASE}/api/admin/modules/${moduleId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ notes })
    });
    const data = await res.json();
    fb.textContent = data.success ? 'Saved successfully.' : 'Failed to save.';
    fb.classList.remove('hidden');
    setTimeout(() => fb.classList.add('hidden'), 3000);
  } catch (e) {
    fb.textContent = 'Failed. Check backend.';
    fb.classList.remove('hidden');
  }
});

// ===== UPLOAD PDF =====
document.getElementById('uploadPdfBtn').addEventListener('click', async () => {
  const file = document.getElementById('pdfUpload').files[0];
  if (!file) { alert('Please select a PDF file first.'); return; }

  const fb = document.getElementById('uploadFeedback');
  fb.textContent = 'Uploading...';
  fb.classList.remove('hidden');

  const formData = new FormData();
  formData.append('pdf', file);
  const token = sessionStorage.getItem('sf_admin');

  try {
    const res = await fetch(`${API_BASE}/api/admin/upload-pdf`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });
    const data = await res.json();
    fb.textContent = data.success ? 'PDF uploaded successfully.' : 'Upload failed. Try again.';
  } catch (e) {
    fb.textContent = 'Upload failed. Check backend connection.';
  }
  setTimeout(() => fb.classList.add('hidden'), 4000);
});

// ===== UPDATE PRICE =====
document.getElementById('savePriceBtn').addEventListener('click', async () => {
  const price = parseInt(document.getElementById('priceInput').value);
  if (!price || price < 1) { alert('Please enter a valid price of at least KSh 1.'); return; }

  const token = sessionStorage.getItem('sf_admin');
  const fb = document.getElementById('priceFeedback');
  try {
    const res = await fetch(`${API_BASE}/api/admin/settings`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ price })
    });
    const data = await res.json();
    if (data.success) {
      document.getElementById('statPrice').textContent = `KSh ${price}`;
      fb.classList.remove('hidden');
      setTimeout(() => fb.classList.add('hidden'), 3000);
    }
  } catch (e) { alert('Failed to update price. Check backend.'); }
});

// ===== CHANGE PASSWORD =====
document.getElementById('savePasswordBtn').addEventListener('click', async () => {
  const pass = document.getElementById('newPassword').value;
  if (!pass || pass.length < 6) { alert('Password must be at least 6 characters.'); return; }

  const token = sessionStorage.getItem('sf_admin');
  const fb = document.getElementById('passwordFeedback');
  try {
    await fetch(`${API_BASE}/api/admin/password`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ password: pass })
    });
    fb.classList.remove('hidden');
    setTimeout(() => {
      fb.classList.add('hidden');
      sessionStorage.removeItem('sf_admin');
      location.reload();
    }, 2000);
  } catch (e) { alert('Failed. Check backend.'); }
});

// ===== COPY CALLBACK URL =====
document.getElementById('copyCallbackBtn').addEventListener('click', () => {
  const url = document.getElementById('callbackDisplay').textContent;
  navigator.clipboard.writeText(url).then(() => {
    document.getElementById('copyCallbackBtn').textContent = 'Copied!';
    setTimeout(() => {
      document.getElementById('copyCallbackBtn').textContent = 'Copy Callback URL';
    }, 2000);
  });
});

// ===== LOAD ASSIGNMENTS =====
async function loadAssignments() {
  const token = sessionStorage.getItem('sf_admin');
  const container = document.getElementById('assignmentsContainer');
  if (!container) return;
  try {
    const res  = await fetch(`${API_BASE}/api/assignments`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.submissions || data.submissions.length === 0) {
      container.innerHTML = '<p style="color:#94a3b8;font-size:14px;padding:24px 0;">No assignments submitted yet.</p>';
      return;
    }
    container.innerHTML = data.submissions.map(s => `
      <div class="assignment-card">
        <div class="ac-header">
          <div>
            <div class="ac-name">${s.name}</div>
            <div style="font-size:12px;color:#94a3b8;">${s.phone}</div>
          </div>
          <span class="ac-module">Module ${s.moduleId}: ${s.moduleTitle}</span>
        </div>
        <div class="ac-time">${new Date(s.submittedAt).toLocaleString()}</div>
        <div class="ac-text" style="margin-top:8px;">${s.answer.replace(/\n/g,'<br>')}</div>
      </div>
    `).join('');
  } catch(e) {
    if (container) container.innerHTML = '<p style="color:#ef4444;font-size:14px;">Could not load assignments. Check backend URL.</p>';
  }
}

// Hook into tab click to load assignments on demand
document.querySelectorAll('.admin-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.dataset.tab === 'assignments') loadAssignments();
  });
});
