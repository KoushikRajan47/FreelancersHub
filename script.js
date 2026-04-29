/* ============================================================
   FREELANCERHUB AI — COMPLETE APPLICATION LOGIC
   ============================================================ */

'use strict';

// ============================================================
// CONSTANTS & INITIAL DATA
// ============================================================

const DEMO_USERS = [
  { id: 'u1', email: 'freelancer@demo.com', password: 'demo123', role: 'freelancer', firstName: 'Alex', lastName: 'Johnson', skill: 'Full Stack Developer', bio: 'Expert developer with 8 years of experience.', hourlyRate: 85, location: 'New York, USA', rating: 4.9, reviews: 47, earnings: 24800, balance: 6200, withdrawn: 18600, completedJobs: 38, streak: 12, portfolio: [], skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'], createdAt: '2024-01-15' },
  { id: 'u2', email: 'client@demo.com', password: 'demo123', role: 'client', firstName: 'Sarah', lastName: 'Mitchell', company: 'TechVenture Inc.', location: 'San Francisco, USA', totalSpend: 15400, completedProjects: 8, createdAt: '2024-02-10' },
  { id: 'u3', email: 'admin@demo.com', password: 'admin123', role: 'admin', firstName: 'Admin', lastName: 'User', createdAt: '2024-01-01' }
];

const MOCK_FREELANCERS = [
  { id: 'f1', name: 'James Sullivan', title: 'Full Stack Developer', rate: 95, rating: 5.0, reviews: 63, skills: ['React', 'Node.js', 'TypeScript'], avatar: 'JS', bg: 'linear-gradient(135deg,#2563eb,#3b82f6)', aiScore: 97 },
  { id: 'f2', name: 'Priya Sharma', title: 'UI/UX Designer', rate: 75, rating: 4.9, reviews: 41, skills: ['Figma', 'Adobe XD', 'Sketch'], avatar: 'PS', bg: 'linear-gradient(135deg,#7c3aed,#a78bfa)', aiScore: 94 },
  { id: 'f3', name: 'Marcus Chen', title: 'Data Scientist', rate: 110, rating: 4.8, reviews: 29, skills: ['Python', 'ML', 'TensorFlow'], avatar: 'MC', bg: 'linear-gradient(135deg,#059669,#34d399)', aiScore: 91 },
  { id: 'f4', name: 'Emma Wilson', title: 'Content Strategist', rate: 55, rating: 4.9, reviews: 87, skills: ['SEO', 'Copywriting', 'Marketing'], avatar: 'EW', bg: 'linear-gradient(135deg,#d97706,#fbbf24)', aiScore: 88 },
  { id: 'f5', name: 'David Kim', title: 'Mobile Developer', rate: 90, rating: 4.7, reviews: 34, skills: ['React Native', 'Flutter', 'Swift'], avatar: 'DK', bg: 'linear-gradient(135deg,#0891b2,#22d3ee)', aiScore: 86 },
  { id: 'f6', name: 'Sofia Martinez', title: 'DevOps Engineer', rate: 100, rating: 4.8, reviews: 22, skills: ['AWS', 'Docker', 'Kubernetes'], avatar: 'SM', bg: 'linear-gradient(135deg,#dc2626,#f87171)', aiScore: 93 }
];

const MOCK_JOBS_INITIAL = [
  { id: 'j1', title: 'Senior React Developer for E-commerce Platform', category: 'Development', budgetMin: 3000, budgetMax: 5000, budgetType: 'Fixed Price', skills: ['React', 'Redux', 'Node.js'], deadline: '2026-05-30', desc: 'We need an experienced React developer to build a scalable e-commerce platform with cart, checkout, and admin panel. Must have strong TypeScript skills and experience with REST APIs.', postedBy: 'u2', proposals: 14, postedAt: '2026-04-20', status: 'open' },
  { id: 'j2', title: 'UX Designer for Mobile Banking App', category: 'Design & Creative', budgetMin: 1500, budgetMax: 3000, budgetType: 'Fixed Price', skills: ['Figma', 'Prototyping', 'User Research'], deadline: '2026-05-15', desc: 'Looking for a talented UX designer to redesign our banking app. Focus on simplicity, accessibility, and delightful micro-interactions.', postedBy: 'u2', proposals: 8, postedAt: '2026-04-22', status: 'open' },
  { id: 'j3', title: 'Python Data Engineer for ML Pipeline', category: 'Data Science & AI', budgetMin: 4000, budgetMax: 8000, budgetType: 'Fixed Price', skills: ['Python', 'Apache Spark', 'AWS'], deadline: '2026-06-01', desc: 'Build a scalable ML pipeline for processing 10M+ records daily. Experience with distributed computing and cloud infrastructure required.', postedBy: 'u2', proposals: 6, postedAt: '2026-04-21', status: 'open' },
  { id: 'j4', title: 'Content Writer for Tech Blog (50 articles)', category: 'Writing & Content', budgetMin: 500, budgetMax: 1200, budgetType: 'Fixed Price', skills: ['SEO Writing', 'Tech Content', 'WordPress'], deadline: '2026-05-20', desc: 'Need an experienced tech writer to produce 50 high-quality blog articles on cloud computing, AI, and software development topics.', postedBy: 'u2', proposals: 21, postedAt: '2026-04-23', status: 'open' },
  { id: 'j5', title: 'DevOps Engineer for Kubernetes Migration', category: 'Cloud & DevOps', budgetMin: 6000, budgetMax: 10000, budgetType: 'Fixed Price', skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS'], deadline: '2026-06-15', desc: 'Migrate our monolithic infrastructure to Kubernetes. Must have 3+ years of experience with container orchestration and cloud platforms.', postedBy: 'u2', proposals: 5, postedAt: '2026-04-19', status: 'open' },
  { id: 'j6', title: 'React Native Developer for Fitness App', category: 'Mobile Apps', budgetMin: 2500, budgetMax: 4500, budgetType: 'Fixed Price', skills: ['React Native', 'Firebase', 'Redux'], deadline: '2026-05-25', desc: 'Build a cross-platform fitness tracking app with workout plans, nutrition tracker, and social features. Must deliver for both iOS and Android.', postedBy: 'u2', proposals: 11, postedAt: '2026-04-24', status: 'open' }
];

const MOCK_TRANSACTIONS = [
  { id: 't1', desc: 'E-commerce Platform Project', amount: 4200, type: 'credit', date: '2026-04-10', status: 'completed' },
  { id: 't2', desc: 'Dashboard Design', amount: 1800, type: 'credit', date: '2026-03-25', status: 'completed' },
  { id: 't3', desc: 'API Integration', amount: 950, type: 'credit', date: '2026-03-12', status: 'completed' },
  { id: 't4', desc: 'Withdrawal - PayPal', amount: 3000, type: 'debit', date: '2026-04-01', status: 'completed' },
  { id: 't5', desc: 'Mobile App Development', amount: 3200, type: 'credit', date: '2026-02-28', status: 'completed' }
];

const MOCK_REVIEWS_FL = [
  { author: 'Sarah M.', avatar: 'SM', rating: 5, text: 'Alex delivered outstanding work on our React platform. Communication was excellent throughout.', date: '2026-04-08' },
  { author: 'Tom Richards', avatar: 'TR', rating: 5, text: 'Incredible attention to detail and deep technical knowledge. Will definitely hire again!', date: '2026-03-20' },
  { author: 'Lisa Chen', avatar: 'LC', rating: 4, text: 'Great work overall. Delivered on time and the code quality was clean and well-documented.', date: '2026-03-05' }
];

const MOCK_MILESTONES = [
  { id: 'm1', title: 'Frontend Development Phase 1', project: 'E-commerce Platform', amount: 1500, dueDate: '2026-04-30', status: 'paid' },
  { id: 'm2', title: 'Backend API Development', project: 'E-commerce Platform', amount: 1500, dueDate: '2026-05-15', status: 'escrow' },
  { id: 'm3', title: 'Testing & Deployment', project: 'E-commerce Platform', amount: 1200, dueDate: '2026-05-30', status: 'pending' },
  { id: 'm4', title: 'Dashboard UI Design', project: 'Analytics Dashboard', amount: 900, dueDate: '2026-04-20', status: 'paid' }
];

const MOCK_BADGES = [
  { icon: '🏆', label: 'Top Rated', earned: true },
  { icon: '⚡', label: 'Fast Delivery', earned: true },
  { icon: '💎', label: 'Pro Member', earned: true },
  { icon: '🔥', label: '10-Day Streak', earned: true },
  { icon: '🎯', label: 'Job Sniper', earned: false },
  { icon: '💬', label: 'Great Communicator', earned: true },
  { icon: '🌟', label: 'Rising Star', earned: false },
  { icon: '💰', label: '$10K Earner', earned: false }
];

const MOCK_NOTIFICATIONS = [
  { icon: '💌', text: 'Your proposal for "React Developer" was viewed by the client', time: '5 min ago', unread: true },
  { icon: '💰', text: 'Milestone payment of $1,500 has been released to your account', time: '1 hour ago', unread: true },
  { icon: '⭐', text: 'You received a 5-star review from Sarah Mitchell', time: '3 hours ago', unread: true },
  { icon: '🤖', text: 'AI found 5 new job matches for your profile', time: '6 hours ago', unread: false },
  { icon: '📋', text: 'New proposal received for your job "UX Designer needed"', time: '1 day ago', unread: false }
];

const MOCK_CHATS = [
  { id: 'c1', name: 'Sarah Mitchell', avatar: 'SM', bg: 'linear-gradient(135deg,#059669,#34d399)', online: true, preview: 'When can you start the project?', time: '2h ago', messages: [
    { from: 'them', text: 'Hi! I reviewed your proposal for the e-commerce project.', time: '10:00 AM' },
    { from: 'me', text: 'Thanks Sarah! I\'m very excited about this project.', time: '10:05 AM' },
    { from: 'them', text: 'Your portfolio is impressive. When can you start?', time: '10:10 AM' },
    { from: 'me', text: 'I can start immediately! I just need the project brief.', time: '10:12 AM' },
    { from: 'them', text: 'When can you start the project?', time: '10:15 AM' }
  ]},
  { id: 'c2', name: 'Tom Richards', avatar: 'TR', bg: 'linear-gradient(135deg,#2563eb,#3b82f6)', online: false, preview: 'Thanks for the update!', time: '1d ago', messages: [
    { from: 'them', text: 'How is the progress on the API integration?', time: 'Yesterday' },
    { from: 'me', text: 'About 70% done. Should be complete by tomorrow.', time: 'Yesterday' },
    { from: 'them', text: 'Thanks for the update!', time: 'Yesterday' }
  ]}
];

const SKILL_DATA = [
  { name: 'React', pct: 95 },
  { name: 'Node.js', pct: 88 },
  { name: 'TypeScript', pct: 82 },
  { name: 'MongoDB', pct: 75 },
  { name: 'AWS', pct: 68 }
];

const CATEGORIES_DATA = [
  { icon: '💻', name: 'Development', count: '8,240' },
  { icon: '🎨', name: 'Design & Creative', count: '5,180' },
  { icon: '📈', name: 'Digital Marketing', count: '3,920' },
  { icon: '✍️', name: 'Writing & Content', count: '4,610' },
  { icon: '🎬', name: 'Video & Animation', count: '2,340' },
  { icon: '📊', name: 'Data Science & AI', count: '3,150' },
  { icon: '📱', name: 'Mobile Apps', count: '2,780' },
  { icon: '☁️', name: 'Cloud & DevOps', count: '1,890' }
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ============================================================
// STATE
// ============================================================

let currentUser = null;
let currentLoginRole = 'freelancer';
let currentRegRole = 'freelancer';
let currentRating = 5;
let currentChatId = null;
let allJobs = [];

// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  restoreSession();
  updateThemeIcons();
  initNavbarScroll();
  document.getElementById('chat-modal').addEventListener('click', e => e.target === document.getElementById('chat-modal') && closeModal('chat-modal'));
});

function initStorage() {
  if (!localStorage.getItem('fh_users')) {
    localStorage.setItem('fh_users', JSON.stringify(DEMO_USERS));
  }
  if (!localStorage.getItem('fh_jobs')) {
    localStorage.setItem('fh_jobs', JSON.stringify(MOCK_JOBS_INITIAL));
  }
  if (!localStorage.getItem('fh_proposals')) {
    localStorage.setItem('fh_proposals', JSON.stringify([]));
  }
  if (!localStorage.getItem('fh_reviews')) {
    localStorage.setItem('fh_reviews', JSON.stringify(MOCK_REVIEWS_FL));
  }
  if (!localStorage.getItem('fh_saved')) {
    localStorage.setItem('fh_saved', JSON.stringify([]));
  }
  if (!localStorage.getItem('fh_theme')) {
    localStorage.setItem('fh_theme', 'light');
  } else {
    applyTheme(localStorage.getItem('fh_theme'));
  }
  allJobs = getJobs();
}

function restoreSession() {
  const sess = localStorage.getItem('fh_session');
  if (sess) {
    const user = JSON.parse(sess);
    currentUser = user;
    loadDashboard(user.role);
  }
}

// ============================================================
// LOCAL STORAGE HELPERS
// ============================================================

function getUsers() { return JSON.parse(localStorage.getItem('fh_users') || '[]'); }
function saveUsers(u) { localStorage.setItem('fh_users', JSON.stringify(u)); }
function getJobs() { return JSON.parse(localStorage.getItem('fh_jobs') || '[]'); }
function saveJobs(j) { localStorage.setItem('fh_jobs', JSON.stringify(j)); allJobs = j; }
function getProposals() { return JSON.parse(localStorage.getItem('fh_proposals') || '[]'); }
function saveProposals(p) { localStorage.setItem('fh_proposals', JSON.stringify(p)); }
function getReviews() { return JSON.parse(localStorage.getItem('fh_reviews') || '[]'); }
function saveReviews(r) { localStorage.setItem('fh_reviews', JSON.stringify(r)); }
function getSaved() { return JSON.parse(localStorage.getItem('fh_saved') || '[]'); }
function saveSaved(s) { localStorage.setItem('fh_saved', JSON.stringify(s)); }

// ============================================================
// THEME
// ============================================================

function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('fh_theme', next);
  updateThemeIcons();
}

