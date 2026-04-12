// ─── SVG ICONS ───────────────────────────────────────────────────────────────
const ICONS = {
  briefcase: `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  search:    `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  user:      `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  building:  `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>`,
  chart:     `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  bell:      `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  logout:    `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  plus:      `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  edit:      `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash:     `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  check:     `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x:         `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  map:       `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock:     `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  dollar:    `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  eye:       `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  file:      `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  home:      `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  users:     `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  send:      `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  tag:       `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  shield:    `<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
};

const icon = (name, size = 16) => (ICONS[name] || '').replace(/{s}/g, size);

// ─── CONSTANTS & HELPERS ──────────────────────────────────────────────────────
const todayStr = () => new Date().toISOString().split('T')[0];
const formatDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const statusColors = {
  applied:     { bg: '#dbeafe', text: '#1d4ed8' },
  reviewing:   { bg: '#fef3c7', text: '#d97706' },
  shortlisted: { bg: '#d1fae5', text: '#059669' },
  rejected:    { bg: '#fee2e2', text: '#dc2626' },
  accepted:    { bg: '#d1fae5', text: '#059669' },
  active:      { bg: '#d1fae5', text: '#059669' },
  closed:      { bg: '#fee2e2', text: '#dc2626' },
};

const pill = (status) => {
  const sc = statusColors[status] || statusColors.applied;
  return `<span class="pill" style="background:${sc.bg};color:${sc.text}">${status}</span>`;
};

// ─── IN-MEMORY STATE (UI only — data lives in Firestore) ─────────────────────
let state = {
  // Cached data fetched from Firestore
  users: [],
  jobs: [],
  applications: [],
  notifications: [],
  // UI state
  currentUser: null,
  page: 'landing',
  nav: 'dashboard',
  viewJob: null,
  authTab: 'login',
  authRole: 'jobseeker',
  notifOpen: false,
  editingJob: null,
  noteApp: null,
};

// ─── FIREBASE SHORTCUTS ───────────────────────────────────────────────────────
const db      = () => window.fbDb;
const auth    = () => window.fbAuth;
const storage = () => window.fbStorage;

const col = name => db().collection(name);

// Convert Firestore doc snapshot → plain object with id
const snap = doc => ({ id: doc.id, ...doc.data() });

// ─── BOOTSTRAP: load all data from Firestore into state ──────────────────────
async function loadAllData() {
  const [usersSnap, jobsSnap, appsSnap, notifsSnap] = await Promise.all([
    col('users').get(),
    col('jobs').get(),
    col('applications').get(),
    col('notifications').get(),
  ]);
  state.users        = usersSnap.docs.map(snap);
  state.jobs         = jobsSnap.docs.map(snap);
  state.applications = appsSnap.docs.map(snap);
  state.notifications= notifsSnap.docs.map(snap);
}

// ─── STATE HELPERS (read from local cache) ───────────────────────────────────
function getCompany(id) { return state.users.find(u => u.id === id); }
function getJob(id) { return state.jobs.find(j => j.id === id); }
function getUserNotifs() { return state.notifications.filter(n => n.userId === state.currentUser?.id); }
function getUnreadCount() { return getUserNotifs().filter(n => !n.read).length; }

// ─── AUTH ─────────────────────────────────────────────────────────────────────
async function login(email, password) {
  try {
    const cred = await auth().signInWithEmailAndPassword(email, password);
    const userDoc = await col('users').doc(cred.user.uid).get();
    if (!userDoc.exists) return { error: 'User profile not found in database.' };
    state.currentUser = snap(userDoc);
    state.page = 'dashboard';
    state.nav  = 'dashboard';
    state.viewJob = null;
    // Refresh local caches so data is current
    await loadAllData();
    return { success: true };
  } catch(e) {
    const msg = e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password' || e.code === 'auth/user-not-found'
      ? 'Invalid email or password.'
      : e.message;
    return { error: msg };
  }
}

async function signup(data) {
  try {
    const cred = await auth().createUserWithEmailAndPassword(data.email, data.password);
    const uid  = cred.user.uid;
    const newUser = {
      id:        uid,
      role:      data.role,
      name:      data.name,
      email:     data.email,
      createdAt: todayStr(),
      profile:   null,
    };
    await col('users').doc(uid).set(newUser);
    state.users.push(newUser);
    state.currentUser = newUser;
    state.page = 'dashboard';
    state.nav  = 'dashboard';
    return { success: true };
  } catch(e) {
    const msg = e.code === 'auth/email-already-in-use'
      ? 'Email already registered.'
      : e.message;
    return { error: msg };
  }
}

async function logout() {
  await auth().signOut();
  state.currentUser = null;
  state.page = 'landing';
  state.nav  = 'dashboard';
  state.viewJob = null;
}

// ─── USER / PROFILE ───────────────────────────────────────────────────────────
async function updateProfile(profileData) {
  const uid = state.currentUser.id;
  await col('users').doc(uid).update({ profile: profileData });
  state.users = state.users.map(u => u.id === uid ? { ...u, profile: profileData } : u);
  state.currentUser = { ...state.currentUser, profile: profileData };
}

async function deleteUser(userId) {
  // Delete user doc, their jobs, and their applications from Firestore
  const batch = db().batch();
  batch.delete(col('users').doc(userId));
  state.jobs.filter(j => j.companyId === userId).forEach(j => batch.delete(col('jobs').doc(j.id)));
  state.applications.filter(a => a.seekerId === userId).forEach(a => batch.delete(col('applications').doc(a.id)));
  await batch.commit();
  // Update local cache
  state.users        = state.users.filter(u => u.id !== userId);
  state.jobs         = state.jobs.filter(j => j.companyId !== userId);
  state.applications = state.applications.filter(a => a.seekerId !== userId);
}

// ─── JOBS ─────────────────────────────────────────────────────────────────────
async function postJob(jobData) {
  const ref = col('jobs').doc();
  const job = { id: ref.id, companyId: state.currentUser.id, ...jobData, postedAt: todayStr(), status: 'active' };
  await ref.set(job);
  state.jobs.push(job);
  return job;
}

async function updateJob(jobId, data) {
  await col('jobs').doc(jobId).update(data);
  state.jobs = state.jobs.map(j => j.id === jobId ? { ...j, ...data } : j);
}

async function deleteJob(jobId) {
  const batch = db().batch();
  batch.delete(col('jobs').doc(jobId));
  state.applications.filter(a => a.jobId === jobId).forEach(a => batch.delete(col('applications').doc(a.id)));
  await batch.commit();
  state.jobs         = state.jobs.filter(j => j.id !== jobId);
  state.applications = state.applications.filter(a => a.jobId !== jobId);
}

// ─── APPLICATIONS ─────────────────────────────────────────────────────────────
async function applyJob(jobId, coverLetter) {
  if (state.applications.find(a => a.jobId === jobId && a.seekerId === state.currentUser.id)) return { error: 'Already applied' };
  const ref = col('applications').doc();
  const app = { id: ref.id, jobId, seekerId: state.currentUser.id, status: 'applied', appliedAt: todayStr(), coverLetter, companyNote: '' };
  await ref.set(app);
  state.applications.push(app);
  const job = state.jobs.find(j => j.id === jobId);
  await addNotification(state.currentUser.id, `Your application for ${job?.title} has been submitted.`, 'info');
  const company = state.users.find(u => u.id === job?.companyId);
  if (company) await addNotification(company.id, `New application received for ${job?.title}.`, 'info');
  return { success: true };
}

async function updateApplication(appId, status, note = '') {
  await col('applications').doc(appId).update({ status, companyNote: note });
  state.applications = state.applications.map(a => a.id === appId ? { ...a, status, companyNote: note } : a);
  const app = state.applications.find(a => a.id === appId);
  const job = state.jobs.find(j => j.id === app?.jobId);
  if (app) await addNotification(app.seekerId, `Your application for ${job?.title} has been ${status}.`, status === 'rejected' ? 'error' : 'success');
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
async function addNotification(userId, message, type) {
  const ref = col('notifications').doc();
  const notif = { id: ref.id, userId, message, type, read: false, createdAt: todayStr() };
  await ref.set(notif);
  state.notifications.push(notif);
}

async function markNotifRead(notifId) {
  await col('notifications').doc(notifId).update({ read: true });
  state.notifications = state.notifications.map(n => n.id === notifId ? { ...n, read: true } : n);
}

async function markAllRead() {
  const unread = state.notifications.filter(n => n.userId === state.currentUser?.id && !n.read);
  const batch  = db().batch();
  unread.forEach(n => batch.update(col('notifications').doc(n.id), { read: true }));
  await batch.commit();
  state.notifications = state.notifications.map(n =>
    n.userId === state.currentUser?.id ? { ...n, read: true } : n
  );
}

// ─── RESUME UPLOAD (Firebase Storage) ────────────────────────────────────────
async function uploadResume(file, userId) {
  const ref = storage().ref(`resumes/${userId}/${file.name}`);
  await ref.put(file);
  const downloadUrl = await ref.getDownloadURL();
  return { downloadUrl, fileName: file.name };
}

// ─── RENDER ENGINE ────────────────────────────────────────────────────────────
function render() {
  const root = document.getElementById('root');
  if (state.page === 'landing') { root.innerHTML = renderLanding(); bindLanding(); return; }
  if (state.page === 'auth') { root.innerHTML = renderAuth(); bindAuth(); return; }
  const u = state.currentUser;
  if (u.role === 'jobseeker') { root.innerHTML = renderLayout(renderSeekerContent()); bindLayout(); bindSeekerContent(); }
  else if (u.role === 'company') { root.innerHTML = renderLayout(renderCompanyContent()); bindLayout(); bindCompanyContent(); }
  else if (u.role === 'admin') { root.innerHTML = renderLayout(renderAdminContent()); bindLayout(); bindAdminContent(); }
}

// Show a full-screen loading spinner over the current view
function showSpinner(msg = 'Saving…') {
  let el = document.getElementById('globalSpinner');
  if (!el) {
    el = document.createElement('div');
    el.id = 'globalSpinner';
    el.style.cssText = 'position:fixed;inset:0;background:rgba(255,255,255,0.75);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-family:DM Sans,sans-serif;font-size:14px;color:#7a7369';
    el.innerHTML = `<div style="width:32px;height:32px;border:3px solid #ddd8ce;border-top-color:#c9893c;border-radius:50%;animation:spin 0.8s linear infinite"></div><span>${msg}</span>`;
    document.body.appendChild(el);
  }
}
function hideSpinner() {
  document.getElementById('globalSpinner')?.remove();
}

// ─── LAYOUT ───────────────────────────────────────────────────────────────────
function getNavItems() {
  const u = state.currentUser;
  if (!u) return [];
  if (u.role === 'jobseeker') return [
    { id: 'dashboard', label: 'Dashboard', ico: 'home' },
    { id: 'jobs', label: 'Browse Jobs', ico: 'search' },
    { id: 'applications', label: 'My Applications', ico: 'send' },
    { id: 'profile', label: 'My Profile', ico: 'user' },
  ];
  if (u.role === 'company') return [
    { id: 'dashboard', label: 'Dashboard', ico: 'home' },
    { id: 'post', label: 'Post a Job', ico: 'plus' },
    { id: 'jobs', label: 'Manage Jobs', ico: 'briefcase' },
    { id: 'applicants', label: 'Applicants', ico: 'users' },
    { id: 'profile', label: 'Company Profile', ico: 'building' },
  ];
  return [
    { id: 'dashboard', label: 'Dashboard', ico: 'chart' },
    { id: 'users', label: 'Manage Users', ico: 'users' },
    { id: 'jobs', label: 'Manage Jobs', ico: 'briefcase' },
    { id: 'applications', label: 'All Applications', ico: 'file' },
  ];
}

function navTitle() {
  const titles = {
    dashboard: 'Dashboard',
    jobs: state.currentUser?.role === 'admin' ? 'Job Management' : 'Browse Jobs',
    applications: state.currentUser?.role === 'admin' ? 'All Applications' : 'My Applications',
    profile: state.currentUser?.role === 'company' ? 'Company Profile' : 'My Profile',
    post: 'Post a Job',
    applicants: 'Applicants',
    users: 'User Management',
  };
  return titles[state.nav] || 'Dashboard';
}

function renderLayout(content) {
  const u = state.currentUser;
  const initials = (u?.name || '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const navItems = getNavItems();
  const unread = getUnreadCount();
  const userNotifs = getUserNotifs();
  return `
<div class="app">
  <aside class="sidebar">
    <div class="sidebar-logo"><h2>Job<span>Portal</span></h2></div>
    <div class="sidebar-role"><span class="sidebar-role-badge">${u.role}</span></div>
    <nav class="sidebar-nav">
      ${navItems.map(item => `<button class="nav-item${state.nav === item.id ? ' active' : ''}" data-nav="${item.id}">${icon(item.ico, 16)} ${item.label}</button>`).join('')}
    </nav>
    <div class="sidebar-bottom">
      <div class="sidebar-user">
        <div class="sidebar-avatar">${initials}</div>
        <div class="sidebar-username">${u.name}</div>
      </div>
      <button class="logout-btn" id="logoutBtn">${icon('logout', 14)} Sign Out</button>
    </div>
  </aside>
  <main class="main">
    <div class="topbar">
      <span class="topbar-title">${navTitle()}</span>
      <div class="topbar-right">
        <div style="position:relative">
          <button class="notif-btn" id="notifBtn">${icon('bell', 18)}${unread > 0 ? '<div class="notif-badge"></div>' : ''}</button>
          <div class="notif-panel${state.notifOpen ? '' : ' hidden'}" id="notifPanel">
            <div class="notif-panel-header">
              <strong style="font-size:14px">Notifications</strong>
              <button class="btn btn-ghost btn-sm" id="markAllReadBtn" style="font-size:12px">Mark all read</button>
            </div>
            ${userNotifs.length === 0 ? '<div class="empty" style="padding:24px"><p>No notifications</p></div>' :
              [...userNotifs].reverse().map(n => `
                <div class="notif-item${!n.read ? ' unread' : ''}" data-notif-id="${n.id}">
                  ${!n.read ? '<div class="notif-dot"></div>' : ''}
                  <div style="flex:1"><div class="notif-text">${n.message}</div><div class="notif-time">${formatDate(n.createdAt)}</div></div>
                </div>`).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="content" id="mainContent">${content}</div>
  </main>
</div>`;
}

function bindLayout() {
  document.querySelectorAll('.nav-item[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => { state.nav = btn.dataset.nav; state.viewJob = null; state.editingJob = null; state.noteApp = null; render(); });
  });
  document.getElementById('logoutBtn')?.addEventListener('click', async () => { await logout(); render(); });
  document.getElementById('notifBtn')?.addEventListener('click', (e) => { e.stopPropagation(); state.notifOpen = !state.notifOpen; render(); });
  document.getElementById('markAllReadBtn')?.addEventListener('click', async (e) => { e.stopPropagation(); await markAllRead(); render(); });
  document.querySelectorAll('.notif-item[data-notif-id]').forEach(el => {
    el.addEventListener('click', async () => { await markNotifRead(el.dataset.notifId); state.notifOpen = false; render(); });
  });
  document.addEventListener('click', (e) => {
    if (state.notifOpen && !e.target.closest('#notifPanel') && !e.target.closest('#notifBtn')) {
      state.notifOpen = false; render();
    }
  }, { once: true });
}

// ─── LANDING ──────────────────────────────────────────────────────────────────
function renderLanding() {
  const activeJobs = state.jobs.filter(j => j.status === 'active').slice(0, 4);
  const companies = state.users.filter(u => u.role === 'company');
  const seekers = state.users.filter(u => u.role === 'jobseeker');
  return `
<div class="landing">
  <nav class="landing-nav">
    <div class="landing-nav-logo">Job<span>Portal</span></div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-secondary btn-sm" id="landingSignIn">Sign In</button>
      <button class="btn btn-primary btn-sm" id="landingGetStarted">Get Started</button>
    </div>
  </nav>
  <div class="landing-hero">
    <h1>Find Your Dream<br><em>Career</em> Today</h1>
    <p>Connect with top companies and discover opportunities that match your skills and ambitions.</p>
    <div class="landing-actions">
      <button class="btn-hero btn-hero-primary" id="landingFindJobs">Find Jobs</button>
      <button class="btn-hero btn-hero-secondary" id="landingPostJob">Post a Job</button>
    </div>
  </div>
  <div class="landing-stats">
    <div class="landing-stat"><div class="landing-stat-num">${state.jobs.filter(j => j.status === 'active').length}</div><div class="landing-stat-label">Active Jobs</div></div>
    <div class="landing-stat"><div class="landing-stat-num">${companies.length}</div><div class="landing-stat-label">Companies</div></div>
    <div class="landing-stat"><div class="landing-stat-num">${seekers.length}</div><div class="landing-stat-label">Job Seekers</div></div>
    <div class="landing-stat"><div class="landing-stat-num">${state.applications.length}</div><div class="landing-stat-label">Applications</div></div>
  </div>
  <div class="landing-jobs">
    <h2>Latest Opportunities</h2>
    <div class="card-grid">
      ${activeJobs.map(job => { const co = getCompany(job.companyId); return `
        <div class="job-card landing-job-card">
          <div class="job-card-header">
            <div><div class="job-title">${job.title}</div><div class="job-company">${co?.name || ''}</div></div>
            <div class="company-logo">${co?.profile?.logo || co?.name?.slice(0, 2) || ''}</div>
          </div>
          <div class="job-meta">
            <div class="job-meta-item">${icon('map', 12)} ${job.location}</div>
            <div class="job-meta-item">${icon('dollar', 12)} ${job.salary}</div>
          </div>
          <div class="job-tags"><span class="tag tag-type">${job.type}</span><span class="tag tag-cat">${job.category}</span></div>
        </div>`; }).join('')}
    </div>
    <div style="text-align:center;margin-top:24px">
      <button class="btn btn-primary" id="landingViewAll">View All Jobs →</button>
    </div>
  </div>
</div>`;
}

function bindLanding() {
  ['landingSignIn', 'landingGetStarted', 'landingFindJobs', 'landingPostJob', 'landingViewAll'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => { state.page = 'auth'; state.authTab = 'login'; render(); });
  });
  document.querySelectorAll('.landing-job-card').forEach(el => {
    el.addEventListener('click', () => { state.page = 'auth'; state.authTab = 'login'; render(); });
  });
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function renderAuth() {
  return `
<div class="auth-wrap">
  <div class="auth-card">
    <div class="auth-logo"><h1>Job<span>Portal</span></h1><p style="font-size:13px;color:var(--muted);margin-top:4px">Find your next opportunity</p></div>
    <div class="auth-tabs">
      <button class="auth-tab${state.authTab === 'login' ? ' active' : ''}" id="authTabLogin">Sign In</button>
      <button class="auth-tab${state.authTab === 'signup' ? ' active' : ''}" id="authTabSignup">Sign Up</button>
    </div>
    <div id="authError" class="alert alert-error hidden"></div>
    <div id="authLoginForm" class="${state.authTab === 'login' ? '' : 'hidden'}">
      <div class="form-group"><label class="form-label">Email</label><input class="form-input" id="loginEmail" type="email" placeholder="you@example.com" /></div>
      <div class="form-group"><label class="form-label">Password</label><input class="form-input" id="loginPassword" type="password" placeholder="••••••••" /></div>
      <button class="btn btn-primary" style="width:100%;justify-content:center" id="loginBtn">Sign In</button>
      <div style="margin-top:16px;font-size:12px;color:var(--muted);text-align:center">
        <strong>Demo accounts:</strong><br>
        Admin: admin@jobportal.com / admin123<br>
        Seeker: arjun@email.com / pass123<br>
        Company: hr@technova.com / pass123
      </div>
    </div>
    <div id="authSignupForm" class="${state.authTab === 'signup' ? '' : 'hidden'}">
      <p class="form-label" style="margin-bottom:8px">I am a...</p>
      <div class="role-select">
        <div class="role-option${state.authRole === 'jobseeker' ? ' selected' : ''}" id="roleJobseeker">${icon('user', 24)}<h4>Job Seeker</h4><p>Looking for work</p></div>
        <div class="role-option${state.authRole === 'company' ? ' selected' : ''}" id="roleCompany">${icon('building', 24)}<h4>Company</h4><p>Hiring talent</p></div>
      </div>
      <div class="form-group"><label class="form-label" id="signupNameLabel">${state.authRole === 'company' ? 'Company Name' : 'Full Name'}</label><input class="form-input" id="signupName" placeholder="${state.authRole === 'company' ? 'Acme Corp' : 'Your Name'}" /></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-input" id="signupEmail" type="email" placeholder="you@example.com" /></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Password</label><input class="form-input" id="signupPassword" type="password" placeholder="••••••••" /></div>
        <div class="form-group"><label class="form-label">Confirm</label><input class="form-input" id="signupConfirm" type="password" placeholder="••••••••" /></div>
      </div>
      <button class="btn btn-primary" style="width:100%;justify-content:center" id="signupBtn">Create Account</button>
    </div>
    <button id="backToLanding" style="display:block;margin:14px auto 0;background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer">← Back to Home</button>
  </div>
</div>`;
}

function bindAuth() {
  const showError = (msg) => { const el = document.getElementById('authError'); el.textContent = msg; el.classList.remove('hidden'); };
  document.getElementById('authTabLogin')?.addEventListener('click', () => { state.authTab = 'login'; render(); });
  document.getElementById('authTabSignup')?.addEventListener('click', () => { state.authTab = 'signup'; render(); });
  document.getElementById('roleJobseeker')?.addEventListener('click', () => { state.authRole = 'jobseeker'; render(); });
  document.getElementById('roleCompany')?.addEventListener('click', () => { state.authRole = 'company'; render(); });
  document.getElementById('loginBtn')?.addEventListener('click', async () => {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    if (!email || !password) return showError('Please fill all fields');
    showSpinner('Signing in…');
    const r = await login(email, password);
    hideSpinner();
    if (r.error) return showError(r.error);
    render();
  });
  document.getElementById('loginPassword')?.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('loginBtn').click(); });
  document.getElementById('signupBtn')?.addEventListener('click', async () => {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    if (!name || !email || !password) return showError('Please fill all fields');
    if (password !== confirm) return showError('Passwords do not match');
    if (password.length < 6) return showError('Password must be at least 6 characters');
    showSpinner('Creating account…');
    const r = await signup({ name, email, password, role: state.authRole });
    hideSpinner();
    if (r.error) return showError(r.error);
    render();
  });
  document.getElementById('backToLanding')?.addEventListener('click', () => { state.page = 'landing'; render(); });
}

// ─── SEEKER CONTENT ───────────────────────────────────────────────────────────
function renderSeekerContent() {
  if (state.nav === 'dashboard') return renderSeekerDashboard();
  if (state.nav === 'jobs') return state.viewJob ? renderJobDetail(state.viewJob) : renderJobSearch();
  if (state.nav === 'applications') return renderMyApplications();
  if (state.nav === 'profile') return renderSeekerProfile();
  return '';
}

function bindSeekerContent() {
  if (state.nav === 'dashboard') bindSeekerDashboard();
  else if (state.nav === 'jobs') { if (state.viewJob) bindJobDetail(); else bindJobSearch(); }
  else if (state.nav === 'applications') { /* no binds needed */ }
  else if (state.nav === 'profile') bindSeekerProfile();
}

function renderSeekerDashboard() {
  const u = state.currentUser;
  const myApps = state.applications.filter(a => a.seekerId === u.id);
  const activeJobs = state.jobs.filter(j => j.status === 'active');
  const profile = u.profile;
  return `
${!profile ? `<div class="alert" style="background:var(--amber-light);color:var(--amber-dark)">⚡ Complete your profile to start applying for jobs!</div>` : ''}
<div class="stat-grid">
  <div class="stat-card"><div class="stat-icon" style="background:var(--amber-light)">${icon('send', 18)}</div><div class="stat-num">${myApps.length}</div><div class="stat-label">Applications Sent</div></div>
  <div class="stat-card"><div class="stat-icon" style="background:var(--sage-light)">${icon('check', 18)}</div><div class="stat-num">${myApps.filter(a => a.status === 'shortlisted' || a.status === 'accepted').length}</div><div class="stat-label">Shortlisted</div></div>
  <div class="stat-card"><div class="stat-icon" style="background:var(--slate-light)">${icon('briefcase', 18)}</div><div class="stat-num">${activeJobs.length}</div><div class="stat-label">Jobs Available</div></div>
  <div class="stat-card"><div class="stat-icon" style="background:var(--rust-light)">${icon('clock', 18)}</div><div class="stat-num">${myApps.filter(a => a.status === 'reviewing').length}</div><div class="stat-label">Under Review</div></div>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
  <div class="card">
    <h3 class="section-title">Recent Applications</h3>
    ${myApps.length === 0 ? '<div class="empty"><h3>No applications yet</h3><p>Start applying for jobs!</p></div>' :
      [...myApps].slice(-4).reverse().map(app => {
        const job = state.jobs.find(j => j.id === app.jobId);
        const co = state.users.find(u => u.id === job?.companyId);
        const sc = statusColors[app.status] || statusColors.applied;
        return `<div style="padding:12px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
          <div><div style="font-weight:600;font-size:14px">${job?.title || ''}</div><div style="font-size:12px;color:var(--muted)">${co?.name || ''} · ${formatDate(app.appliedAt)}</div></div>
          <span class="pill" style="background:${sc.bg};color:${sc.text}">${app.status}</span>
        </div>`;}).join('')}
  </div>
  <div class="card">
    <h3 class="section-title">Recommended Jobs</h3>
    ${activeJobs.slice(0, 4).map(job => { const co = state.users.find(u => u.id === job.companyId); return `
      <div style="padding:12px 0;border-bottom:1px solid var(--border)">
        <div style="font-weight:600;font-size:14px">${job.title}</div>
        <div style="font-size:12px;color:var(--muted)">${co?.name || ''} · ${job.location}</div>
        <div style="display:flex;gap:6px;margin-top:6px"><span class="tag tag-type" style="font-size:11px">${job.type}</span><span style="font-size:11px;color:var(--muted)">${job.salary}</span></div>
      </div>`; }).join('')}
  </div>
</div>`;
}

function bindSeekerDashboard() { /* no interactive binds needed */ }

function renderJobSearch() {
  const search = state._jobSearch || '';
  const locFilter = state._locFilter || '';
  const typeFilter = state._typeFilter || '';
  const catFilter = state._catFilter || '';
  const applied = state.applications.filter(a => a.seekerId === state.currentUser.id).map(a => a.jobId);
  const filtered = state.jobs.filter(j => {
    if (j.status !== 'active') return false;
    const co = state.users.find(u => u.id === j.companyId);
    if (search && !j.title.toLowerCase().includes(search.toLowerCase()) && !co?.name?.toLowerCase().includes(search.toLowerCase())) return false;
    if (locFilter && !j.location.toLowerCase().includes(locFilter.toLowerCase())) return false;
    if (typeFilter && j.type !== typeFilter) return false;
    if (catFilter && j.category !== catFilter) return false;
    return true;
  });
  return `
<div>
  <div class="page-header"><div><h2>Browse Jobs</h2><p>Find your perfect opportunity</p></div></div>
  <div style="display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap">
    <div class="search-bar" style="flex:1;min-width:200px">${icon('search', 16)}<input id="jobSearchInput" placeholder="Search jobs or companies..." value="${search}" /></div>
    <input class="form-input" id="locFilterInput" placeholder="Location..." value="${locFilter}" style="width:140px" />
    <select class="form-select" id="typeFilterInput" style="width:140px">
      <option value="">All Types</option>
      ${['Full-time', 'Part-time', 'Contract', 'Internship'].map(t => `<option${typeFilter === t ? ' selected' : ''}>${t}</option>`).join('')}
    </select>
    <select class="form-select" id="catFilterInput" style="width:140px">
      <option value="">All Categories</option>
      ${['Engineering', 'Design', 'Marketing', 'Sales', 'Operations'].map(c => `<option${catFilter === c ? ' selected' : ''}>${c}</option>`).join('')}
    </select>
  </div>
  <div style="font-size:13px;color:var(--muted);margin-bottom:16px">${filtered.length} job${filtered.length !== 1 ? 's' : ''} found</div>
  ${filtered.length === 0 ? '<div class="empty"><h3>No jobs found</h3><p>Try adjusting your filters</p></div>' :
    `<div class="card-grid">${filtered.map(job => {
      const co = state.users.find(u => u.id === job.companyId);
      const hasApplied = applied.includes(job.id);
      return `<div class="job-card" data-job-id="${job.id}">
        <div class="job-card-header">
          <div style="flex:1"><div class="job-title">${job.title}</div><div class="job-company">${co?.name || ''}</div></div>
          <div class="company-logo">${co?.profile?.logo || co?.name?.slice(0, 2) || ''}</div>
        </div>
        <div class="job-meta">
          <div class="job-meta-item">${icon('map', 12)} ${job.location}</div>
          <div class="job-meta-item">${icon('dollar', 12)} ${job.salary}</div>
          <div class="job-meta-item">${icon('clock', 12)} Deadline: ${formatDate(job.deadline)}</div>
        </div>
        <div class="job-tags">
          <span class="tag tag-type">${job.type}</span>
          <span class="tag tag-cat">${job.category}</span>
          ${hasApplied ? '<span class="tag" style="background:var(--sage-light);color:var(--sage)">✓ Applied</span>' : ''}
        </div>
      </div>`;}).join('')}</div>`}
</div>`;
}

function bindJobSearch() {
  const reFilter = () => {
    state._jobSearch = document.getElementById('jobSearchInput')?.value || '';
    state._locFilter = document.getElementById('locFilterInput')?.value || '';
    state._typeFilter = document.getElementById('typeFilterInput')?.value || '';
    state._catFilter = document.getElementById('catFilterInput')?.value || '';
    document.getElementById('mainContent').innerHTML = renderJobSearch();
    bindJobSearch();
  };
  document.getElementById('jobSearchInput')?.addEventListener('input', reFilter);
  document.getElementById('locFilterInput')?.addEventListener('input', reFilter);
  document.getElementById('typeFilterInput')?.addEventListener('change', reFilter);
  document.getElementById('catFilterInput')?.addEventListener('change', reFilter);
  document.querySelectorAll('.job-card[data-job-id]').forEach(el => {
    el.addEventListener('click', () => {
      state.viewJob = state.jobs.find(j => j.id === el.dataset.jobId) || null;
      document.getElementById('mainContent').innerHTML = renderJobDetail(state.viewJob);
      bindJobDetail();
    });
  });
}

function renderJobDetail(job) {
  const co = state.users.find(u => u.id === job.companyId);
  const hasApplied = state.applications.some(a => a.jobId === job.id && a.seekerId === state.currentUser?.id);
  return `
<div>
  <div class="breadcrumb"><a id="jobDetailBack">← Jobs</a><span>/</span><span>${job.title}</span></div>
  <div class="card" style="margin-bottom:16px">
    <div class="job-detail-header">
      <div class="job-detail-logo">${co?.profile?.logo || co?.name?.slice(0, 2) || ''}</div>
      <div style="flex:1">
        <h2 style="font-size:26px;margin-bottom:4px">${job.title}</h2>
        <div style="color:var(--muted);margin-bottom:12px">${co?.name || ''}</div>
        <div class="job-meta" style="flex-wrap:wrap">
          <div class="job-meta-item">${icon('map', 14)} ${job.location}</div>
          <div class="job-meta-item">${icon('dollar', 14)} ${job.salary}</div>
          <div class="job-meta-item">${icon('clock', 14)} ${job.type}</div>
          <div class="job-meta-item">${icon('tag', 14)} ${job.category}</div>
        </div>
      </div>
      <div>
        ${hasApplied ? '<button class="btn btn-success" disabled>✓ Applied</button>' :
          `<button class="btn btn-primary" id="applyNowBtn">${icon('send', 14)} Apply Now</button>`}
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
      <div><h4 style="margin-bottom:10px;font-family:DM Sans;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--muted)">About The Role</h4><p style="font-size:14px;line-height:1.7;color:var(--slate)">${job.description}</p></div>
      <div><h4 style="margin-bottom:10px;font-family:DM Sans;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--muted)">Requirements</h4>
        <ul class="req-list">${(job.requirements || []).map(r => `<li>${r}</li>`).join('')}</ul>
      </div>
    </div>
  </div>
  <div class="card">
    <h3 style="margin-bottom:12px;font-size:16px">About ${co?.name || ''}</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div><p style="font-size:14px;color:var(--slate);line-height:1.7">${co?.profile?.description || 'No description available.'}</p></div>
      <div>
        <div style="font-size:13px;color:var(--muted);margin-bottom:6px"><strong>Industry:</strong> ${co?.profile?.industry || ''}</div>
        <div style="font-size:13px;color:var(--muted);margin-bottom:6px"><strong>Size:</strong> ${co?.profile?.size || ''} employees</div>
        <div style="font-size:13px;color:var(--muted);margin-bottom:6px"><strong>Location:</strong> ${co?.profile?.location || ''}</div>
        <div style="font-size:13px;color:var(--muted)"><strong>Application Deadline:</strong> ${formatDate(job.deadline)}</div>
      </div>
    </div>
  </div>
  <!-- Apply Modal -->
  <div class="modal-overlay hidden" id="applyModal">
    <div class="modal">
      <div class="modal-header"><h3>Apply for ${job.title}</h3><button class="btn btn-ghost" id="closeApplyModal">${icon('x')}</button></div>
      <div id="applySuccess" class="alert alert-success hidden">🎉 Application submitted successfully!</div>
      <div id="applyError" class="alert alert-error hidden"></div>
      <div class="form-group">
        <label class="form-label">Your Profile</label>
        <div style="background:var(--cream);padding:12px;border-radius:8px;font-size:13px">
          <strong>${state.currentUser?.name}</strong> — ${state.currentUser?.profile?.title || 'Profile not set up'}
          ${state.currentUser?.profile?.skills ? `<div style="margin-top:4px;color:var(--muted)">${state.currentUser.profile.skills.join(', ')}</div>` : ''}
        </div>
      </div>
      <div class="form-group"><label class="form-label">Cover Letter *</label><textarea class="form-textarea" id="coverLetterInput" style="min-height:140px" placeholder="Tell the employer why you're a great fit for this role..."></textarea></div>
      <div class="modal-actions">
        <button class="btn btn-secondary" id="cancelApplyBtn">Cancel</button>
        <button class="btn btn-primary" id="submitApplyBtn">${icon('send', 14)} Submit Application</button>
      </div>
    </div>
  </div>
</div>`;
}

function bindJobDetail() {
  document.getElementById('jobDetailBack')?.addEventListener('click', () => { state.viewJob = null; document.getElementById('mainContent').innerHTML = renderJobSearch(); bindJobSearch(); });
  document.getElementById('applyNowBtn')?.addEventListener('click', () => { document.getElementById('applyModal').classList.remove('hidden'); });
  document.getElementById('closeApplyModal')?.addEventListener('click', () => { document.getElementById('applyModal').classList.add('hidden'); });
  document.getElementById('cancelApplyBtn')?.addEventListener('click', () => { document.getElementById('applyModal').classList.add('hidden'); });
  document.getElementById('applyModal')?.addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden'); });
  document.getElementById('submitApplyBtn')?.addEventListener('click', async () => {
    const cl = document.getElementById('coverLetterInput').value;
    const errEl = document.getElementById('applyError');
    if (!state.currentUser?.profile) { errEl.textContent = 'Please complete your profile before applying.'; errEl.classList.remove('hidden'); return; }
    if (!cl.trim()) { errEl.textContent = 'Please write a cover letter.'; errEl.classList.remove('hidden'); return; }
    errEl.classList.add('hidden');
    showSpinner('Submitting application…');
    const r = await applyJob(state.viewJob.id, cl);
    hideSpinner();
    if (r?.error) { errEl.textContent = r.error; errEl.classList.remove('hidden'); return; }
    document.getElementById('applySuccess').classList.remove('hidden');
    setTimeout(() => { document.getElementById('applyModal').classList.add('hidden'); document.getElementById('mainContent').innerHTML = renderJobDetail(state.viewJob); bindJobDetail(); }, 1500);
  });
}

function renderMyApplications() {
  const myApps = state.applications.filter(a => a.seekerId === state.currentUser.id);
  return `
<div>
  <div class="page-header"><div><h2>My Applications</h2><p>Track your application status</p></div></div>
  ${myApps.length === 0 ? '<div class="empty"><h3>No applications yet</h3><p>Browse jobs and start applying!</p></div>' :
    `<div style="display:flex;flex-direction:column;gap:12px">
      ${[...myApps].reverse().map(app => {
        const job = state.jobs.find(j => j.id === app.jobId);
        const co = state.users.find(u => u.id === job?.companyId);
        const sc = statusColors[app.status] || statusColors.applied;
        return `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px">
            <div style="display:flex;gap:14px;align-items:flex-start;flex:1">
              <div class="company-logo">${co?.profile?.logo || co?.name?.slice(0, 2) || ''}</div>
              <div style="flex:1">
                <div style="font-weight:700;font-size:16px;font-family:Fraunces,serif">${job?.title || ''}</div>
                <div style="color:var(--muted);font-size:13px;margin-bottom:8px">${co?.name || ''} · ${job?.location || ''}</div>
                <div class="job-meta">
                  <div class="job-meta-item">${icon('clock', 12)} Applied: ${formatDate(app.appliedAt)}</div>
                  <div class="job-meta-item">${icon('dollar', 12)} ${job?.salary || ''}</div>
                </div>
                ${app.companyNote ? `<div style="margin-top:10px;padding:8px 12px;background:var(--cream);border-radius:6px;font-size:13px;color:var(--slate)"><strong>Company note:</strong> ${app.companyNote}</div>` : ''}
              </div>
            </div>
            <span class="pill" style="background:${sc.bg};color:${sc.text};white-space:nowrap;flex-shrink:0">${app.status}</span>
          </div>
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);font-size:13px;color:var(--muted)"><strong>Cover Letter:</strong> ${app.coverLetter}</div>
        </div>`;}).join('')}
    </div>`}
</div>`;
}

function renderSeekerProfile() {
  const u = state.currentUser;
  const profile = u.profile;
  const editing = state._profileEditing !== undefined ? state._profileEditing : !profile;
  const skills = Array.isArray(profile?.skills) ? profile.skills : [];
  return `
<div>
  <div class="page-header"><div><h2>My Profile</h2></div><button class="btn btn-secondary" id="toggleEditProfile">${icon('edit', 14)} ${editing ? 'Cancel' : 'Edit Profile'}</button></div>
  ${state._profileSuccess ? '<div class="alert alert-success">Profile updated successfully!</div>' : ''}
  ${!editing && profile ? `
    <div class="profile-header">
      <div class="profile-avatar-lg">${u.name?.slice(0, 2).toUpperCase()}</div>
      <div><div class="profile-name">${u.name}</div><div class="profile-title">${profile.title}</div><div style="color:rgba(255,255,255,0.5);font-size:13px;margin-top:4px">${u.email}</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
      <div class="card">
        <h3 class="section-title">About</h3>
        <p style="font-size:14px;color:var(--slate);line-height:1.7">${profile.bio || 'No bio provided.'}</p>
        <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px">
          <div style="font-size:13px;color:var(--muted)"><strong>Experience:</strong> ${profile.experience}</div>
          <div style="font-size:13px;color:var(--muted)"><strong>Location:</strong> ${profile.location}</div>
          <div style="font-size:13px;color:var(--muted)"><strong>Phone:</strong> ${profile.phone}</div>
        </div>
      </div>
      <div class="card">
        <h3 class="section-title">Skills</h3>
        <div style="display:flex;flex-wrap:wrap;gap:8px">${skills.length > 0 ? skills.map(s => `<span class="skill-tag">${s}</span>`).join('') : '<span style="color:var(--muted);font-size:13px">No skills added</span>'}</div>
        <div style="margin-top:20px">
          <h3 class="section-title">Resume</h3>
          ${profile.resumeDataUrl
            ? `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                ${icon('file', 16)}
                <span style="font-size:14px;color:var(--slate);flex:1">${profile.resumeFileName || 'resume.pdf'}</span>
                <a href="${profile.resumeDataUrl}" download="${profile.resumeFileName || 'resume.pdf'}" class="btn btn-secondary btn-sm">${icon('file', 13)} Download</a>
                <button class="btn btn-primary btn-sm" id="viewMyResume">${icon('eye', 13)} View</button>
              </div>`
            : `<div style="display:flex;align-items:center;gap:10px;color:var(--muted)">${icon('file', 16)}<span style="font-size:14px">No resume uploaded yet</span></div>`
          }
        </div>
      </div>
    </div>` :
  `<div class="card" style="max-width:600px">
    <h3 style="margin-bottom:20px;font-size:18px">${profile ? 'Edit Profile' : 'Set Up Your Profile'}</h3>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Professional Title</label><input class="form-input" id="pfTitle" placeholder="e.g. Full Stack Developer" value="${profile?.title || ''}" /></div>
      <div class="form-group"><label class="form-label">Experience</label><input class="form-input" id="pfExp" placeholder="e.g. 3 years" value="${profile?.experience || ''}" /></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Location</label><input class="form-input" id="pfLoc" placeholder="e.g. Bengaluru" value="${profile?.location || ''}" /></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-input" id="pfPhone" placeholder="e.g. 9876543210" value="${profile?.phone || ''}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Skills (comma-separated)</label><input class="form-input" id="pfSkills" placeholder="React, Node.js, Python..." value="${skills.join(', ')}" /></div>
    <div class="form-group"><label class="form-label">Bio</label><textarea class="form-textarea" id="pfBio" placeholder="Tell employers about yourself...">${profile?.bio || ''}</textarea></div>
    <div class="form-group">
      <label class="form-label">Resume (PDF)</label>
      <div class="resume-upload-area" id="resumeDropZone">
        <div class="resume-upload-inner">
          ${icon('file', 28)}
          <div id="resumeUploadLabel">${profile?.resumeFileName ? `<strong>${profile.resumeFileName}</strong><br><span style="font-size:12px;color:var(--muted)">Click to replace</span>` : `<strong>Click to upload</strong> or drag & drop<br><span style="font-size:12px;color:var(--muted)">PDF files only</span>`}</div>
        </div>
        <input type="file" id="pfResumeFile" accept=".pdf,application/pdf" style="display:none" />
      </div>
      ${profile?.resumeFileName ? `<div style="font-size:12px;color:var(--sage);margin-top:6px">✓ Current: ${profile.resumeFileName}</div>` : ''}
      <div id="resumeFileError" class="hidden" style="font-size:12px;color:var(--rust);margin-top:6px"></div>
    </div>
    <button class="btn btn-primary" id="saveProfileBtn">${icon('check', 14)} Save Profile</button>
  </div>`}
</div>`;
}

function bindSeekerProfile() {
  document.getElementById('toggleEditProfile')?.addEventListener('click', () => {
    state._profileEditing = !(state._profileEditing !== undefined ? state._profileEditing : !state.currentUser.profile);
    state._profileSuccess = false;
    document.getElementById('mainContent').innerHTML = renderSeekerProfile(); bindSeekerProfile();
  });

  // Resume upload area click & drag-drop
  const dropZone = document.getElementById('resumeDropZone');
  const fileInput = document.getElementById('pfResumeFile');
  if (dropZone && fileInput) {
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
    dropZone.addEventListener('drop', e => {
      e.preventDefault(); dropZone.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file) handleResumeFile(file);
    });
    fileInput.addEventListener('change', () => { if (fileInput.files[0]) handleResumeFile(fileInput.files[0]); });
  }

  function handleResumeFile(file) {
    const errEl = document.getElementById('resumeFileError');
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      errEl.textContent = 'Please upload a PDF file only.'; errEl.classList.remove('hidden'); return;
    }
    if (file.size > 5 * 1024 * 1024) {
      errEl.textContent = 'File too large. Max 5MB allowed.'; errEl.classList.remove('hidden'); return;
    }
    errEl.classList.add('hidden');
    // Stage the raw File object — will be uploaded to Firebase Storage on save
    state._pendingResumeFile = file;
    const label = document.getElementById('resumeUploadLabel');
    if (label) label.innerHTML = `<strong style="color:var(--sage)">✓ ${file.name}</strong><br><span style="font-size:12px;color:var(--muted)">Ready to save (${(file.size/1024).toFixed(0)} KB)</span>`;
  }

  document.getElementById('saveProfileBtn')?.addEventListener('click', async () => {
    showSpinner('Saving profile…');
    let resumeDataUrl  = state.currentUser.profile?.resumeDataUrl  || null;
    let resumeFileName = state.currentUser.profile?.resumeFileName || null;

    // If a new file was staged, upload it to Firebase Storage
    const fileInput = document.getElementById('pfResumeFile');
    if (state._pendingResumeFile) {
      try {
        const result = await uploadResume(state._pendingResumeFile, state.currentUser.id);
        resumeDataUrl  = result.downloadUrl;
        resumeFileName = result.fileName;
      } catch(e) {
        hideSpinner();
        const errEl = document.getElementById('resumeFileError');
        if (errEl) { errEl.textContent = 'Resume upload failed: ' + e.message; errEl.classList.remove('hidden'); }
        return;
      }
    }

    const profileData = {
      title:          document.getElementById('pfTitle').value,
      experience:     document.getElementById('pfExp').value,
      location:       document.getElementById('pfLoc').value,
      phone:          document.getElementById('pfPhone').value,
      skills:         document.getElementById('pfSkills').value.split(',').map(s => s.trim()).filter(Boolean),
      bio:            document.getElementById('pfBio').value,
      resumeDataUrl,
      resumeFileName,
    };
    await updateProfile(profileData);
    state._pendingResumeFile = null;
    state._profileEditing = false;
    state._profileSuccess = true;
    hideSpinner();
    document.getElementById('mainContent').innerHTML = renderSeekerProfile();
    bindSeekerProfile();
    setTimeout(() => { state._profileSuccess = false; }, 2000);
  });

  document.getElementById('viewMyResume')?.addEventListener('click', () => {
    const url  = state.currentUser.profile?.resumeDataUrl;
    const name = state.currentUser.profile?.resumeFileName || 'resume.pdf';
    if (url) openResumeModal(url, name, state.currentUser.name);
  });
}

// ─── COMPANY CONTENT ──────────────────────────────────────────────────────────
function renderCompanyContent() {
  if (state.nav === 'dashboard') return renderCompanyDashboard();
  if (state.nav === 'post') return renderPostJob(null);
  if (state.nav === 'jobs') return state.editingJob ? renderPostJob(state.editingJob) : renderManageJobs();
  if (state.nav === 'applicants') return renderViewApplicants();
  if (state.nav === 'profile') return renderCompanyProfile();
  return '';
}

function bindCompanyContent() {
  if (state.nav === 'dashboard') { /* no binds */ }
  else if (state.nav === 'post') bindPostJob(null);
  else if (state.nav === 'jobs') { if (state.editingJob) bindPostJob(state.editingJob); else bindManageJobs(); }
  else if (state.nav === 'applicants') bindViewApplicants();
  else if (state.nav === 'profile') bindCompanyProfile();
}

function renderCompanyDashboard() {
  const u = state.currentUser;
  const myJobs = state.jobs.filter(j => j.companyId === u.id);
  const myApps = state.applications.filter(a => myJobs.some(j => j.id === a.jobId));
  return `
<div>
  <div class="stat-grid">
    <div class="stat-card"><div class="stat-icon" style="background:var(--amber-light)">${icon('briefcase', 18)}</div><div class="stat-num">${myJobs.filter(j => j.status === 'active').length}</div><div class="stat-label">Active Jobs</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:var(--sage-light)">${icon('users', 18)}</div><div class="stat-num">${myApps.length}</div><div class="stat-label">Total Applications</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:var(--slate-light)">${icon('eye', 18)}</div><div class="stat-num">${myApps.filter(a => a.status === 'reviewing').length}</div><div class="stat-label">Under Review</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:var(--rust-light)">${icon('check', 18)}</div><div class="stat-num">${myApps.filter(a => a.status === 'shortlisted').length}</div><div class="stat-label">Shortlisted</div></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div class="card">
      <h3 class="section-title">My Job Postings</h3>
      ${myJobs.length === 0 ? '<div class="empty"><h3>No jobs posted yet</h3></div>' :
        [...myJobs].slice(-4).reverse().map(job => {
          const appCount = state.applications.filter(a => a.jobId === job.id).length;
          const sc = statusColors[job.status] || statusColors.active;
          return `<div style="padding:12px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
            <div><div style="font-weight:600;font-size:14px">${job.title}</div><div style="font-size:12px;color:var(--muted)">${appCount} application${appCount !== 1 ? 's' : ''} · ${formatDate(job.postedAt)}</div></div>
            <span class="pill" style="background:${sc.bg};color:${sc.text}">${job.status}</span>
          </div>`;}).join('')}
    </div>
    <div class="card">
      <h3 class="section-title">Recent Applications</h3>
      ${myApps.length === 0 ? '<div class="empty"><h3>No applications yet</h3></div>' :
        [...myApps].slice(-4).reverse().map(app => {
          const seeker = state.users.find(u => u.id === app.seekerId);
          const job = state.jobs.find(j => j.id === app.jobId);
          const sc = statusColors[app.status] || statusColors.applied;
          return `<div style="padding:12px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
            <div><div style="font-weight:600;font-size:14px">${seeker?.name || ''}</div><div style="font-size:12px;color:var(--muted)">For: ${job?.title || ''}</div></div>
            <span class="pill" style="background:${sc.bg};color:${sc.text}">${app.status}</span>
          </div>`;}).join('')}
    </div>
  </div>
</div>`;
}

function renderPostJob(editJob) {
  const f = editJob || { title: '', location: '', type: 'Full-time', salary: '', category: 'Engineering', description: '', requirements: '', deadline: '' };
  const types = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
  const cats = ['Engineering', 'Design', 'Marketing', 'Sales', 'Operations', 'Finance', 'HR', 'Other'];
  return `
<div>
  <div class="page-header"><div><h2>${editJob ? 'Edit Job' : 'Post a Job'}</h2></div></div>
  <div id="postJobSuccess" class="alert alert-success hidden">Job ${editJob ? 'updated' : 'posted'} successfully!</div>
  <div id="postJobError" class="alert alert-error hidden"></div>
  <div class="card" style="max-width:680px">
    <div class="form-row">
      <div class="form-group"><label class="form-label">Job Title *</label><input class="form-input" id="pjTitle" placeholder="e.g. Senior React Developer" value="${f.title || ''}" /></div>
      <div class="form-group"><label class="form-label">Location *</label><input class="form-input" id="pjLoc" placeholder="e.g. Bengaluru / Remote" value="${f.location || ''}" /></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Job Type</label><select class="form-select" id="pjType">${types.map(t => `<option${f.type === t ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Category</label><select class="form-select" id="pjCat">${cats.map(c => `<option${f.category === c ? ' selected' : ''}>${c}</option>`).join('')}</select></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Salary Range</label><input class="form-input" id="pjSalary" placeholder="e.g. 10-15 LPA" value="${f.salary || ''}" /></div>
      <div class="form-group"><label class="form-label">Application Deadline *</label><input class="form-input" id="pjDeadline" type="date" value="${f.deadline || ''}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Job Description *</label><textarea class="form-textarea" id="pjDesc" style="min-height:120px" placeholder="Describe the role...">${f.description || ''}</textarea></div>
    <div class="form-group"><label class="form-label">Requirements (one per line)</label><textarea class="form-textarea" id="pjReqs" placeholder="5+ years React experience&#10;TypeScript&#10;REST APIs">${Array.isArray(f.requirements) ? f.requirements.join('\n') : f.requirements || ''}</textarea></div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-primary" id="submitJobBtn">${icon('check', 14)} ${editJob ? 'Update Job' : 'Post Job'}</button>
      ${editJob ? `<button class="btn btn-secondary" id="cancelEditJobBtn">Cancel</button>` : ''}
    </div>
  </div>
</div>`;
}

function bindPostJob(editJob) {
  document.getElementById('cancelEditJobBtn')?.addEventListener('click', () => { state.editingJob = null; document.getElementById('mainContent').innerHTML = renderManageJobs(); bindManageJobs(); });
  document.getElementById('submitJobBtn')?.addEventListener('click', async () => {
    const title = document.getElementById('pjTitle').value;
    const location = document.getElementById('pjLoc').value;
    const desc = document.getElementById('pjDesc').value;
    const deadline = document.getElementById('pjDeadline').value;
    const errEl = document.getElementById('postJobError');
    if (!title || !location || !desc || !deadline) { errEl.textContent = 'Please fill all required fields.'; errEl.classList.remove('hidden'); return; }
    errEl.classList.add('hidden');
    const reqs = document.getElementById('pjReqs').value.split('\n').filter(Boolean);
    const jobData = { title, location, type: document.getElementById('pjType').value, salary: document.getElementById('pjSalary').value, category: document.getElementById('pjCat').value, description: desc, requirements: reqs, deadline };
    showSpinner(editJob ? 'Updating job…' : 'Posting job…');
    if (editJob) { await updateJob(editJob.id, jobData); } else { await postJob(jobData); }
    hideSpinner();
    document.getElementById('postJobSuccess').classList.remove('hidden');
    setTimeout(() => { if (editJob) { state.editingJob = null; state.nav = 'jobs'; } else { state.nav = 'jobs'; } render(); }, 1200);
  });
}

function renderManageJobs() {
  const myJobs = state.jobs.filter(j => j.companyId === state.currentUser.id);
  return `
<div>
  <div class="page-header"><div><h2>Manage Jobs</h2><p>View and edit your job postings</p></div><button class="btn btn-primary" id="postNewJobBtn">${icon('plus', 14)} Post New Job</button></div>
  ${myJobs.length === 0 ? '<div class="empty"><h3>No jobs posted yet</h3><p>Click "Post New Job" to get started</p></div>' :
  `<div class="table-wrap"><table>
    <thead><tr><th>Job Title</th><th>Location</th><th>Type</th><th>Applications</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${myJobs.map(job => {
      const appCount = state.applications.filter(a => a.jobId === job.id).length;
      const sc = statusColors[job.status] || statusColors.active;
      return `<tr>
        <td><div style="font-weight:600">${job.title}</div><div style="font-size:12px;color:var(--muted)">Posted: ${formatDate(job.postedAt)}</div></td>
        <td>${job.location}</td><td>${job.type}</td>
        <td><span class="pill" style="background:var(--slate-light);color:var(--slate)">${appCount}</span></td>
        <td><span class="pill" style="background:${sc.bg};color:${sc.text}">${job.status}</span></td>
        <td><div class="table-actions">
          <button class="btn btn-ghost btn-sm" title="Edit" data-edit-job="${job.id}">${icon('edit', 15)}</button>
          <button class="btn btn-ghost btn-sm" title="Toggle" data-toggle-job="${job.id}" data-job-status="${job.status}">${icon('eye', 15)}</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--rust)" title="Delete" data-del-job="${job.id}">${icon('trash', 15)}</button>
        </div></td>
      </tr>`;}).join('')}
    </tbody>
  </table></div>`}
</div>`;
}

function bindManageJobs() {
  document.getElementById('postNewJobBtn')?.addEventListener('click', () => { state.nav = 'post'; render(); });
  document.querySelectorAll('[data-edit-job]').forEach(btn => {
    btn.addEventListener('click', () => { state.editingJob = state.jobs.find(j => j.id === btn.dataset.editJob) || null; document.getElementById('mainContent').innerHTML = renderPostJob(state.editingJob); bindPostJob(state.editingJob); });
  });
  document.querySelectorAll('[data-toggle-job]').forEach(btn => {
    btn.addEventListener('click', async () => { await updateJob(btn.dataset.toggleJob, { status: btn.dataset.jobStatus === 'active' ? 'closed' : 'active' }); document.getElementById('mainContent').innerHTML = renderManageJobs(); bindManageJobs(); });
  });
  document.querySelectorAll('[data-del-job]').forEach(btn => {
    btn.addEventListener('click', async () => { if (confirm('Delete this job?')) { showSpinner('Deleting…'); await deleteJob(btn.dataset.delJob); hideSpinner(); document.getElementById('mainContent').innerHTML = renderManageJobs(); bindManageJobs(); } });
  });
}

function renderViewApplicants() {
  const myJobs = state.jobs.filter(j => j.companyId === state.currentUser.id);
  const selJob = state._selApplicantJob || 'all';
  const filteredApps = state.applications.filter(a => {
    const job = state.jobs.find(j => j.id === a.jobId);
    if (!job || job.companyId !== state.currentUser.id) return false;
    if (selJob !== 'all' && a.jobId !== selJob) return false;
    return true;
  });
  return `
<div>
  <div class="page-header"><div><h2>Applicants</h2><p>Review and manage applications</p></div></div>
  <div style="display:flex;gap:10px;margin-bottom:20px">
    <select class="form-select" id="jobFilterApplicants" style="width:260px">
      <option value="all">All Jobs</option>
      ${myJobs.map(j => `<option value="${j.id}"${selJob === j.id ? ' selected' : ''}>${j.title}</option>`).join('')}
    </select>
    <div style="font-size:13px;color:var(--muted);align-self:center">${filteredApps.length} application${filteredApps.length !== 1 ? 's' : ''}</div>
  </div>
  ${filteredApps.length === 0 ? '<div class="empty"><h3>No applications yet</h3></div>' :
  `<div style="display:flex;flex-direction:column;gap:12px">
    ${filteredApps.map(app => {
      const seeker = state.users.find(u => u.id === app.seekerId);
      const job = state.jobs.find(j => j.id === app.jobId);
      const sc = statusColors[app.status] || statusColors.applied;
      const showNote = state.noteApp === app.id;
      return `<div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px">
          <div style="display:flex;gap:14px;flex:1">
            <div class="sidebar-avatar" style="width:44px;height:44px;font-size:15px;flex-shrink:0">${seeker?.name?.slice(0, 2).toUpperCase()}</div>
            <div style="flex:1">
              <div style="font-weight:700;font-size:16px;font-family:Fraunces,serif">${seeker?.name || ''}</div>
              <div style="color:var(--muted);font-size:13px;margin-bottom:6px">${seeker?.profile?.title || 'No title'} · Applied for: <strong>${job?.title || ''}</strong></div>
              <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--muted)">
                ${seeker?.profile?.experience ? `<span>Experience: ${seeker.profile.experience}</span>` : ''}
                ${seeker?.profile?.location ? `<span>Location: ${seeker.profile.location}</span>` : ''}
                ${seeker?.profile?.skills?.length > 0 ? `<span>Skills: ${seeker.profile.skills.slice(0, 3).join(', ')}</span>` : ''}
              </div>
              <div style="margin-top:10px;font-size:13px;color:var(--slate);padding:8px 12px;background:var(--cream);border-radius:6px"><strong>Cover Letter:</strong> ${app.coverLetter}</div>
              ${seeker?.profile?.resumeDataUrl ? `
              <div style="margin-top:10px;display:flex;align-items:center;gap:8px">
                ${icon('file', 14)}
                <span style="font-size:13px;color:var(--muted)">${seeker.profile.resumeFileName || 'resume.pdf'}</span>
                <button class="btn btn-primary btn-sm" data-view-resume="${app.seekerId}">${icon('eye', 13)} View Resume</button>
                <a href="${seeker.profile.resumeDataUrl}" download="${seeker.profile.resumeFileName || 'resume.pdf'}" class="btn btn-secondary btn-sm">${icon('file', 13)} Download</a>
              </div>` : `<div style="margin-top:8px;font-size:12px;color:var(--muted)">${icon('file', 12)} No resume uploaded</div>`}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;flex-shrink:0">
            <span class="pill" style="background:${sc.bg};color:${sc.text}">${app.status}</span>
            <div style="display:flex;gap:6px">
              <button class="btn btn-success btn-sm" data-shortlist="${app.id}">Shortlist</button>
              <button class="btn btn-danger btn-sm" data-reject="${app.id}">Reject</button>
              <button class="btn btn-secondary btn-sm" data-note-toggle="${app.id}">Note</button>
            </div>
          </div>
        </div>
        ${showNote ? `<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border)">
          <textarea class="form-textarea" id="noteInput_${app.id}" style="min-height:60px" placeholder="Add a note...">${app.companyNote || ''}</textarea>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="btn btn-primary btn-sm" data-save-note="${app.id}" data-app-status="${app.status}">Save Note</button>
            <button class="btn btn-secondary btn-sm" data-cancel-note>Cancel</button>
          </div>
        </div>` : ''}
      </div>`;}).join('')}
  </div>`}
</div>`;
}

function bindViewApplicants() {
  document.getElementById('jobFilterApplicants')?.addEventListener('change', e => { state._selApplicantJob = e.target.value; document.getElementById('mainContent').innerHTML = renderViewApplicants(); bindViewApplicants(); });
  document.querySelectorAll('[data-shortlist]').forEach(btn => {
    btn.addEventListener('click', async () => { showSpinner('Updating…'); await updateApplication(btn.dataset.shortlist, 'shortlisted'); hideSpinner(); document.getElementById('mainContent').innerHTML = renderViewApplicants(); bindViewApplicants(); });
  });
  document.querySelectorAll('[data-reject]').forEach(btn => {
    btn.addEventListener('click', async () => { showSpinner('Updating…'); await updateApplication(btn.dataset.reject, 'rejected'); hideSpinner(); document.getElementById('mainContent').innerHTML = renderViewApplicants(); bindViewApplicants(); });
  });
  document.querySelectorAll('[data-note-toggle]').forEach(btn => {
    btn.addEventListener('click', () => { state.noteApp = state.noteApp === btn.dataset.noteToggle ? null : btn.dataset.noteToggle; document.getElementById('mainContent').innerHTML = renderViewApplicants(); bindViewApplicants(); });
  });
  document.querySelectorAll('[data-save-note]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const note = document.getElementById(`noteInput_${btn.dataset.saveNote}`)?.value || '';
      showSpinner('Saving note…');
      await updateApplication(btn.dataset.saveNote, btn.dataset.appStatus, note);
      hideSpinner();
      state.noteApp = null; document.getElementById('mainContent').innerHTML = renderViewApplicants(); bindViewApplicants();
    });
  });
  document.querySelectorAll('[data-view-resume]').forEach(btn => {
    btn.addEventListener('click', () => {
      const seeker = state.users.find(u => u.id === btn.dataset.viewResume);
      if (seeker?.profile?.resumeDataUrl) {
        openResumeModal(seeker.profile.resumeDataUrl, seeker.profile.resumeFileName || 'resume.pdf', seeker.name);
      }
    });
  });
  document.querySelectorAll('[data-cancel-note]').forEach(btn => {
    btn.addEventListener('click', () => { state.noteApp = null; document.getElementById('mainContent').innerHTML = renderViewApplicants(); bindViewApplicants(); });
  });
}

