
const COMPANY_COLORS = ['#6c63ff','#ff6584','#43e97b','#ffc107','#00b4d8','#f72585','#4cc9f0','#fb5607'];

const jobs = [
  {
    id: 1, company: 'Stripe', position: 'Senior Frontend Engineer',
    location: 'San Francisco, CA', type: 'Full-time', salary: '$145,000/yr',
    description: 'Build and maintain robust payment UI components used by millions of developers worldwide. Deep focus on performance and DX.',
//     status: null
  },
  {
    id: 2, company: 'Notion', position: 'Product Designer',
    location: 'Remote', type: 'Full-time', salary: '$120,000/yr',
    description: 'Shape the future of productivity software by designing elegant, user-centric interfaces for Notion\'s core features and new product lines.',
    status: null
  },
  {
    id: 3, company: 'Vercel', position: 'DevRel Engineer',
    location: 'Remote', type: 'Contract', salary: '$95,000/yr',
    description: 'Create technical content, run workshops, and help developers deploy faster with Vercel\'s edge network and CI/CD platform.',
    status: null
  },
  {
    id: 4, company: 'Linear', position: 'Backend Engineer',
    location: 'New York, NY', type: 'Full-time', salary: '$135,000/yr',
    description: 'Design highly scalable APIs powering Linear\'s real-time project management platform for high-growth engineering teams.',
    status: null
  },
  {
    id: 5, company: 'Figma', position: 'Software Engineer – Runtime',
    location: 'San Francisco, CA', type: 'Full-time', salary: '$160,000/yr',
    description: 'Work on Figma\'s rendering engine written in C++ and WebAssembly, pushing the boundaries of browser-based design tools.',
    status: null
  },
  {
    id: 6, company: 'Loom', position: 'Growth Engineer',
    location: 'Remote', type: 'Part-time', salary: '$80,000/yr',
    description: 'Run A/B experiments on activation funnels, analyze user behavior data, and ship features that move key growth metrics.',
    status: null
  },
  {
    id: 7, company: 'Supabase', position: 'Full Stack Developer',
    location: 'Singapore', type: 'Full-time', salary: '$110,000/yr',
    description: 'Contribute to the open-source Firebase alternative — building auth, storage, and realtime database features loved by developers globally.',
    status: null
  },
  {
    id: 8, company: 'PlanetScale', position: 'Site Reliability Engineer',
    location: 'Austin, TX', type: 'Full-time', salary: '$130,000/yr',
    description: 'Ensure 99.99% uptime for a globally distributed, serverless MySQL platform serving high-traffic production workloads.',
    status: null
  }
];

let activeTab = 'all';

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
}

function getColor(id) {
  return COMPANY_COLORS[(id - 1) % COMPANY_COLORS.length];
}

function updateCounts() {
  const interviewJobs = jobs.filter(j => j.status === 'interview');
  const rejectedJobs = jobs.filter(j => j.status === 'rejected');
  const pendingJobs = jobs.filter(j => j.status === null);

  document.getElementById('totalCount').textContent = jobs.length;
  document.getElementById('interviewCount').textContent = interviewJobs.length;
  document.getElementById('rejectedCount').textContent = rejectedJobs.length;
  document.getElementById('pendingCount').textContent = pendingJobs.length;

  document.getElementById('allTabCount').textContent = jobs.length;
  document.getElementById('interviewTabCount').textContent = interviewJobs.length;
  document.getElementById('rejectedTabCount').textContent = rejectedJobs.length;

  const tabJobs = activeTab === 'all' ? jobs : jobs.filter(j => j.status === activeTab);
  document.getElementById('sectionCount').textContent = tabJobs.length + ' jobs';
}

function createCard(job) {
  const card = document.createElement('div');
  card.className = 'job-card' + (job.status ? ` ${job.status}-status` : '');
  card.id = `card-${job.id}`;

  const color = getColor(job.id);

  card.innerHTML = `
    <div class="card-top">
      <div class="company-logo" style="background:${color}22; color:${color}; border: 1.5px solid ${color}44;">${getInitials(job.company)}</div>
      <div class="card-actions">
        ${job.status ? `<span class="status-badge ${job.status}">${job.status === 'interview' ? '✦ Interview' : '✕ Rejected'}</span>` : ''}
        <button class="delete-btn" onclick="deleteCard(${job.id})" title="Remove">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="13" height="13">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="card-info">
      <div class="job-position">${job.position}</div>
      <div class="company-name">${job.company}</div>
      <div class="card-meta">
        <span class="meta-tag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${job.location}
        </span>
        <span class="meta-tag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
          ${job.type}
        </span>
        <span class="salary-tag">💰 ${job.salary}</span>
      </div>
      <div class="card-desc">${job.description}</div>
      <div class="card-buttons">
        <button class="btn btn-interview ${job.status === 'interview' ? 'active' : ''}" onclick="setStatus(${job.id}, 'interview')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><polyline points="20 6 9 17 4 12"/></svg>
          Interview
        </button>
        <button class="btn btn-rejected ${job.status === 'rejected' ? 'active' : ''}" onclick="setStatus(${job.id}, 'rejected')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          Rejected
        </button>
      </div>
    </div>
  `;
  return card;
}

function emptyState(tab) {
  const messages = {
    interview: { icon: '📋', title: 'No interviews yet', sub: 'Mark a job as Interview to see it here.' },
    rejected: { icon: '🚫', title: 'No rejections yet', sub: 'Jobs marked as Rejected will appear here.' }
  };
  const m = messages[tab];
  const div = document.createElement('div');
  div.className = 'empty-state';
  div.innerHTML = `<div class="empty-icon">${m.icon}</div><div class="empty-title">${m.title}</div><div class="empty-sub">${m.sub}</div>`;
  return div;
}

function render() {
  const container = document.getElementById('cardsContainer');
  container.innerHTML = '';

  let filtered;
  if (activeTab === 'all') {
    filtered = [...jobs];
  } else {
    filtered = jobs.filter(j => j.status === activeTab);
  }

  if (filtered.length === 0 && activeTab !== 'all') {
    container.appendChild(emptyState(activeTab));
  } else {
    filtered.forEach(job => container.appendChild(createCard(job)));
  }

  updateCounts();
}

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach((btn, i) => {
    btn.classList.toggle('active', ['all','interview','rejected'][i] === tab);
  });
  render();
}

function setStatus(id, status) {
  const job = jobs.find(j => j.id === id);
  if (!job) return;
  // Toggle off if same status clicked
  job.status = job.status === status ? null : status;
  render();
}

function deleteCard(id) {
  const idx = jobs.findIndex(j => j.id === id);
  if (idx !== -1) jobs.splice(idx, 1);
  render();
}

// Initial render
render();