function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
}

function updateThemeIcons() {
  const t = document.documentElement.getAttribute('data-theme');
  const icon = t === 'dark' ? '☀️' : '🌙';
  document.querySelectorAll('.theme-toggle').forEach(btn => btn.textContent = icon);
  const li = document.getElementById('landing-theme-btn');
  if (li) li.textContent = icon;
}

// ============================================================
// NAVIGATION
// ============================================================

function initNavbarScroll() {
  window.addEventListener('scroll', () => {
    const nb = document.getElementById('navbar');
    if (nb) nb.style.boxShadow = window.scrollY > 20 ? '0 4px 24px rgba(0,0,0,.08)' : 'none';
  });
}

function scrollToTop(e) {
  if (e) e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const links = document.getElementById('nav-links');
  links.classList.toggle('open');
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(id);
  if (page) {
    page.classList.add('active');
    window.scrollTo(0, 0);
  }
}

// ============================================================
// MODAL SYSTEM
// ============================================================

function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}

function closeModalOutside(e, id) {
  if (e.target === e.currentTarget) closeModal(id);
}

function switchModal(closeId, openId) {
  closeModal(closeId);
  setTimeout(() => openModal(openId), 100);
}

// ============================================================
// AUTH TABS
// ============================================================

function switchLoginTab(role, btn) {
  currentLoginRole = role;
  document.querySelectorAll('#login-tabs .role-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const ri = document.getElementById('login-role');
  if (ri) ri.value = role;
}

function switchRegTab(role, btn) {
  currentRegRole = role;
  const tabs = btn.closest('.role-tabs').querySelectorAll('.role-tab');
  tabs.forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const ri = document.getElementById('reg-role');
  if (ri) ri.value = role;
  const sg = document.getElementById('reg-skills-group');
  const cg = document.getElementById('reg-company-group');
  if (sg) sg.style.display = role === 'freelancer' ? 'block' : 'none';
  if (cg) cg.style.display = role === 'client' ? 'block' : 'none';
}

// ============================================================
// AUTHENTICATION
// ============================================================

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pass = document.getElementById('login-password').value;
  const role = document.getElementById('login-role').value;
  const errEl = document.getElementById('login-error');

  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email && u.password === pass);

  if (!user) {
    errEl.textContent = 'Invalid email or password.';
    return;
  }
  if (user.role !== role) {
    errEl.textContent = `This account is registered as a ${user.role}. Please select the correct role.`;
    return;
  }

  errEl.textContent = '';
  currentUser = user;
  localStorage.setItem('fh_session', JSON.stringify(user));
  closeModal('login-modal');
  showToast(`Welcome back, ${user.firstName}!`, 'success');
  loadDashboard(user.role);
}

function handleRegister(e) {
  e.preventDefault();
  const first = document.getElementById('reg-first').value.trim();
  const last = document.getElementById('reg-last').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const pass = document.getElementById('reg-password').value;
  const role = document.getElementById('reg-role').value;
  const errEl = document.getElementById('reg-error');

  const users = getUsers();
  if (users.find(u => u.email.toLowerCase() === email)) {
    errEl.textContent = 'Email already registered. Please sign in.';
    return;
  }

  const newUser = {
    id: 'u' + Date.now(),
    email,
    password: pass,
    role,
    firstName: first,
    lastName: last,
    createdAt: new Date().toISOString().split('T')[0]
  };

  if (role === 'freelancer') {
    newUser.skill = document.getElementById('reg-skill').value.trim() || 'Freelancer';
    newUser.earnings = 0;
    newUser.balance = 0;
    newUser.withdrawn = 0;
    newUser.completedJobs = 0;
    newUser.streak = 1;
    newUser.rating = 0;
    newUser.reviews = 0;
    newUser.skills = newUser.skill ? [newUser.skill] : [];
    newUser.portfolio = [];
    newUser.bio = '';
    newUser.hourlyRate = 50;
    newUser.location = '';
  } else {
    newUser.company = document.getElementById('reg-company').value.trim() || '';
    newUser.totalSpend = 0;
    newUser.completedProjects = 0;
  }

  users.push(newUser);
  saveUsers(users);
  currentUser = newUser;
  localStorage.setItem('fh_session', JSON.stringify(newUser));
  errEl.textContent = '';
  closeModal('register-modal');
  showToast(`Account created! Welcome, ${first}!`, 'success');
  loadDashboard(role);
}

function logout() {
  localStorage.removeItem('fh_session');
  currentUser = null;
  showPage('landing-page');
  showToast('Logged out successfully.', 'info');
}

// ============================================================
// DASHBOARD LOADING
// ============================================================

function loadDashboard(role) {
  if (role === 'freelancer') {
    showPage('freelancer-dashboard');
    initFreelancerDashboard();
  } else if (role === 'client') {
    showPage('client-dashboard');
    initClientDashboard();
  } else if (role === 'admin') {
    showPage('admin-dashboard');
    initAdminDashboard();
  }
}

// ============================================================
// FREELANCER DASHBOARD
// ============================================================