function renderCompanyProfile() {
  const u = state.currentUser;
  const profile = u.profile;
  const editing = state._coProfileEditing !== undefined ? state._coProfileEditing : !profile;
  const sizes = ['1-10', '11-50', '51-200', '200-500', '500+'];
  return `
<div>
  <div class="page-header"><div><h2>Company Profile</h2></div><button class="btn btn-secondary" id="toggleCoProfile">${icon('edit', 14)} ${editing ? 'Cancel' : 'Edit'}</button></div>
  ${state._coProfileSuccess ? '<div class="alert alert-success">Profile updated!</div>' : ''}
  ${!editing && profile ? `
    <div class="profile-header">
      <div style="width:64px;height:64px;border-radius:12px;background:var(--amber);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:22px">${profile.logo}</div>
      <div><div class="profile-name">${u.name}</div><div class="profile-title">${profile.industry}</div><div style="color:rgba(255,255,255,0.5);font-size:13px;margin-top:4px">${u.email}</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
      <div class="card"><h3 class="section-title">About</h3><p style="font-size:14px;color:var(--slate);line-height:1.7">${profile.description}</p></div>
      <div class="card"><h3 class="section-title">Details</h3>
        <div style="display:flex;flex-direction:column;gap:8px">
          <div style="font-size:13px"><strong>Industry:</strong> ${profile.industry}</div>
          <div style="font-size:13px"><strong>Company Size:</strong> ${profile.size}</div>
          <div style="font-size:13px"><strong>Location:</strong> ${profile.location}</div>
          <div style="font-size:13px"><strong>Website:</strong> ${profile.website}</div>
        </div>
      </div>
    </div>` :
  `<div class="card" style="max-width:600px">
    <div class="form-row">
      <div class="form-group"><label class="form-label">Industry</label><input class="form-input" id="coPfIndustry" placeholder="e.g. Information Technology" value="${profile?.industry || ''}" /></div>
      <div class="form-group"><label class="form-label">Company Size</label><select class="form-select" id="coPfSize"><option value="">Select size</option>${sizes.map(s => `<option${profile?.size === s ? ' selected' : ''}>${s}</option>`).join('')}</select></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Location</label><input class="form-input" id="coPfLoc" placeholder="e.g. Bengaluru" value="${profile?.location || ''}" /></div>
      <div class="form-group"><label class="form-label">Website</label><input class="form-input" id="coPfWeb" placeholder="example.com" value="${profile?.website || ''}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Logo (2 letters)</label><input class="form-input" id="coPfLogo" maxlength="2" style="width:80px" value="${profile?.logo || u.name?.slice(0, 2).toUpperCase() || ''}" /></div>
    <div class="form-group"><label class="form-label">Company Description</label><textarea class="form-textarea" id="coPfDesc" placeholder="Tell job seekers about your company...">${profile?.description || ''}</textarea></div>
    <button class="btn btn-primary" id="saveCoProfile">${icon('check', 14)} Save Profile</button>
  </div>`}
</div>`;
}

