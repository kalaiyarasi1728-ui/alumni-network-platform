/* ==========================================================================
   AURORA ALUMNI NETWORK — Job & Internship Board
   ========================================================================== */

function initJobsPage() {
  const grid = document.getElementById('jobs-grid');
  if (!grid) return;

  const searchEl = document.getElementById('job-search');
  const locEl = document.getElementById('job-location');
  const typeEl = document.getElementById('job-type');
  const countEl = document.getElementById('job-count');
  const postBtn = document.getElementById('post-job-btn');
  const session = DB.getSession();

  const render = () => {
    const q = (searchEl?.value || '').trim().toLowerCase();
    const loc = locEl?.value || '';
    const type = typeEl?.value || '';
    const appliedIds = new Set(DB.getApplications().filter((a) => !session || a.applicantEmail === session.email).map((a) => a.jobId));

    const jobs = DB.getJobs().filter((j) => {
      if (q && !(j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || (j.skills || []).join(' ').toLowerCase().includes(q))) return false;
      if (loc && j.location !== loc) return false;
      if (type && j.type !== type) return false;
      return true;
    });

    if (countEl) countEl.textContent = `Showing ${jobs.length} open role${jobs.length === 1 ? '' : 's'}`;

    if (jobs.length === 0) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-icon">${ANP_ICONS.briefcase}</div><h3>No matching roles found</h3><p class="text-muted mt-1">Adjust your filters or check back for new alumni referrals.</p></div>`;
      return;
    }

    grid.innerHTML = jobs.map((j) => {
      const mono = j.company.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
      const applied = appliedIds.has(j.id);
      return `
        <article class="card card-hover job-card">
          <div class="job-head">
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <div class="company-monogram">${esc(mono)}</div>
              <div>
                <h3 style="font-size:16.5px;margin-bottom:2px;">${esc(j.title)}</h3>
                <div style="font-size:13.5px;font-weight:600;color:var(--primary);">${esc(j.company)}</div>
              </div>
            </div>
            <span class="badge badge-blue">${esc(j.type)}</span>
          </div>
          <div class="alumni-meta-list" style="margin-top:4px;">
            <div class="alumni-meta-item">${ANP_ICONS.mapPin} <span>${esc(j.location)}</span> &middot; <strong style="color:var(--text);">${esc(j.salary)}</strong></div>
            <div class="alumni-meta-item">${ANP_ICONS.calendar} <span>Posted ${esc(fmtDate(j.postedDate))} by ${esc(j.postedBy)}</span></div>
          </div>
          <p class="text-muted" style="font-size:13.5px;margin-bottom:14px;">${esc(j.description)}</p>
          <div class="chip-row" style="margin-bottom:16px;">
            ${(j.skills || []).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join('')}
          </div>
          <div class="alumni-card-foot">
            <span class="text-muted" style="font-size:12px;">Alumni Referral Role</span>
            ${
              applied
                ? `<span class="badge badge-success">${ANP_ICONS.check} Applied</span>`
                : `<button type="button" class="btn btn-primary btn-sm" data-apply="${esc(j.id)}">Apply Now</button>`
            }
          </div>
        </article>`;
    }).join('');

    grid.querySelectorAll('[data-apply]').forEach((btn) => {
      btn.addEventListener('click', () => openApplyModal(btn.dataset.apply));
    });
  };

  const openApplyModal = (jobId) => {
    const job = DB.getJobs().find((j) => j.id === jobId);
    if (!job) return;
    openModal(
      `Apply: ${job.title}`,
      `<p class="text-muted mb-2" style="font-size:13.5px;">${esc(job.company)} &middot; ${esc(job.location)} &middot; ${esc(job.salary)}</p>
       <form id="apply-form" class="form-grid" style="grid-template-columns:1fr;">
         <div class="form-group"><label class="form-label" for="app-name">Full Name *</label><input id="app-name" class="input" value="${esc(session?.name || '')}" required /></div>
         <div class="form-group"><label class="form-label" for="app-email">Email *</label><input id="app-email" type="email" class="input" value="${esc(session?.email || '')}" required /></div>
         <div class="form-group"><label class="form-label" for="app-link">Portfolio / Resume Link *</label><input id="app-link" type="url" class="input" placeholder="https://linkedin.com/in/your-profile" required /></div>
         <div class="form-group"><label class="form-label" for="app-note">Short Cover Note</label><textarea id="app-note" class="textarea" placeholder="Why are you excited about this role?"></textarea></div>
         <div class="notice-bar">Simulated application only — saved locally in LocalStorage (no real resume upload).</div>
         <button type="submit" class="btn btn-primary btn-block">Submit Application</button>
       </form>`
    );

    document.getElementById('apply-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('app-name').value.trim();
      const email = document.getElementById('app-email').value.trim().toLowerCase();
      const link = document.getElementById('app-link').value.trim();
      const apps = DB.getApplications();
      apps.unshift({ id: uid('app'), jobId, jobTitle: job.title, company: job.company, applicantName: name, applicantEmail: email, link, submittedAt: new Date().toISOString().slice(0, 10), status: 'Submitted' });
      DB.write(ANP_KEYS.APPLICATIONS, apps);
      logSimulatedEmail(email, `Application Received: ${job.title}`, `Hi ${name}, your simulated referral application to ${job.company} has been recorded.`);
      closeModal();
      showToast(`Application submitted to ${job.company}!`, 'success');
      render();
    });
  };

  postBtn?.addEventListener('click', () => {
    openModal(
      'Post a Job or Internship',
      `<form id="post-job-form" class="form-grid">
        <div class="form-group full"><label class="form-label" for="pj-title">Job Title *</label><input id="pj-title" class="input" required placeholder="e.g., Full Stack Developer" /></div>
        <div class="form-group"><label class="form-label" for="pj-company">Company *</label><input id="pj-company" class="input" required placeholder="Company name" /></div>
        <div class="form-group"><label class="form-label" for="pj-loc">Location *</label><select id="pj-loc" class="select"><option>Bangalore</option><option>Chennai</option><option>Hyderabad</option><option>Mumbai</option><option>Delhi</option><option>Remote</option></select></div>
        <div class="form-group"><label class="form-label" for="pj-type">Type</label><select id="pj-type" class="select"><option>Full-Time</option><option>Internship</option><option>Fellowship</option><option>Contract</option></select></div>
        <div class="form-group"><label class="form-label" for="pj-salary">Salary Range *</label><input id="pj-salary" class="input" required placeholder="e.g., ₹12 – ₹18 LPA" /></div>
        <div class="form-group full"><label class="form-label" for="pj-skills">Skills (comma separated) *</label><input id="pj-skills" class="input" required placeholder="JavaScript, SQL, React" /></div>
        <div class="form-group full"><label class="form-label" for="pj-desc">Job Description *</label><textarea id="pj-desc" class="textarea" required></textarea></div>
        <div class="full"><button type="submit" class="btn btn-primary btn-block">Publish Opportunity</button></div>
      </form>`
    );

    document.getElementById('post-job-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const jobs = DB.getJobs();
      jobs.unshift({
        id: uid('job'),
        title: document.getElementById('pj-title').value.trim(),
        company: document.getElementById('pj-company').value.trim(),
        location: document.getElementById('pj-loc').value,
        type: document.getElementById('pj-type').value,
        salary: document.getElementById('pj-salary').value.trim(),
        skills: document.getElementById('pj-skills').value.split(',').map((s) => s.trim()).filter(Boolean),
        description: document.getElementById('pj-desc').value.trim(),
        postedBy: session ? `${session.name} (${session.gradYear})` : 'Alumni Member',
        postedDate: new Date().toISOString().slice(0, 10)
      });
      DB.write(ANP_KEYS.JOBS, jobs);
      closeModal();
      showToast('Job opportunity published to the board!', 'success');
      render();
    });
  });

  [searchEl, locEl, typeEl].forEach((el) => {
    if (!el) return;
    el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', render);
  });

  render();
}