function initFreelancerDashboard() {
  const u = currentUser;
  const name = `${u.firstName} ${u.lastName}`;
  const initials = (u.firstName[0] + u.lastName[0]).toUpperCase();

  setText('fl-username', name);
  setText('fl-top-name', u.firstName);
  setText('fl-greet-name', u.firstName);
  setAvatar('fl-avatar', initials);
  setAvatar('fl-top-avatar', initials);

  const props = getProposals().filter(p => p.userId === u.id);
  const accepted = props.filter(p => p.status === 'accepted');
  const jobs = getJobs();
  const myActive = accepted.filter(p => {
    const j = jobs.find(j => j.id === p.jobId);
    return j && j.status === 'open';
  });

  setText('fl-total-earn', '$' + fmt(u.earnings || 0));
  setText('fl-active-proj', myActive.length);
  setText('fl-completed', u.completedJobs || 0);
  setText('fl-rep-score', calcRepScore(u).toFixed(1));
  setText('fl-streak', u.streak || 7);
  setText('fl-balance', '$' + fmt(u.balance || 0));
  setText('fl-pending-earn', '$' + fmt(Math.round((u.earnings || 0) * 0.1)));
  setText('fl-withdrawn', '$' + fmt(u.withdrawn || 0));
  setText('fl-total-props', props.length);
  setText('fl-success-rate', props.length > 0 ? Math.round((accepted.length / props.length) * 100) + '%' : '0%');

  const revs = getReviews();
  const myRevs = [...MOCK_REVIEWS_FL, ...revs.filter(r => r.targetId === u.id)];
  const avgRating = myRevs.length > 0 ? (myRevs.reduce((a, r) => a + r.rating, 0) / myRevs.length).toFixed(1) : '5.0';
  setText('fl-review-score', avgRating);
  setText('fl-review-count', `${myRevs.length} reviews`);

  renderStreakWeek(u.streak || 7);
  renderBadges();
  renderAIJobs();
  renderFLTransactions();
  renderFLProposals();
  renderFLReviews();
  renderFLMilestones();
  renderPortfolio();
  renderSkills();
  renderActiveProjects('fl');
  showFLNotifDot();

  setTimeout(() => {
    drawLineChart('fl-earnings-chart', MONTHS.slice(0, 6), [1200, 2100, 1800, 3400, 2900, 4800], '#2563eb', 'Earnings ($)');
    drawLineChart('fl-perf-chart', MONTHS.slice(0, 6), [3, 5, 4, 8, 6, 9], '#059669', 'Projects');
    drawBarChart('fl-success-chart', MONTHS.slice(0, 6), [40, 55, 60, 72, 68, 80], '#0891b2', 'Success Rate (%)');
    drawRadarOrBar('skills-chart', SKILL_DATA);
  }, 200);
}

function calcRepScore(u) {
  const base = (u.rating || 4.5) * 15;
  const completed = (u.completedJobs || 0) * 1.2;
  const streak = (u.streak || 0) * 0.5;
  return Math.min(100, base + completed + streak).toFixed(1);
}