function bindCompanyProfile() {
  document.getElementById('toggleCoProfile')?.addEventListener('click', () => {
    state._coProfileEditing = !(state._coProfileEditing !== undefined ? state._coProfileEditing : !state.currentUser.profile);
    state._coProfileSuccess = false;
    document.getElementById('mainContent').innerHTML = renderCompanyProfile(); bindCompanyProfile();
  });
  document.getElementById('saveCoProfile')?.addEventListener('click', async () => {
    const profileData = {
      industry: document.getElementById('coPfIndustry').value,
      size: document.getElementById('coPfSize').value,
      location: document.getElementById('coPfLoc').value,
      website: document.getElementById('coPfWeb').value,
      logo: document.getElementById('coPfLogo').value.toUpperCase(),
      description: document.getElementById('coPfDesc').value,
    };
    showSpinner('Saving…');
    await updateProfile(profileData);
    hideSpinner();
    state._coProfileEditing = false; state._coProfileSuccess = true;
    document.getElementById('mainContent').innerHTML = renderCompanyProfile(); bindCompanyProfile();
    setTimeout(() => { state._coProfileSuccess = false; }, 2000);
  });
}

// ─── ADMIN CONTENT ────────────────────────────────────────────────────────────
function renderAdminContent() {
  if (state.nav === 'dashboard') return renderAdminDashboard();
  if (state.nav === 'users') return renderAdminUsers();
  if (state.nav === 'jobs') return renderAdminJobs();
  if (state.nav === 'applications') return renderAdminApplications();
  return '';
}

