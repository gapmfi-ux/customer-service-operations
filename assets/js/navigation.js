(() => {
  const content = document.getElementById('pageContent');
  const crumb = document.getElementById('breadcrumbPage');
  const sidebar = document.getElementById('sidebar');

  const pages = {
    dashboard: [
      `<div class="stat-grid">
        <article class="stat-card"><div class="stat-top">Total Complaints</div><strong>—</strong><small>Awaiting backend data</small></article>
        <article class="stat-card"><div class="stat-top">Inactive Accounts</div><strong>1,832</strong><small>Imported source report count</small></article>
        <article class="stat-card"><div class="stat-top">Sales Plan</div><strong>—</strong><small>Targets will appear here</small></article>
        <article class="stat-card"><div class="stat-top">Pending Follow-ups</div><strong>—</strong><small>Awaiting callback records</small></article>
      </div>
      <div class="dashboard-grid">
        <article class="panel">
          <h2>Department Activities</h2>
          <div class="empty-state"><strong>No activity to display yet</strong><p>Activity records will appear when the backend is connected.</p></div>
        </article>
        <article class="panel shortcuts-panel">
          <h2>Quick access</h2>
          <button class="shortcut" data-page="complaints">Customer Complaints ›</button>
          <button class="shortcut" data-page="dormant">Dormant Accounts ›</button>
          <button class="shortcut" data-page="sales">Sales Plan ›</button>
        </article>
      </div>`
    ],
    complaints: [
      `<div class="module-placeholder">
        <span class="module-badge">Module foundation</span>
        <h2>Customer Complaints</h2>
        <p>Complaint registration, assignment, status tracking, escalation and resolution history will be developed here.</p>
      </div>`
    ],
    dormant: [
      `<div class="module-placeholder">
        <span class="module-badge">Next module to develop</span>
        <h2>Dormant Accounts</h2>
        <p>This module will contain the Dormant dashboard and Inactive Register, including Total Inactive, Total Dormant, Reactivated, callback status and inactivity category summaries.</p>
      </div>`
    ],
    sales: [
      `<div class="module-placeholder">
        <span class="module-badge">Module foundation</span>
        <h2>Sales Plan</h2>
        <p>Sales targets, staff allocations, activity tracking and performance monitoring will be developed here.</p>
      </div>`
    ],
    reports: [
      `<div class="module-placeholder">
        <span class="module-badge">Module foundation</span>
        <h2>Reports</h2>
        <p>Consolidated complaints, dormant account, callback and sales performance reports will be developed here.</p>
      </div>`
    ],
    settings: [
      `<div class="module-placeholder">
        <span class="module-badge">Module foundation</span>
        <h2>Settings</h2>
        <p>System configuration and department preferences will be developed here. Login is intentionally excluded at this stage.</p>
      </div>`
    ]
  };

  function show(key) {
    const contentHtml = pages[key] || pages.dashboard;
    crumb.textContent = key === 'dashboard' ? 'Dashboard' : key.charAt(0).toUpperCase() + key.slice(1);
    content.innerHTML = contentHtml[0];

    document.querySelectorAll('.nav-item').forEach(button => {
      button.classList.toggle('active', button.dataset.page === key);
    });

    sidebar.classList.remove('open');
    content.querySelectorAll('[data-page]').forEach(button => {
      button.addEventListener('click', () => show(button.dataset.page));
    });
  }

  document.querySelectorAll('.nav-item').forEach(button => {
    button.addEventListener('click', () => show(button.dataset.page));
  });

  document.getElementById('mobileMenu').addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  window.showCustomerServicePage = show;
})();