function showFLPanel(name, linkEl) {
  document.querySelectorAll('#fl-panels .panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('fl-panel-' + name);
  if (panel) panel.classList.add('active');

  document.querySelectorAll('#fl-sidebar .snav-item').forEach(i => i.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  const titles = { overview: 'Dashboard Overview', earnings: 'Earnings & Withdrawals', 'browse-jobs': 'Browse Jobs', proposals: 'My Proposals', 'active-projects': 'Active Projects', portfolio: 'Portfolio', skills: 'Skills & Achievements', reviews: 'Client Reviews', payments: 'Payment Milestones', analytics: 'Analytics & Performance', settings: 'Account Settings' };
  setText('fl-panel-title', titles[name] || name);

  if (name === 'browse-jobs') renderJobsList();
  if (name === 'analytics') setTimeout(() => {
    drawLineChart('fl-perf-chart', MONTHS.slice(0, 6), [3, 5, 4, 8, 6, 9], '#059669', 'Projects');
    drawBarChart('fl-success-chart', MONTHS.slice(0, 6), [40, 55, 60, 72, 68, 80], '#0891b2', 'Success Rate (%)');
  }, 150);
  if (name === 'settings') populateFLSettings();
  if (name === 'portfolio') renderPortfolio();
  if (name === 'skills') setTimeout(() => drawRadarOrBar('skills-chart', SKILL_DATA), 150);
}

function renderStreakWeek(streak) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const cont = document.getElementById('streak-week');
  if (!cont) return;
  const today = new Date().getDay();
  cont.innerHTML = days.map((d, i) => {
    const done = i < (streak % 7);
    const isToday = (i + 1) % 7 === today % 7;
    return `<div class="streak-day ${isToday ? 'today' : done ? 'done' : ''}">${d}</div>`;
  }).join('');
}

function renderBadges() {
  const g = document.getElementById('badges-grid');
  const ag = document.getElementById('all-badges-grid');
  if (!g && !ag) return;
  const earnedBadges = MOCK_BADGES.filter(b => b.earned).slice(0, 4);
  if (g) g.innerHTML = earnedBadges.map(b => `<div class="badge-item earned"><span class="badge-icon">${b.icon}</span>${b.label}</div>`).join('');
  if (ag) ag.innerHTML = MOCK_BADGES.map(b => `<div class="badge-item ${b.earned ? 'earned' : ''}"><span class="badge-icon">${b.icon}</span>${b.label}</div>`).join('');
}

function renderAIJobs() {
  const cont = document.getElementById('ai-jobs-list');
  if (!cont) return;
  const jobs = getJobs().slice(0, 4);
  const icons = { 'Development': '💻', 'Design & Creative': '🎨', 'Writing & Content': '✍️', 'Data Science & AI': '📊', 'Mobile Apps': '📱', 'Cloud & DevOps': '☁️', 'Digital Marketing': '📈', 'Video & Animation': '🎬' };
  if (!jobs.length) { cont.innerHTML = '<p style="color:var(--text3);font-size:.88rem">No jobs found</p>'; return; }
  cont.innerHTML = jobs.map(j => {
    const score = 72 + Math.floor(Math.random() * 25);
    return `<div class="ai-job-item" onclick="openProposalModal('${j.id}')">
      <div class="ai-job-icon">${icons[j.category] || '💼'}</div>
      <div class="ai-job-info">
        <div class="ai-job-title">${j.title}</div>
        <div class="ai-job-meta">${j.category} · $${fmt(j.budgetMin)}–$${fmt(j.budgetMax)} · ${j.proposals} proposals</div>
      </div>
      <div class="ai-score-pill">AI ${score}%</div>
    </div>`;
  }).join('');
}

function renderFLTransactions() {
  const cont = document.getElementById('fl-transactions');
  if (!cont) return;
  cont.innerHTML = `<table>
    <thead><tr><th>Description</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
    <tbody>
      ${MOCK_TRANSACTIONS.map(t => `
        <tr>
          <td>${t.desc}</td>
          <td style="color:${t.type === 'credit' ? 'var(--success)' : 'var(--error)'};font-weight:700">${t.type === 'credit' ? '+' : '-'}$${fmt(t.amount)}</td>
          <td>${t.date}</td>
          <td><span class="milestone-status ms-paid">${t.status}</span></td>
        </tr>`).join('')}
    </tbody>
  </table>`;
}

function renderFLProposals() {
  const cont = document.getElementById('proposals-list');
  if (!cont) return;
  const myProps = getProposals().filter(p => p.userId === currentUser.id);
  if (!myProps.length) { cont.innerHTML = '<p style="color:var(--text3);padding:20px">No proposals submitted yet. Browse jobs to apply!</p>'; return; }
  const jobs = getJobs();
  cont.innerHTML = `<table>
    <thead><tr><th>Job Title</th><th>Bid</th><th>Days</th><th>Status</th><th>Date</th></tr></thead>
    <tbody>
      ${myProps.map(p => {
        const j = jobs.find(j => j.id === p.jobId);
        return `<tr>
          <td>${j ? j.title : 'Unknown Job'}</td>
          <td style="color:var(--primary);font-weight:700">$${fmt(p.bid)}</td>
          <td>${p.days} days</td>
          <td><span class="proposal-status ps-${p.status}">${p.status}</span></td>
          <td>${p.createdAt}</td>
        </tr>`;
      }).join('')}
    </tbody>
  </table>`;
}

function renderFLReviews() {
  const cont = document.getElementById('fl-reviews-list');
  if (!cont) return;
  const revs = MOCK_REVIEWS_FL;
  cont.innerHTML = revs.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-avatar">${r.avatar}</div>
        <div><div class="review-author-name">${r.author}</div><div class="review-date">${r.date}</div></div>
        <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      </div>
      <div class="review-text">${r.text}</div>
    </div>`).join('');
}

function renderFLMilestones() {
  const cont = document.getElementById('fl-milestones');
  if (!cont) return;
  cont.innerHTML = MOCK_MILESTONES.map(m => `
    <div class="milestone-card">
      <div class="milestone-icon">${m.status === 'paid' ? '✅' : m.status === 'escrow' ? '🔐' : '⏳'}</div>
      <div class="milestone-info">
        <div class="milestone-title">${m.title}</div>
        <div class="milestone-amount">$${fmt(m.amount)}</div>
        <div class="milestone-date">${m.project} · Due: ${m.dueDate}</div>
      </div>
      <span class="milestone-status ms-${m.status}">${m.status.charAt(0).toUpperCase() + m.status.slice(1)}</span>
      ${m.status === 'escrow' ? `<button class="btn-success-sm" onclick="releaseMilestone('${m.id}')">Release</button>` : ''}
    </div>`).join('');
}

function renderPortfolio() {
  const cont = document.getElementById('portfolio-grid');
  if (!cont) return;
  const items = (currentUser.portfolio && currentUser.portfolio.length) ? currentUser.portfolio : [
    { title: 'E-commerce Platform', tech: 'React, Node.js, MongoDB', icon: '🛒' },
    { title: 'Analytics Dashboard', tech: 'React, D3.js, PostgreSQL', icon: '📊' },
    { title: 'Mobile Banking App', tech: 'React Native, Firebase', icon: '💳' }
  ];
  cont.innerHTML = items.map(item => `
    <div class="portfolio-item">
      <div class="portfolio-img">${item.icon || '🖼️'}</div>
      <div class="portfolio-info">
        <div class="portfolio-title">${item.title}</div>
        <div class="portfolio-tech">${item.tech}</div>
      </div>
    </div>`).join('');
}

function renderSkills() {
  const cont = document.getElementById('skills-list');
  if (!cont) return;
  const skills = (currentUser.skills && currentUser.skills.length) ? SKILL_DATA.filter(s => currentUser.skills.some(sk => sk.toLowerCase().includes(s.name.toLowerCase()))) : SKILL_DATA;
  const display = skills.length ? skills : SKILL_DATA;
  cont.innerHTML = display.map(s => `
    <div class="skill-item">
      <div class="skill-name">${s.name}</div>
      <div class="skill-bar-wrap"><div class="skill-bar" style="width:${s.pct}%"></div></div>
      <div class="skill-pct">${s.pct}%</div>
    </div>`).join('');
}

function populateFLSettings() {
  const u = currentUser;
  setVal('fl-set-first', u.firstName || '');
  setVal('fl-set-last', u.lastName || '');
  setVal('fl-set-bio', u.bio || '');
  setVal('fl-set-rate', u.hourlyRate || '');
  setVal('fl-set-location', u.location || '');
  setVal('fl-set-website', u.website || '');
}

function renderActiveProjects(role) {
  const contId = role === 'fl' ? 'fl-active-projects-list' : 'cl-contracts-list';
  const cont = document.getElementById(contId);
  if (!cont) return;
  const props = getProposals().filter(p => p.status === 'accepted' && (role === 'fl' ? p.userId === currentUser.id : p.clientId === currentUser.id));
  const jobs = getJobs();
  if (!props.length) {
    cont.innerHTML = '<p style="color:var(--text3);padding:20px">No active projects yet.</p>';
    return;
  }
  cont.innerHTML = props.map(p => {
    const j = jobs.find(j => j.id === p.jobId);
    const progress = 30 + Math.floor(Math.random() * 60);
    return j ? `<div class="project-card">
      <div class="project-title">${j.title}</div>
      <div class="project-meta">Budget: $${fmt(p.bid)} · ${p.days} days delivery</div>
      <div class="project-progress-wrap">
        <div class="project-progress-label"><span>Progress</span><span>${progress}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
      </div>
      <div class="project-actions">
        <button class="btn-outline-sm" onclick="openChatModal()">Message</button>
        <button class="btn-primary sm">View Details</button>
      </div>
    </div>` : '';
  }).join('');
}

function showFLNotifDot() {
  const dot = document.getElementById('fl-notif-dot');
  if (dot) dot.classList.add('show');
}

// ============================================================
// CLIENT DASHBOARD
// ============================================================

function initClientDashboard() {
  const u = currentUser;
  const name = `${u.firstName} ${u.lastName}`;
  const initials = (u.firstName[0] + u.lastName[0]).toUpperCase();

  setText('cl-username', name);
  setText('cl-top-name', u.firstName);
  setText('cl-greet-name', u.firstName);
  setAvatar('cl-avatar', initials);
  setAvatar('cl-top-avatar', initials);

  const myJobs = getJobs().filter(j => j.postedBy === u.id);
  const proposals = getProposals();
  const accepted = proposals.filter(p => myJobs.some(j => j.id === p.jobId) && p.status === 'accepted');
  const totalSpend = accepted.reduce((a, p) => a + p.bid, 0) + (u.totalSpend || 0);

  setText('cl-total-jobs', myJobs.length);
  setText('cl-active-contracts', accepted.length);
  setText('cl-completed', u.completedProjects || 0);
  setText('cl-total-spend', '$' + fmt(totalSpend));

  renderRecommendedFreelancers();
  renderCLJobs();
  renderCLProposals();
  renderCLMilestones();
  renderCLReviews();
  renderTalentList();
  renderSavedFreelancers();
  renderActiveProjects('cl');
  showCLNotifDot();

  setTimeout(() => {
    drawLineChart('cl-spend-chart', MONTHS.slice(0, 6), [800, 1200, 2100, 1700, 3200, 2800], '#059669', 'Spending ($)');
    drawBarChart('cl-hire-chart', MONTHS.slice(0, 6), [1, 2, 1, 3, 2, 4], '#2563eb', 'Hires');
    drawDoughnut('cl-breakdown-chart', ['Development', 'Design', 'Marketing', 'Writing', 'Other'], [40, 25, 15, 12, 8], ['#2563eb','#059669','#d97706','#0891b2','#64748b']);
  }, 200);
}

function showCLPanel(name, linkEl) {
  document.querySelectorAll('#cl-panels .panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('cl-panel-' + name);
  if (panel) panel.classList.add('active');

  document.querySelectorAll('#cl-sidebar .snav-item').forEach(i => i.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  const titles = { overview: 'Dashboard Overview', analytics: 'Budget Analytics', 'post-job': 'Post a Job', 'my-jobs': 'My Posted Jobs', proposals: 'Received Proposals', 'find-talent': 'Find Talent', saved: 'Saved Freelancers', contracts: 'Active Contracts', payments: 'Payment Milestones', reviews: 'Reviews Given', settings: 'Account Settings' };
  setText('cl-panel-title', titles[name] || name);

  if (name === 'analytics') setTimeout(() => {
    drawDoughnut('cl-breakdown-chart', ['Development', 'Design', 'Marketing', 'Writing', 'Other'], [40, 25, 15, 12, 8], ['#2563eb','#059669','#d97706','#0891b2','#64748b']);
  }, 150);
  if (name === 'settings') populateCLSettings();
  if (name === 'find-talent') renderTalentList();
  if (name === 'my-jobs') renderCLJobs();
  if (name === 'proposals') renderCLProposals();
  if (name === 'contracts') renderActiveProjects('cl');
}

function renderRecommendedFreelancers() {
  const cont = document.getElementById('cl-recommended');
  if (!cont) return;
  renderFreelancerCards(MOCK_FREELANCERS.slice(0, 4), cont);
}

function renderTalentList(filtered) {
  const cont = document.getElementById('talent-list');
  if (!cont) return;
  renderFreelancerCards(filtered || MOCK_FREELANCERS, cont);
}

function renderFreelancerCards(freelancers, cont) {
  cont.innerHTML = freelancers.map(fl => `
    <div class="fl-card">
      <div class="fl-card-avatar" style="background:${fl.bg}">${fl.avatar}</div>
      <div class="fl-card-name">${fl.name}</div>
      <div class="fl-card-title">${fl.title}</div>
      <div class="fl-card-rate">$${fl.rate}/hr</div>
      <div class="fl-card-stars">${'★'.repeat(Math.floor(fl.rating))} ${fl.rating} (${fl.reviews})</div>
      <div class="fl-card-skills">
        ${fl.skills.slice(0, 3).map(s => `<span class="skill-chip">${s}</span>`).join('')}
      </div>
      <div class="fl-card-actions">
        <button class="btn-outline-sm" onclick="saveFreelancer('${fl.id}')">❤ Save</button>
        <button class="btn-primary sm" onclick="openChatModal()">Hire</button>
      </div>
    </div>`).join('');
}

function renderCLJobs() {
  const cont = document.getElementById('cl-jobs-list');
  if (!cont) return;
  const myJobs = getJobs().filter(j => j.postedBy === currentUser.id);
  const allJobsForAdmin = myJobs.length ? myJobs : getJobs().slice(0, 3);
  if (!allJobsForAdmin.length) { cont.innerHTML = '<p style="color:var(--text3);padding:20px">No jobs posted yet.</p>'; return; }
  cont.innerHTML = `<table>
    <thead><tr><th>Job Title</th><th>Category</th><th>Budget</th><th>Proposals</th><th>Status</th><th>Action</th></tr></thead>
    <tbody>
      ${allJobsForAdmin.map(j => `<tr>
        <td><b>${j.title}</b></td>
        <td>${j.category}</td>
        <td>$${fmt(j.budgetMin)}–$${fmt(j.budgetMax)}</td>
        <td>${j.proposals}</td>
        <td><span class="milestone-status ms-${j.status === 'open' ? 'escrow' : 'paid'}">${j.status}</span></td>
        <td><button class="btn-outline-sm" onclick="showCLPanel('proposals',null)">View Proposals</button></td>
      </tr>`).join('')}
    </tbody>
  </table>`;
}

function renderCLProposals() {
  const cont = document.getElementById('cl-proposals-list');
  if (!cont) return;
  const myJobs = getJobs().filter(j => j.postedBy === currentUser.id);
  const myJobIds = myJobs.map(j => j.id);
  const allProps = getProposals().filter(p => myJobIds.includes(p.jobId));
  const allUsers = getUsers();
  if (!allProps.length) { cont.innerHTML = '<p style="color:var(--text3);padding:20px">No proposals received yet.</p>'; return; }
  cont.innerHTML = allProps.map(p => {
    const j = myJobs.find(j => j.id === p.jobId) || { title: 'Unknown Job' };
    const flUser = allUsers.find(u => u.id === p.userId);
    const flName = flUser ? `${flUser.firstName} ${flUser.lastName}` : 'Freelancer';
    return `<div class="proposal-card">
      <div class="proposal-header">
        <div class="proposal-freelancer-name">${flName} <span style="color:var(--text3);font-weight:400;font-size:.8rem">for "${j.title}"</span></div>
        <div class="proposal-bid">$${fmt(p.bid)}</div>
        <span class="proposal-status ps-${p.status}">${p.status}</span>
      </div>
      <div class="proposal-letter">${p.letter}</div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div class="proposal-meta">Delivery: ${p.days} days · Submitted: ${p.createdAt}</div>
        ${p.status === 'pending' ? `<div style="display:flex;gap:8px">
          <button class="btn-success-sm" onclick="acceptProposal('${p.id}')">Accept</button>
          <button class="btn-danger-sm" onclick="rejectProposal('${p.id}')">Decline</button>
        </div>` : ''}
      </div>
    </div>`;
  }).join('');
}

function renderCLMilestones() {
  const cont = document.getElementById('cl-milestones');
  if (!cont) return;
  cont.innerHTML = MOCK_MILESTONES.map(m => `
    <div class="milestone-card">
      <div class="milestone-icon">${m.status === 'paid' ? '✅' : m.status === 'escrow' ? '🔐' : '⏳'}</div>
      <div class="milestone-info">
        <div class="milestone-title">${m.title}</div>
        <div class="milestone-amount">$${fmt(m.amount)}</div>
        <div class="milestone-date">${m.project} · Due: ${m.dueDate}</div>
      </div>
      <span class="milestone-status ms-${m.status}">${m.status.charAt(0).toUpperCase() + m.status.slice(1)}</span>
      ${m.status === 'escrow' ? `<button class="btn-success-sm" onclick="releaseMilestone('${m.id}')">Release</button>` : ''}
    </div>`).join('');
}

function renderCLReviews() {
  const cont = document.getElementById('cl-reviews-list');
  if (!cont) return;
  const revs = getReviews().filter(r => r.authorId === currentUser.id);
  if (!revs.length) {
    cont.innerHTML = '<p style="color:var(--text3);padding:20px">No reviews given yet.</p>';
    return;
  }
  cont.innerHTML = revs.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-avatar">${(currentUser.firstName[0] + currentUser.lastName[0]).toUpperCase()}</div>
        <div><div class="review-author-name">${r.target || 'Freelancer'}</div><div class="review-date">${r.date}</div></div>
        <div class="review-stars">${'★'.repeat(r.rating)}</div>
      </div>
      <div class="review-text">${r.text}</div>
    </div>`).join('');
}