function bindAdminContent() {
  if (state.nav === 'dashboard') { /* no binds */ }
  else if (state.nav === 'users') bindAdminUsers();
  else if (state.nav === 'jobs') bindAdminJobs();
  else if (state.nav === 'applications') { /* no binds */ }
}

function renderAdminDashboard() {
  const { users, jobs, applications, notifications } = state;
  const statuses = ['applied', 'reviewing', 'shortlisted', 'accepted', 'rejected'];
  return `
<div>
  <div class="stat-grid">
    <div class="stat-card"><div class="stat-icon" style="background:var(--amber-light)">${icon('users', 18)}</div><div class="stat-num">${users.filter(u => u.role === 'jobseeker').length}</div><div class="stat-label">Job Seekers</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:var(--sage-light)">${icon('building', 18)}</div><div class="stat-num">${users.filter(u => u.role === 'company').length}</div><div class="stat-label">Companies</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:var(--slate-light)">${icon('briefcase', 18)}</div><div class="stat-num">${jobs.filter(j => j.status === 'active').length}</div><div class="stat-label">Active Jobs</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:var(--rust-light)">${icon('send', 18)}</div><div class="stat-num">${applications.length}</div><div class="stat-label">Applications</div></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div class="card">
      <h3 class="section-title">Application Status Breakdown</h3>
      ${statuses.map(s => { const count = applications.filter(a => a.status === s).length; const sc = statusColors[s] || statusColors.applied;
        return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)"><span class="pill" style="background:${sc.bg};color:${sc.text}">${s}</span><strong>${count}</strong></div>`;}).join('')}
    </div>
    <div class="card">
      <h3 class="section-title">Platform Activity</h3>
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;justify-content:space-between;font-size:14px"><span>Total Users</span><strong>${users.length}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:14px"><span>Total Jobs</span><strong>${jobs.length}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:14px"><span>Closed Jobs</span><strong>${jobs.filter(j => j.status === 'closed').length}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:14px"><span>Notifications Sent</span><strong>${notifications.length}</strong></div>
      </div>
    </div>
  </div>
</div>`;
}

function renderAdminUsers() {
  const filter = state._adminUserFilter || 'all';
  const search = state._adminUserSearch || '';
  const filtered = state.users.filter(u => {
    if (u.id === state.currentUser.id) return false;
    if (filter !== 'all' && u.role !== filter) return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  return `
<div>
  <div class="page-header"><div><h2>User Management</h2><p>Manage all registered users</p></div></div>
  <div style="display:flex;gap:10px;margin-bottom:16px">
    <div class="search-bar" style="flex:1">${icon('search', 16)}<input id="adminUserSearch" placeholder="Search users..." value="${search}" /></div>
    <div style="display:flex;gap:6px">
      ${['all', 'jobseeker', 'company'].map(r => `<button class="btn btn-sm ${filter === r ? 'btn-primary' : 'btn-secondary'}" data-ufilter="${r}">${r}</button>`).join('')}
    </div>
  </div>
  <div class="table-wrap"><table>
    <thead><tr><th>User</th><th>Role</th><th>Email</th><th>Joined</th><th>Profile</th><th>Actions</th></tr></thead>
    <tbody>${filtered.map(user => {
      const roleBg = user.role === 'jobseeker' ? 'var(--slate-light)' : user.role === 'company' ? 'var(--amber-light)' : 'var(--rust-light)';
      const roleColor = user.role === 'jobseeker' ? 'var(--slate)' : user.role === 'company' ? 'var(--amber-dark)' : 'var(--rust)';
      return `<tr>
        <td><div style="font-weight:600">${user.name}</div></td>
        <td><span class="pill" style="background:${roleBg};color:${roleColor}">${user.role}</span></td>
        <td style="font-size:13px;color:var(--muted)">${user.email}</td>
        <td style="font-size:13px;color:var(--muted)">${formatDate(user.createdAt)}</td>
        <td><span style="font-size:12px;color:${user.profile ? 'var(--sage)' : 'var(--muted)'}">${user.profile ? '✓ Set up' : 'Incomplete'}</span></td>
        <td><button class="btn btn-ghost btn-sm" style="color:var(--rust)" data-del-user="${user.id}">${icon('trash', 15)}</button></td>
      </tr>`;}).join('')}
    </tbody>
  </table></div>