function renderSavedFreelancers() {
  const cont = document.getElementById('saved-list');
  if (!cont) return;
  const savedIds = getSaved();
  const savedFLs = MOCK_FREELANCERS.filter(f => savedIds.includes(f.id));
  if (!savedFLs.length) {
    cont.innerHTML = '<p style="color:var(--text3);padding:20px">No saved freelancers yet. Browse talent and save your favorites!</p>';
    return;
  }
  renderFreelancerCards(savedFLs, cont);
}

function saveFreelancer(id) {
  const saved = getSaved();
  if (!saved.includes(id)) {
    saved.push(id);
    saveSaved(saved);
    showToast('Freelancer saved!', 'success');
  } else {
    showToast('Already saved!', 'info');
  }
}

function populateCLSettings() {
  const u = currentUser;
  setVal('cl-set-first', u.firstName || '');
  setVal('cl-set-last', u.lastName || '');
  setVal('cl-set-company', u.company || '');
  setVal('cl-set-website', u.website || '');
  setVal('cl-set-location', u.location || '');
}

function showCLNotifDot() {
  const dot = document.getElementById('cl-notif-dot');
  if (dot) dot.classList.add('show');
}

// ============================================================
// ADMIN DASHBOARD
// ============================================================

function initAdminDashboard() {
  const users = getUsers();
  const jobs = getJobs();
  const props = getProposals();

  setText('ad-total-users', users.length);
  setText('ad-revenue', '$' + fmt(24500 + users.length * 120));
  setText('ad-active-jobs', jobs.filter(j => j.status === 'open').length);
  setText('ad-verified', Math.floor(users.length * 0.82));

  renderAdminUsers();
  renderApprovals();
  renderAdminJobs();
  renderCategoriesAdmin();
  renderFraudReports();
  renderSecurityEvents();
  renderActivityLog();

  setTimeout(() => {
    drawLineChart('ad-growth-chart', MONTHS.slice(0, 6), [120, 180, 250, 310, 380, 450], '#2563eb', 'Users');
    drawBarChart('ad-revenue-chart', MONTHS.slice(0, 6), [8000, 12000, 15000, 18000, 22000, 24500], '#059669', 'Revenue ($)');
    drawLineChart('ad-rev-time-chart', MONTHS.slice(0, 8), [6000, 8500, 11000, 13500, 16000, 18500, 21000, 24500], '#d97706', 'Revenue ($)');
    drawBarChart('ad-reg-chart', MONTHS.slice(0, 6), [45, 68, 92, 110, 140, 165], '#0891b2', 'New Users');
    drawLineChart('ad-jobs-chart', MONTHS.slice(0, 6), [120, 180, 210, 280, 340, 410], '#7c3aed', 'Jobs Posted');
  }, 200);
}

function showADPanel(name, linkEl) {
  document.querySelectorAll('#ad-panels .panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('ad-panel-' + name);
  if (panel) panel.classList.add('active');
  document.querySelectorAll('#ad-sidebar .snav-item').forEach(i => i.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');
  const titles = { overview: 'Platform Overview', users: 'User Management', approvals: 'Freelancer Approvals', 'jobs-mgmt': 'Jobs Management', categories: 'Category Management', fraud: 'Fraud Reports', security: 'Security Reports', revenue: 'Revenue Analytics', growth: 'Platform Growth', activity: 'User Activity' };
  setText('ad-panel-title', titles[name] || name);
  if (name === 'revenue') setTimeout(() => drawLineChart('ad-rev-time-chart', MONTHS.slice(0,8), [6000,8500,11000,13500,16000,18500,21000,24500], '#d97706', 'Revenue ($)'), 150);
  if (name === 'growth') setTimeout(() => {
    drawBarChart('ad-reg-chart', MONTHS.slice(0,6), [45,68,92,110,140,165], '#0891b2', 'New Users');
    drawLineChart('ad-jobs-chart', MONTHS.slice(0,6), [120,180,210,280,340,410], '#7c3aed', 'Jobs Posted');
  }, 150);
}

function renderAdminUsers(filtered) {
  const cont = document.getElementById('admin-users-table');
  if (!cont) return;
  const users = filtered || getUsers();
  cont.innerHTML = `<table>
    <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Status</th><th>Action</th></tr></thead>
    <tbody>
      ${users.map(u => `<tr>
        <td><b>${u.firstName} ${u.lastName}</b></td>
        <td>${u.email}</td>
        <td><span class="proposal-status ${u.role === 'admin' ? 'ps-accepted' : u.role === 'freelancer' ? 'ps-pending' : 'ps-rejected'}">${u.role}</span></td>
        <td>${u.createdAt}</td>
        <td><span class="milestone-status ms-paid">Active</span></td>
        <td><button class="btn-danger-sm" onclick="banUser('${u.id}')">Suspend</button></td>
      </tr>`).join('')}
    </tbody>
  </table>`;
}

function renderApprovals() {
  const cont = document.getElementById('approvals-list');
  if (!cont) return;
  const pending = [
    { name: 'Carlos Rivera', title: 'Mobile Developer', email: 'carlos@example.com', skills: 'React Native, Flutter' },
    { name: 'Yuki Tanaka', title: 'Data Scientist', email: 'yuki@example.com', skills: 'Python, TensorFlow, R' },
    { name: 'Anna Kowalski', title: 'Graphic Designer', email: 'anna@example.com', skills: 'Adobe Suite, Figma' },
    { name: 'Raj Patel', title: 'Backend Developer', email: 'raj@example.com', skills: 'Python, Django, PostgreSQL' },
    { name: 'Fatima Al-Hassan', title: 'Content Writer', email: 'fatima@example.com', skills: 'SEO, Copywriting' }
  ];
  cont.innerHTML = pending.map((p, i) => `
    <div class="approval-card" id="appr-${i}">
      <div class="approval-avatar">${p.name.split(' ').map(w => w[0]).join('')}</div>
      <div class="approval-info">
        <div class="approval-name">${p.name}</div>
        <div class="approval-meta">${p.title} · ${p.skills} · ${p.email}</div>
      </div>
      <div class="approval-actions">
        <button class="btn-success-sm" onclick="approveUser(${i}, '${p.name}')">Approve</button>
        <button class="btn-danger-sm" onclick="denyUser(${i}, '${p.name}')">Deny</button>
      </div>
    </div>`).join('');
}

function renderAdminJobs() {
  const cont = document.getElementById('admin-jobs-table');
  if (!cont) return;
  const jobs = getJobs();
  cont.innerHTML = `<table>
    <thead><tr><th>Title</th><th>Category</th><th>Budget</th><th>Proposals</th><th>Status</th><th>Action</th></tr></thead>
    <tbody>
      ${jobs.map(j => `<tr>
        <td><b>${j.title}</b></td>
        <td>${j.category}</td>
        <td>$${fmt(j.budgetMin)}–$${fmt(j.budgetMax)}</td>
        <td>${j.proposals}</td>
        <td><span class="milestone-status ms-${j.status === 'open' ? 'escrow' : 'paid'}">${j.status}</span></td>
        <td><button class="btn-danger-sm" onclick="removeJob('${j.id}')">Remove</button></td>
      </tr>`).join('')}
    </tbody>
  </table>`;
}

function renderCategoriesAdmin() {
  const cont = document.getElementById('categories-list');
  if (!cont) return;
  cont.innerHTML = CATEGORIES_DATA.map((c, i) => `
    <div class="cat-manage-item">
      <span class="cat-manage-icon">${c.icon}</span>
      <span class="cat-manage-name">${c.name}</span>
      <span class="cat-manage-count">${c.count} jobs</span>
      <button class="btn-danger-sm" onclick="this.closest('.cat-manage-item').remove();showToast('Category removed','success')">Remove</button>
    </div>`).join('');
}

function renderFraudReports() {
  const cont = document.getElementById('fraud-reports');
  if (!cont) return;
  const reports = [
    { title: 'Suspicious Payment Pattern', user: 'Unknown User #445', desc: 'Multiple failed payment attempts detected from suspicious IP addresses in last 2 hours.', time: '2 hours ago' },
    { title: 'Fake Review Activity', user: 'user@suspicious.com', desc: 'Automated review submissions detected. Account shows unusual review submission patterns.', time: '6 hours ago' }
  ];
  cont.innerHTML = reports.map(r => `
    <div class="fraud-card">
      <div class="fraud-title">⚠️ ${r.title}</div>
      <div class="fraud-meta">${r.user} · Reported ${r.time}</div>
      <p style="font-size:.85rem;color:var(--text2);margin-bottom:10px">${r.desc}</p>
      <div class="fraud-actions">
        <button class="btn-danger-sm" onclick="showToast('Account suspended','success');this.closest('.fraud-card').style.opacity='.4'">Suspend Account</button>
        <button class="btn-outline-sm" onclick="showToast('Report dismissed','info');this.closest('.fraud-card').style.opacity='.4'">Dismiss</button>
      </div>
    </div>`).join('');
}

function renderSecurityEvents() {
  const cont = document.getElementById('security-events');
  if (!cont) return;
  const events = [
    { event: 'Failed Login (5x)', user: 'unknown@hack.com', ip: '192.168.1.100', time: '15 min ago', level: 'high' },
    { event: 'New Admin Login', user: 'admin@demo.com', ip: '10.0.0.1', time: '1 hour ago', level: 'info' },
    { event: 'Password Reset', user: 'freelancer@demo.com', ip: '172.16.0.5', time: '3 hours ago', level: 'low' },
    { event: 'Profile Updated', user: 'client@demo.com', ip: '10.0.0.25', time: '5 hours ago', level: 'info' }
  ];
  const colors = { high: 'var(--error)', info: 'var(--primary)', low: 'var(--warning)' };
  cont.innerHTML = `<table>
    <thead><tr><th>Event</th><th>User</th><th>IP Address</th><th>Time</th><th>Level</th></tr></thead>
    <tbody>
      ${events.map(e => `<tr>
        <td>${e.event}</td><td>${e.user}</td><td>${e.ip}</td><td>${e.time}</td>
        <td><span style="color:${colors[e.level]};font-weight:700;text-transform:uppercase;font-size:.78rem">${e.level}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>`;
}

function renderActivityLog() {
  const cont = document.getElementById('activity-log');
  if (!cont) return;
  const log = [
    { user: 'Alex Johnson', action: 'Submitted proposal', detail: 'E-commerce Platform', time: '5 min ago' },
    { user: 'Sarah Mitchell', action: 'Posted new job', detail: 'Mobile App Development', time: '18 min ago' },
    { user: 'Marcus Chen', action: 'Completed project', detail: 'Data Pipeline Build', time: '1 hour ago' },
    { user: 'Emma Wilson', action: 'Registered account', detail: 'Freelancer', time: '2 hours ago' },
    { user: 'David Kim', action: 'Updated portfolio', detail: '3 new items added', time: '3 hours ago' },
    { user: 'Tom Richards', action: 'Released payment', detail: '$2,400 to developer', time: '4 hours ago' }
  ];
  cont.innerHTML = `<table>
    <thead><tr><th>User</th><th>Action</th><th>Detail</th><th>Time</th></tr></thead>
    <tbody>
      ${log.map(l => `<tr><td><b>${l.user}</b></td><td>${l.action}</td><td>${l.detail}</td><td>${l.time}</td></tr>`).join('')}
    </tbody>
  </table>`;
}

function searchUsers() {
  const q = (document.getElementById('user-search')?.value || '').toLowerCase();
  const role = document.getElementById('user-role-filter')?.value || '';
  let users = getUsers();
  if (q) users = users.filter(u => (`${u.firstName} ${u.lastName} ${u.email}`).toLowerCase().includes(q));
  if (role) users = users.filter(u => u.role === role);
  renderAdminUsers(users);
}

function banUser(id) {
  showToast('User suspended successfully', 'success');
}

function approveUser(i, name) {
  const el = document.getElementById('appr-' + i);
  if (el) el.style.display = 'none';
  showToast(`${name} approved!`, 'success');
}

function denyUser(i, name) {
  const el = document.getElementById('appr-' + i);
  if (el) el.style.display = 'none';
  showToast(`${name} denied`, 'info');
}

function addCategory() {
  const name = prompt('Enter new category name:');
  if (!name) return;
  CATEGORIES_DATA.push({ icon: '📁', name, count: '0' });
  renderCategoriesAdmin();
  showToast('Category added!', 'success');
}

function removeJob(id) {
  const jobs = getJobs().filter(j => j.id !== id);
  saveJobs(jobs);
  renderAdminJobs();
  showToast('Job removed', 'success');
}

// ============================================================
// JOB SYSTEM
// ============================================================

function renderJobsList() {
  const cont = document.getElementById('jobs-list');
  if (!cont) return;
  const catFilter = document.getElementById('job-filter-cat')?.value || '';
  const budgetFilter = document.getElementById('job-filter-budget')?.value || '';
  const searchQ = (document.getElementById('fl-search')?.value || '').toLowerCase();

  let jobs = getJobs();
  if (catFilter) jobs = jobs.filter(j => j.category === catFilter);
  if (budgetFilter) {
    const [min, max] = budgetFilter.split('-').map(Number);
    jobs = jobs.filter(j => j.budgetMax >= min && j.budgetMin <= max);
  }
  if (searchQ) jobs = jobs.filter(j => j.title.toLowerCase().includes(searchQ) || j.category.toLowerCase().includes(searchQ) || (j.skills || []).some(s => s.toLowerCase().includes(searchQ)));

  if (!jobs.length) { cont.innerHTML = '<p style="color:var(--text3);padding:20px">No jobs found matching your criteria.</p>'; return; }

  const icons = { 'Development': '💻', 'Design & Creative': '🎨', 'Writing & Content': '✍️', 'Data Science & AI': '📊', 'Mobile Apps': '📱', 'Cloud & DevOps': '☁️', 'Digital Marketing': '📈', 'Video & Animation': '🎬' };
  cont.innerHTML = jobs.map(j => {
    const myProposal = getProposals().find(p => p.jobId === j.id && p.userId === currentUser?.id);
    const aiScore = 72 + Math.floor(Math.random() * 25);
    return `<div class="job-card">
      <div class="job-card-header">
        <div class="job-title-main">${icons[j.category] || '💼'} ${j.title}</div>
        <div class="job-budget-badge">$${fmt(j.budgetMin)}–$${fmt(j.budgetMax)} ${j.budgetType === 'Hourly Rate' ? '/hr' : ''}</div>
      </div>
      <div class="job-meta">
        <span class="job-meta-item">📁 ${j.category}</span>
        <span class="job-meta-item">📅 ${j.deadline || 'Flexible'}</span>
        <span class="job-meta-item">📨 ${j.proposals} proposals</span>
      </div>
      <div class="job-desc-preview">${j.desc}</div>
      <div class="job-skills-row">
        ${(j.skills || []).map(s => `<span class="job-skill-chip">${s}</span>`).join('')}
      </div>
      <div class="job-actions">
        <div class="ai-match-score">🤖 AI Match ${aiScore}%</div>
        ${myProposal ? `<span class="proposal-status ps-${myProposal.status}">Applied: ${myProposal.status}</span>` : `<button class="btn-primary sm" onclick="openProposalModal('${j.id}')">Apply Now</button>`}
      </div>
    </div>`;
  }).join('');
}

function filterJobs() {
  if (document.getElementById('fl-panel-browse-jobs')?.classList.contains('active')) {
    renderJobsList();
  }
}

function searchFreelancers() {
  const q = (document.getElementById('talent-search')?.value || document.getElementById('cl-search')?.value || '').toLowerCase();
  const skillFilter = document.getElementById('talent-filter')?.value || '';
  let fls = MOCK_FREELANCERS;
  if (q) fls = fls.filter(f => f.name.toLowerCase().includes(q) || f.title.toLowerCase().includes(q) || f.skills.some(s => s.toLowerCase().includes(q)));
  if (skillFilter) fls = fls.filter(f => f.skills.some(s => s.toLowerCase().includes(skillFilter.toLowerCase())));
  renderTalentList(fls);
}

function submitJob(e) {
  e.preventDefault();
  const newJob = {
    id: 'j' + Date.now(),
    title: val('job-title'),
    category: val('job-category'),
    budgetType: val('job-budget-type'),
    budgetMin: parseInt(val('job-budget-min')) || 0,
    budgetMax: parseInt(val('job-budget-max')) || 0,
    skills: val('job-skills').split(',').map(s => s.trim()).filter(Boolean),
    deadline: val('job-deadline'),
    desc: val('job-desc'),
    postedBy: currentUser?.id || 'guest',
    proposals: 0,
    postedAt: new Date().toISOString().split('T')[0],
    status: 'open'
  };
  const jobs = getJobs();
  jobs.unshift(newJob);
  saveJobs(jobs);
  closeModal('post-job-modal');
  showToast('Job posted successfully!', 'success');
  e.target.reset();
}

function submitJobFromDash(e) {
  e.preventDefault();
  const newJob = {
    id: 'j' + Date.now(),
    title: val('dash-job-title'),
    category: val('dash-job-category'),
    budgetType: val('dash-job-budget-type'),
    budgetMin: parseInt(val('dash-job-budget-min')) || 0,
    budgetMax: parseInt(val('dash-job-budget-max')) || 0,
    skills: val('dash-job-skills').split(',').map(s => s.trim()).filter(Boolean),
    deadline: val('dash-job-deadline'),
    desc: val('dash-job-desc'),
    postedBy: currentUser.id,
    proposals: 0,
    postedAt: new Date().toISOString().split('T')[0],
    status: 'open'
  };
  const jobs = getJobs();
  jobs.unshift(newJob);
  saveJobs(jobs);
  updateStat('cl-total-jobs', jobs.filter(j => j.postedBy === currentUser.id).length);
  showToast('Job posted successfully!', 'success');
  showCLPanel('my-jobs', null);
  e.target.reset();
}

function updateAIPred() {
  const pred = document.getElementById('ai-pred');
  const budget = document.getElementById('ai-budget-est');
  if (!pred) return;
  const pct = 72 + Math.floor(Math.random() * 23);
  pred.textContent = `🤖 AI Prediction: ${pct}% success probability based on market data and your requirements.`;
  if (budget) {
    const min = parseInt(val('dash-job-budget-min')) || 0;
    const max = parseInt(val('dash-job-budget-max')) || 0;
    if (min && max) budget.textContent = `💡 Fair market rate: $${fmt(Math.round(min * 0.9))}–$${fmt(Math.round(max * 1.1))} based on similar projects.`;
  }
}

// ============================================================
// PROPOSAL SYSTEM
// ============================================================

function openProposalModal(jobId) {
  if (!currentUser) { openModal('login-modal'); return; }
  const job = getJobs().find(j => j.id === jobId);
  if (!job) return;
  const infoEl = document.getElementById('proposal-job-info');
  if (infoEl) infoEl.innerHTML = `<b>${job.title}</b><br><span style="color:var(--text3);font-size:.85rem">Budget: $${fmt(job.budgetMin)}–$${fmt(job.budgetMax)} · ${job.category}</span>`;
  setVal('prop-job-id', jobId);
  setVal('prop-bid', job.budgetMin);
  setVal('prop-days', 14);
  document.getElementById('prop-letter').value = '';
  openModal('proposal-modal');
}

function submitProposal(e) {
  e.preventDefault();
  const jobId = val('prop-job-id');
  const bid = parseInt(val('prop-bid'));
  const days = parseInt(val('prop-days'));
  const letter = val('prop-letter');

  const existing = getProposals().find(p => p.jobId === jobId && p.userId === currentUser.id);
  if (existing) { showToast('You already applied for this job!', 'warning'); return; }

  const proposal = {
    id: 'p' + Date.now(),
    jobId,
    userId: currentUser.id,
    clientId: null,
    bid,
    days,
    letter,
    status: 'pending',
    createdAt: new Date().toISOString().split('T')[0]
  };

  const job = getJobs().find(j => j.id === jobId);
  if (job) {
    proposal.clientId = job.postedBy;
    job.proposals++;
    saveJobs(getJobs().map(j => j.id === jobId ? job : j));
  }

  const props = getProposals();
  props.push(proposal);
  saveProposals(props);
  closeModal('proposal-modal');
  showToast('Proposal submitted successfully!', 'success');
  renderJobsList();
  addNotification('Your proposal was submitted for "' + (job?.title || 'a job') + '"');
}

function generateAIProposal() {
  const jobId = val('prop-job-id');
  const job = getJobs().find(j => j.id === jobId);
  const proposals = [
    `I'm excited to apply for this ${job?.category || ''} project. With ${currentUser?.skill || '5+ years of experience'}, I've successfully delivered ${3 + Math.floor(Math.random() * 10)} similar projects.\n\nI understand your requirements deeply and can deliver a high-quality solution within your timeline. My approach will be iterative with regular updates and full transparency throughout.\n\nI'd love to discuss the project details further and share my portfolio of relevant work. Looking forward to collaborating!`,
    `Having reviewed your project requirements carefully, I'm confident I can deliver exactly what you're looking for. My expertise in ${job?.skills?.slice(0,2).join(' and ') || 'the required technologies'} makes me an ideal fit.\n\nI propose a structured delivery with clear milestones, daily standups if needed, and complete ownership of the deliverables. Quality is my top priority and I never compromise on clean, maintainable code.\n\nLet's connect to discuss your vision and get started immediately.`
  ];
  const letter = document.getElementById('prop-letter');
  if (letter) letter.value = proposals[Math.floor(Math.random() * proposals.length)];
  showToast('AI proposal generated!', 'success');
}

function acceptProposal(id) {
  const props = getProposals();
  const p = props.find(p => p.id === id);
  if (p) {
    p.status = 'accepted';
    saveProposals(props);
    renderCLProposals();
    showToast('Proposal accepted! Contract started.', 'success');
    addNotification('You accepted a proposal');
  }
}

function rejectProposal(id) {
  const props = getProposals();
  const p = props.find(p => p.id === id);
  if (p) {
    p.status = 'rejected';
    saveProposals(props);
    renderCLProposals();
    showToast('Proposal declined.', 'info');
  }
}

// ============================================================
// REVIEW SYSTEM
// ============================================================

function openReviewModal(targetId) {
  setVal('review-target-id', targetId);
  currentRating = 5;
  setRating(5);
  document.getElementById('review-text').value = '';
  openModal('review-modal');
}

function setRating(val) {
  currentRating = val;
  document.querySelectorAll('.star').forEach((s, i) => {
    s.classList.toggle('active', i < val);
  });
  setVal('current-rating', val);
}

function submitReview(e) {
  e.preventDefault();
  const text = val('review-text');
  const rating = currentRating;
  const targetId = val('review-target-id');
  const revs = getReviews();
  revs.push({
    id: 'r' + Date.now(),
    authorId: currentUser.id,
    targetId,
    target: 'Freelancer',
    author: `${currentUser.firstName} ${currentUser.lastName}`,
    avatar: (currentUser.firstName[0] + currentUser.lastName[0]).toUpperCase(),
    rating,
    text,
    date: new Date().toISOString().split('T')[0]
  });
  saveReviews(revs);
  closeModal('review-modal');
  showToast('Review submitted!', 'success');
}

// ============================================================
// PAYMENT SYSTEM
// ============================================================

function releaseMilestone(id) {
  showToast('Payment released from escrow!', 'success');
  addNotification('Milestone payment released: $' + MOCK_MILESTONES.find(m => m.id === id)?.amount);
}

function withdrawFunds(e) {
  e.preventDefault();
  const amount = parseInt(val('withdraw-amount'));
  const method = val('withdraw-method');
  if (!amount || amount < 10) { showToast('Minimum withdrawal is $10', 'warning'); return; }
  const balance = currentUser.balance || 0;
  if (amount > balance) { showToast('Insufficient balance', 'error'); return; }
  currentUser.balance = balance - amount;
  currentUser.withdrawn = (currentUser.withdrawn || 0) + amount;
  updateCurrentUser();
  setText('fl-balance', '$' + fmt(currentUser.balance));
  setText('fl-withdrawn', '$' + fmt(currentUser.withdrawn));
  showToast(`$${fmt(amount)} withdrawal via ${method} requested!`, 'success');
  e.target.reset();
}

function generateInvoice() {
  const el = document.getElementById('invoice-content');
  if (!el) return;
  el.innerHTML = `
    <div style="text-align:center;margin-bottom:20px">
      <h2 style="font-size:1.5rem;font-weight:800">FreelancerHub AI</h2>
      <p style="color:var(--text3)">Invoice</p>
    </div>
    <div style="display:flex;justify-content:space-between;margin-bottom:20px">
      <div><b>Billed to:</b><br>${currentUser.firstName} ${currentUser.lastName}<br>${currentUser.email}</div>
      <div style="text-align:right"><b>Invoice #:</b> INV-${Date.now().toString().slice(-6)}<br><b>Date:</b> ${new Date().toLocaleDateString()}</div>
    </div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
      <thead><tr style="background:var(--bg3)"><th style="padding:10px;text-align:left">Description</th><th style="padding:10px;text-align:right">Amount</th></tr></thead>
      <tbody>
        ${MOCK_TRANSACTIONS.filter(t => t.type === 'credit').map(t => `<tr><td style="padding:10px;border-bottom:1px solid var(--border)">${t.desc}</td><td style="padding:10px;border-bottom:1px solid var(--border);text-align:right">$${fmt(t.amount)}</td></tr>`).join('')}
      </tbody>
      <tfoot><tr><td style="padding:10px;font-weight:800">Total</td><td style="padding:10px;font-weight:800;text-align:right;color:var(--primary)">$${fmt(MOCK_TRANSACTIONS.filter(t=>t.type==='credit').reduce((a,t)=>a+t.amount,0))}</td></tr></tfoot>
    </table>`;
  openModal('invoice-modal');
}

// ============================================================
// SETTINGS
// ============================================================

function saveSettings(e, role) {
  e.preventDefault();
  const prefix = role + '-set-';
  if (role === 'fl') {
    currentUser.firstName = val(prefix + 'first') || currentUser.firstName;
    currentUser.lastName = val(prefix + 'last') || currentUser.lastName;
    currentUser.bio = val(prefix + 'bio');
    currentUser.hourlyRate = parseInt(val(prefix + 'rate')) || currentUser.hourlyRate;
    currentUser.location = val(prefix + 'location');
    currentUser.website = val(prefix + 'website');
  } else {
    currentUser.firstName = val(prefix + 'first') || currentUser.firstName;
    currentUser.lastName = val(prefix + 'last') || currentUser.lastName;
    currentUser.company = val(prefix + 'company');
    currentUser.website = val(prefix + 'website');
    currentUser.location = val(prefix + 'location');
  }
  updateCurrentUser();
  showToast('Settings saved!', 'success');
}

function updateCurrentUser() {
  localStorage.setItem('fh_session', JSON.stringify(currentUser));
  const users = getUsers();
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx > -1) { users[idx] = currentUser; saveUsers(users); }
}