</div>`;
}

function bindAdminUsers() {
  document.getElementById('adminUserSearch')?.addEventListener('input', e => { state._adminUserSearch = e.target.value; document.getElementById('mainContent').innerHTML = renderAdminUsers(); bindAdminUsers(); });
  document.querySelectorAll('[data-ufilter]').forEach(btn => {
    btn.addEventListener('click', () => { state._adminUserFilter = btn.dataset.ufilter; document.getElementById('mainContent').innerHTML = renderAdminUsers(); bindAdminUsers(); });
  });
  document.querySelectorAll('[data-del-user]').forEach(btn => {
    btn.addEventListener('click', async () => { const u = state.users.find(u => u.id === btn.dataset.delUser); if (confirm(`Delete ${u?.name}?`)) { showSpinner('Deleting…'); await deleteUser(btn.dataset.delUser); hideSpinner(); document.getElementById('mainContent').innerHTML = renderAdminUsers(); bindAdminUsers(); } });
  });
}

function renderAdminJobs() {
  const filter = state._adminJobFilter || 'all';
  const search = state._adminJobSearch || '';
  const filtered = state.jobs.filter(j => {
    if (filter !== 'all' && j.status !== filter) return false;
    if (search && !j.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  return `
<div>
  <div class="page-header"><div><h2>Job Management</h2><p>Manage all job postings</p></div></div>
  <div style="display:flex;gap:10px;margin-bottom:16px">
    <div class="search-bar" style="flex:1">${icon('search', 16)}<input id="adminJobSearch" placeholder="Search jobs..." value="${search}" /></div>
    <div style="display:flex;gap:6px">
      ${['all', 'active', 'closed'].map(s => `<button class="btn btn-sm ${filter === s ? 'btn-primary' : 'btn-secondary'}" data-jfilter="${s}">${s}</button>`).join('')}
    </div>
  </div>
  <div class="table-wrap"><table>
    <thead><tr><th>Job</th><th>Company</th><th>Type</th><th>Applications</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${filtered.map(job => {
      const co = state.users.find(u => u.id === job.companyId);
      const appCount = state.applications.filter(a => a.jobId === job.id).length;
      const sc = statusColors[job.status] || statusColors.active;
      return `<tr>
        <td><div style="font-weight:600">${job.title}</div><div style="font-size:12px;color:var(--muted)">${formatDate(job.postedAt)}</div></td>
        <td>${co?.name || ''}</td><td>${job.type}</td>
        <td><span class="pill" style="background:var(--slate-light);color:var(--slate)">${appCount}</span></td>
        <td><span class="pill" style="background:${sc.bg};color:${sc.text}">${job.status}</span></td>
        <td><div class="table-actions">
          <button class="btn btn-ghost btn-sm" data-admin-toggle="${job.id}" data-admin-job-status="${job.status}">${icon('eye', 15)}</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--rust)" data-admin-del-job="${job.id}">${icon('trash', 15)}</button>
        </div></td>
      </tr>`;}).join('')}
    </tbody>
  </table></div>