// ============================================================
// CHAT SYSTEM
// ============================================================

function openChatModal() {
  renderChatList();
  openModal('chat-modal');
  if (MOCK_CHATS.length > 0) selectChat(MOCK_CHATS[0].id);
}

function renderChatList() {
  const cont = document.getElementById('chat-list');
  if (!cont) return;
  cont.innerHTML = MOCK_CHATS.map(c => `
    <div class="chat-item ${c.id === currentChatId ? 'active' : ''}" onclick="selectChat('${c.id}')">
      <div class="chat-item-avatar" style="background:${c.bg}">
        ${c.avatar}
        ${c.online ? '<div class="chat-online"></div>' : ''}
      </div>
      <div class="chat-item-info">
        <div class="chat-item-name">${c.name}</div>
        <div class="chat-item-preview">${c.preview}</div>
      </div>
      <div class="chat-item-time">${c.time}</div>
    </div>`).join('');
}

function selectChat(id) {
  currentChatId = id;
  const chat = MOCK_CHATS.find(c => c.id === id);
  if (!chat) return;
  setText('chat-user-name', chat.name);
  const av = document.getElementById('chat-user-avatar');
  if (av) { av.textContent = chat.avatar; av.style.background = chat.bg; }
  const st = document.getElementById('chat-status');
  if (st) st.innerHTML = chat.online ? '<span class="online-dot"></span> Online' : '<span style="color:var(--text4)">Offline</span>';
  renderMessages(chat.messages);
  document.querySelectorAll('.chat-item').forEach(i => i.classList.remove('active'));
  document.querySelectorAll('.chat-item').forEach(i => { if (i.querySelector('.chat-item-name')?.textContent === chat.name) i.classList.add('active'); });
}