</div>`;
}

function bindAdminJobs() {
  document.getElementById('adminJobSearch')?.addEventListener('input', e => { state._adminJobSearch = e.target.value; document.getElementById('mainContent').innerHTML = renderAdminJobs(); bindAdminJobs(); });
  document.querySelectorAll('[data-jfilter]').forEach(btn => {
    btn.addEventListener('click', () => { state._adminJobFilter = btn.dataset.jfilter; document.getElementById('mainContent').innerHTML = renderAdminJobs(); bindAdminJobs(); });
  });
  document.querySelectorAll('[data-admin-toggle]').forEach(btn => {
    btn.addEventListener('click', async () => { await updateJob(btn.dataset.adminToggle, { status: btn.dataset.adminJobStatus === 'active' ? 'closed' : 'active' }); document.getElementById('mainContent').innerHTML = renderAdminJobs(); bindAdminJobs(); });
  });
  document.querySelectorAll('[data-admin-del-job]').forEach(btn => {
    btn.addEventListener('click', async () => { if (confirm('Delete job?')) { showSpinner('Deleting…'); await deleteJob(btn.dataset.adminDelJob); hideSpinner(); document.getElementById('mainContent').innerHTML = renderAdminJobs(); bindAdminJobs(); } });
  });
}

function renderAdminApplications() {
  return `
<div>
  <div class="page-header"><div><h2>All Applications</h2><p>Monitor all job applications on the platform</p></div></div>
  <div class="table-wrap"><table>
    <thead><tr><th>Applicant</th><th>Job</th><th>Company</th><th>Applied</th><th>Status</th></tr></thead>
    <tbody>${[...state.applications].reverse().map(app => {
      const seeker = state.users.find(u => u.id === app.seekerId);
      const job = state.jobs.find(j => j.id === app.jobId);
      const co = state.users.find(u => u.id === job?.companyId);
      const sc = statusColors[app.status] || statusColors.applied;
      return `<tr>
        <td><div style="font-weight:600">${seeker?.name || ''}</div><div style="font-size:12px;color:var(--muted)">${seeker?.email || ''}</div></td>
        <td>${job?.title || ''}</td><td>${co?.name || ''}</td>
        <td style="font-size:13px;color:var(--muted)">${formatDate(app.appliedAt)}</td>
        <td><span class="pill" style="background:${sc.bg};color:${sc.text}">${app.status}</span></td>
      </tr>`;}).join('')}
    </tbody>
  </table></div>
</div>`;
}

// ─── RESUME VIEWER MODAL ──────────────────────────────────────────────────────
function openResumeModal(dataUrl, fileName, applicantName) {
  // Remove existing modal if any
  const existing = document.getElementById('resumeViewerModal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'resumeViewerModal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal" style="max-width:800px;width:95vw;height:90vh;max-height:90vh;display:flex;flex-direction:column;padding:0;overflow:hidden">
      <div class="modal-header" style="padding:16px 20px;border-bottom:1px solid var(--border);flex-shrink:0">
        <div>
          <h3 style="font-size:17px;margin-bottom:2px">${icon('file', 16)} Resume — ${applicantName}</h3>
          <div style="font-size:12px;color:var(--muted)">${fileName}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <a href="${dataUrl}" download="${fileName}" class="btn btn-secondary btn-sm">${icon('file', 13)} Download</a>
          <button class="btn btn-ghost" id="closeResumeModal" style="font-size:18px;padding:4px 8px">${icon('x', 18)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;background:#525659">
        <iframe src="${dataUrl}" style="width:100%;height:100%;border:none" title="Resume of ${applicantName}"></iframe>
      </div>
    </div>`;
  document.body.appendChild(modal);

  document.getElementById('closeResumeModal').addEventListener('click', () => modal.remove());
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

// ─── INIT — Firebase Auth gate ────────────────────────────────────────────────
// Wait for Firebase Auth to restore the session, then load data and render.
auth().onAuthStateChanged(async (firebaseUser) => {
  if (firebaseUser) {
    // User was previously signed in — restore their session
    try {
      await loadAllData();
      const userDoc = state.users.find(u => u.id === firebaseUser.uid);
      if (userDoc) {
        state.currentUser = userDoc;
        state.page = 'dashboard';
      } else {
        // Doc missing — sign out cleanly
        await auth().signOut();
        state.page = 'landing';
      }
    } catch(e) {
      console.error('Session restore failed:', e);
      state.page = 'landing';
    }
  } else {
    // No session — load public data (jobs/companies for landing page) then show landing
    try { await loadAllData(); } catch(e) { /* non-fatal */ }
    state.page = 'landing';
  }
  render();
});