function renderMessages(messages) {
  const cont = document.getElementById('chat-messages');
  if (!cont) return;
  cont.innerHTML = messages.map(m => `
    <div class="msg-bubble ${m.from === 'me' ? 'sent' : 'recv'}">
      <div class="msg-text">${m.text}</div>
      <div class="msg-time">${m.time}</div>
    </div>`).join('');
  cont.scrollTop = cont.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input?.value.trim();
  if (!text || !currentChatId) return;
  const chat = MOCK_CHATS.find(c => c.id === currentChatId);
  if (!chat) return;
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  chat.messages.push({ from: 'me', text, time });
  chat.preview = text;
  input.value = '';
  renderMessages(chat.messages);
  renderChatList();
  setTimeout(() => {
    const replies = ['Thanks for the message!', 'Got it, will review shortly.', 'That sounds great!', 'Let me check and get back to you.', 'Perfect, moving forward!'];
    chat.messages.push({ from: 'them', text: replies[Math.floor(Math.random() * replies.length)], time: now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) });
    renderMessages(chat.messages);
  }, 1200);
}

function sendMessageKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
}

// ============================================================
// NOTIFICATIONS
// ============================================================

let notifications = [...MOCK_NOTIFICATIONS];

function addNotification(text) {
  notifications.unshift({ icon: '🔔', text, time: 'Just now', unread: true });
  showFLNotifDot();
  showCLNotifDot();
}

function openNotifications() {
  const cont = document.getElementById('notif-list');
  if (cont) {
    cont.innerHTML = notifications.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}">
        <div class="notif-icon">${n.icon}</div>
        <div>
          <div class="notif-text">${n.text}</div>
          <div class="notif-time">${n.time}</div>
        </div>
      </div>`).join('');
    notifications.forEach(n => n.unread = false);
  }
  openModal('notif-modal');
}

// ============================================================
// PORTFOLIO / SKILLS
// ============================================================

function addPortfolioItem() {
  const title = prompt('Project title:');
  if (!title) return;
  const tech = prompt('Technologies used:');
  if (!currentUser.portfolio) currentUser.portfolio = [];
  currentUser.portfolio.push({ title, tech: tech || '', icon: '🖼️' });
  updateCurrentUser();
  renderPortfolio();
  showToast('Portfolio item added!', 'success');
}

function addSkill() {
  const skill = prompt('Enter skill name:');
  if (!skill) return;
  if (!currentUser.skills) currentUser.skills = [];
  if (!currentUser.skills.includes(skill)) {
    currentUser.skills.push(skill);
    updateCurrentUser();
    SKILL_DATA.push({ name: skill, pct: 60 + Math.floor(Math.random() * 30) });
    renderSkills();
    showToast('Skill added!', 'success');
  } else {
    showToast('Skill already exists', 'info');
  }
}

function uploadResume(e) {
  const file = e.target.files[0];
  if (file) {
    const st = document.getElementById('resume-status');
    if (st) st.textContent = `✅ ${file.name} uploaded successfully`;
    showToast('Resume uploaded!', 'success');
  }
}

// ============================================================
// SIDEBAR
// ============================================================

function toggleSidebar(id) {
  const sb = document.getElementById(id);
  if (sb) sb.classList.toggle('open');
}

// ============================================================
// CONTACT FORM
// ============================================================

function submitContact(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Message sent! We\'ll get back to you soon.', 'success');
}

// ============================================================
// CHARTS (Canvas-based, no external library)
// ============================================================

function getCanvas(id) {
  const c = document.getElementById(id);
  if (!c || c.tagName !== 'CANVAS') return null;
  const ctx = c.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = c.parentElement.getBoundingClientRect();
  const w = rect.width || 400;
  const h = parseInt(c.getAttribute('height')) || 200;
  c.width = w * dpr;
  c.height = h * dpr;
  c.style.width = w + 'px';
  c.style.height = h + 'px';
  ctx.scale(dpr, dpr);
  return { ctx, w, h };
}

function getCSSVar(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }

function drawLineChart(id, labels, data, color, label) {
  const cv = getCanvas(id);
  if (!cv) return;
  const { ctx, w, h } = cv;
  const pad = { t: 20, r: 20, b: 36, l: 50 };
  const cw = w - pad.l - pad.r;
  const ch = h - pad.t - pad.b;
  const max = Math.max(...data) * 1.15 || 1;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.06)';
  const textColor = isDark ? '#94a3b8' : '#64748b';

  ctx.clearRect(0, 0, w, h);

  const xStep = cw / (labels.length - 1);
  const pts = data.map((d, i) => ({ x: pad.l + i * xStep, y: pad.t + ch - (d / max) * ch }));

  ctx.strokeStyle = gridColor; ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + ch - (i / 4) * ch;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + cw, y); ctx.stroke();
    ctx.fillStyle = textColor; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(fmt(Math.round(max * i / 4)), pad.l - 6, y + 4);
  }

  const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ch);
  grad.addColorStop(0, color + '33'); grad.addColorStop(1, color + '00');
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
  pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(pts[pts.length - 1].x, pad.t + ch);
  ctx.lineTo(pts[0].x, pad.t + ch);
  ctx.fillStyle = grad; ctx.fill();

  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
  pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
  ctx.stroke();

  pts.forEach(p => {
    ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = isDark ? '#1e293b' : '#fff'; ctx.lineWidth = 2; ctx.stroke();
  });

  ctx.fillStyle = textColor; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'center';
  labels.forEach((l, i) => ctx.fillText(l, pad.l + i * xStep, h - 8));
}

function drawBarChart(id, labels, data, color, label) {
  const cv = getCanvas(id);
  if (!cv) return;
  const { ctx, w, h } = cv;
  const pad = { t: 20, r: 20, b: 36, l: 50 };
  const cw = w - pad.l - pad.r;
  const ch = h - pad.t - pad.b;
  const max = Math.max(...data) * 1.15 || 1;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.06)';
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const barW = (cw / labels.length) * 0.6;

  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i <= 4; i++) {
    const y = pad.t + ch - (i / 4) * ch;
    ctx.strokeStyle = gridColor; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + cw, y); ctx.stroke();
    ctx.fillStyle = textColor; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(fmt(Math.round(max * i / 4)), pad.l - 6, y + 4);
  }

  data.forEach((d, i) => {
    const x = pad.l + (i + 0.5) * (cw / labels.length) - barW / 2;
    const bh = (d / max) * ch;
    const y = pad.t + ch - bh;
    const grad = ctx.createLinearGradient(0, y, 0, y + bh);
    grad.addColorStop(0, color); grad.addColorStop(1, color + '88');
    ctx.fillStyle = grad;
    const r = 4;
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + barW - r, y);
    ctx.arcTo(x + barW, y, x + barW, y + r, r);
    ctx.lineTo(x + barW, y + bh); ctx.lineTo(x, y + bh);
    ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
    ctx.fill();
    ctx.fillStyle = textColor; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(labels[i], pad.l + (i + 0.5) * (cw / labels.length), h - 8);
  });
}

function drawDoughnut(id, labels, data, colors) {
  const cv = getCanvas(id);
  if (!cv) return;
  const { ctx, w, h } = cv;
  const cx = w * 0.38, cy = h / 2, radius = Math.min(cx, cy) * 0.72, innerR = radius * 0.58;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#e2e8f0' : '#334155';
  const total = data.reduce((a, b) => a + b, 0);

  ctx.clearRect(0, 0, w, h);
  let startAngle = -Math.PI / 2;

  data.forEach((d, i) => {
    const slice = (d / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, startAngle + slice);
    ctx.fillStyle = colors[i] || '#888';
    ctx.fill();
    startAngle += slice;
  });

  ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? '#1e293b' : '#fff'; ctx.fill();
  ctx.fillStyle = textColor; ctx.font = 'bold 16px Inter';
  ctx.textAlign = 'center'; ctx.fillText(total + '%', cx, cy + 5);

  const legX = cx + radius + 20, legY = h / 2 - (labels.length * 18) / 2;
  labels.forEach((l, i) => {
    ctx.fillStyle = colors[i]; ctx.fillRect(legX, legY + i * 22, 12, 12);
    ctx.fillStyle = textColor; ctx.font = '12px Inter'; ctx.textAlign = 'left';
    ctx.fillText(`${l} (${data[i]}%)`, legX + 18, legY + i * 22 + 10);
  });
}

function drawRadarOrBar(id, skillData) {
  drawBarChart(id, skillData.map(s => s.name), skillData.map(s => s.pct), '#2563eb', 'Proficiency');
}

// ============================================================
// HELPERS
// ============================================================

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setVal(id, v) {
  const el = document.getElementById(id);
  if (el) el.value = v;
}

function val(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function setAvatar(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function updateStat(id, v) { setText(id, v); }

function fmt(n) {
  if (n === undefined || n === null) return '0';
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return n.toLocaleString();
  return String(n);
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast ${type} show`;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 3500);
}
