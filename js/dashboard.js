/* ==========================================================================
   AURORA ALUMNI NETWORK — Admin Dashboard, Charts, CRUD & CSV Reports
   Uses pure HTML5 Canvas charts (zero external CDN dependency).
   ========================================================================== */

let activeDashTab = 'overview';

function drawBarChart(canvasId, labels, values, color = '#0EA5E9') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = Math.max(260, rect.width || 440);
  const h = 240;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? '#1e293b' : '#e2e8f0';

  ctx.clearRect(0, 0, w, h);
  const pad = { top: 24, right: 20, bottom: 44, left: 38 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const maxVal = Math.max(...values, 1);

  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.font = '11px Inter, sans-serif';
  ctx.fillStyle = textColor;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
    const tickVal = Math.round(maxVal * (1 - i / 4));
    ctx.textAlign = 'right';
    ctx.fillText(String(tickVal), pad.left - 8, y + 4);
  }

  const slotW = plotW / Math.max(1, labels.length);
  const barW = Math.min(54, slotW * 0.56);

  labels.forEach((lbl, idx) => {
    const val = values[idx];
    const barH = (val / maxVal) * plotH;
    const x = pad.left + slotW * idx + (slotW - barW) / 2;
    const y = pad.top + plotH - barH;

    ctx.fillStyle = color;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, barW, Math.max(2, barH), [6, 6, 0, 0]);
    else ctx.rect(x, y, barW, Math.max(2, barH));
    ctx.fill();

    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillText(String(val), x + barW / 2, y - 6);

    ctx.font = '11px Inter, sans-serif';
    const short = lbl.length > 12 ? lbl.slice(0, 11) + '…' : lbl;
    ctx.fillText(short, x + barW / 2, h - 18);
  });
}

function drawDonutChart(canvasId, labels, values, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = Math.max(260, rect.width || 440);
  const h = 240;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#e2e8f0' : '#0f172a';
  const mutedColor = isDark ? '#94a3b8' : '#64748b';
  const total = Math.max(1, values.reduce((a, b) => a + b, 0));

  const cx = Math.min(115, w * 0.28);
  const cy = h / 2;
  const r = Math.min(82, cx - 18);
  let angle = -Math.PI / 2;

  values.forEach((v, i) => {
    const slice = (v / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, angle, angle + slice);
    ctx.arc(cx, cy, r * 0.56, angle + slice, angle, true);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    angle += slice;
  });

  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.font = 'bold 22px Plus Jakarta Sans, sans-serif';
  ctx.fillText(String(values.reduce((a, b) => a + b, 0)), cx, cy + 2);
  ctx.fillStyle = mutedColor;
  ctx.font = '11px Inter, sans-serif';
  ctx.fillText('Total', cx, cy + 20);

  // Legend
  const lx = cx + r + 28;
  ctx.textAlign = 'left';
  labels.forEach((lbl, i) => {
    const ly = 56 + i * 32;
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(lx, ly - 10, 12, 12);
    ctx.fillStyle = textColor;
    ctx.font = '600 12px Inter, sans-serif';
    ctx.fillText(lbl, lx + 20, ly);
    ctx.fillStyle = mutedColor;
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText(`${values[i]} (${Math.round((values[i] / total) * 100)}%)`, lx + 20, ly + 13);
  });
}

function renderDashboardCharts() {
  const alumni = DB.getAlumni();
  const batches = ['2010–2015', '2016–2020', '2021–2025'];
  const batchCounts = batches.map((b) => alumni.filter((a) => (a.batch || getBatchBucket(a.gradYear)) === b).length);
  drawBarChart('chart-batches', batches, batchCounts, '#0EA5E9');

  const profs = ['Software Engineer', 'Data Scientist', 'Entrepreneur', 'Academician', 'Healthcare Professional'];
  const profCounts = profs.map((p) => alumni.filter((a) => a.profession === p).length);
  drawDonutChart('chart-professions', ['Software', 'Data Sci.', 'Founders', 'Academic', 'Health'], profCounts, ['#0EA5E9', '#0F172A', '#38BDF8', '#059669', '#F59E0B']);
}

function initDashboardPage() {
  const mount = document.getElementById('dash-panels');
  if (!mount) return;

  const session = DB.getSession();
  const roleBanner = document.getElementById('dash-role-banner');
  if (roleBanner) {
    roleBanner.innerHTML = session?.role === 'Admin'
      ? `<span class="badge badge-success">Signed in as Admin: ${esc(session.name)}</span>`
      : `<div class="notice-bar" style="margin:0;">Demo Preview Mode — <a href="login.html?next=dashboard.html" style="font-weight:700;text-decoration:underline;">Sign in as Admin</a> (<code>admin@auroraalumni.edu</code> / <code>Admin@123</code>) for full administrative context.</div>`;
  }

  const updateCounts = () => {
    const map = {
      alumni: DB.getAlumni().length,
      events: DB.getEvents().length,
      jobs: DB.getJobs().length,
      mentorship: DB.getMentorRequests().length,
      campaigns: DB.getCampaigns().length,
      announcements: DB.getAnnouncements().length,
      emails: DB.getEmails().length
    };
    Object.entries(map).forEach(([k, v]) => {
      const el = document.getElementById(`cnt-${k}`);
      if (el) el.textContent = String(v);
    });
  };

  const renderOverview = () => {
    const alumni = DB.getAlumni();
    const students = DB.getUsers().filter((u) => u.role === 'Student').length + 420; // fictional cohort baseline
    const events = DB.getEvents();
    const jobs = DB.getJobs();
    const reqs = DB.getMentorRequests();
    const campaigns = DB.getCampaigns();
    const totalRaised = campaigns.reduce((s, c) => s + (Number(c.raised) || 0), 0);

    document.getElementById('dash-kpis').innerHTML = `
      <div class="kpi-card"><div><div class="kpi-label">Total Alumni</div><div class="kpi-val">${alumni.length}</div><div class="kpi-sub">Active verified directory</div></div><div class="stat-icon">${ANP_ICONS.users}</div></div>
      <div class="kpi-card"><div><div class="kpi-label">Registered Students</div><div class="kpi-val">${students}</div><div class="kpi-sub">Includes demo student cohort</div></div><div class="stat-icon">${ANP_ICONS.gradCap}</div></div>
      <div class="kpi-card"><div><div class="kpi-label">Total Events</div><div class="kpi-val">${events.length}</div><div class="kpi-sub">${(() => { const n = events.reduce((s, e) => s + (e.rsvps || []).length, 0); return `${n} total ${n === 1 ? 'RSVP' : 'RSVPs'}`; })()}</div></div><div class="stat-icon">${ANP_ICONS.calendar}</div></div>
      <div class="kpi-card"><div><div class="kpi-label">Job Postings</div><div class="kpi-val">${jobs.length}</div><div class="kpi-sub">${(() => { const n = DB.getApplications().length; return `${n} ${n === 1 ? 'application' : 'applications'}`; })()}</div></div><div class="stat-icon">${ANP_ICONS.briefcase}</div></div>
      <div class="kpi-card"><div><div class="kpi-label">Mentorship Requests</div><div class="kpi-val">${reqs.length}</div><div class="kpi-sub">${reqs.filter((r) => r.status === 'Pending').length} pending review</div></div><div class="stat-icon">${ANP_ICONS.award}</div></div>
      <div class="kpi-card"><div><div class="kpi-label">Fundraising Raised</div><div class="kpi-val">₹${(totalRaised / 100000).toFixed(1)}L</div><div class="kpi-sub">${campaigns.length} active campaigns</div></div><div class="stat-icon">${ANP_ICONS.heart}</div></div>
    `;
    setTimeout(renderDashboardCharts, 30);
  };

  const renderAlumniTable = () => {
    const list = DB.getAlumni();
    document.getElementById('dash-alumni-body').innerHTML = list.map((a) => `
      <tr>
        <td><div class="table-user"><img src="${esc(a.photo)}" alt="" class="table-avatar"/><div><strong>${esc(a.name)}</strong><br/><span class="text-muted" style="font-size:12px;">${esc(a.email)}</span></div></div></td>
        <td>${esc(a.batch || getBatchBucket(a.gradYear))}</td>
        <td>${esc(a.branch)}</td>
        <td>${esc(a.company)}</td>
        <td>${esc(a.location)}</td>
        <td>
          <div class="flex-gap" style="gap:6px;">
            <a href="profile.html?id=${encodeURIComponent(a.id)}" class="btn btn-outline btn-sm">View</a>
            <button type="button" class="btn btn-danger-outline btn-sm" data-del-alumni="${esc(a.id)}">${ANP_ICONS.trash}</button>
          </div>
        </td>
      </tr>`).join('');
    document.querySelectorAll('[data-del-alumni]').forEach((b) => {
      b.addEventListener('click', () => {
        DB.write(ANP_KEYS.ALUMNI, DB.getAlumni().filter((x) => x.id !== b.dataset.delAlumni));
        showToast('Alumni record removed.');
        refreshAll();
      });
    });
  };

  const renderEventsTable = () => {
    document.getElementById('dash-events-body').innerHTML = DB.getEvents().map((ev) => `
      <tr>
        <td><strong>${esc(ev.title)}</strong><br/><span class="text-muted" style="font-size:12px;">${esc(ev.location)}</span></td>
        <td class="tabular">${esc(fmtDate(ev.date))}</td>
        <td><span class="badge badge-blue">${esc(ev.mode)}</span></td>
        <td class="tabular">${(ev.rsvps || []).length} / ${ev.capacity || 200}</td>
        <td>
          <div class="flex-gap" style="gap:6px;">
            <button type="button" class="btn btn-outline btn-sm" data-edit-evt="${esc(ev.id)}">${ANP_ICONS.edit}</button>
            <button type="button" class="btn btn-danger-outline btn-sm" data-del-evt="${esc(ev.id)}">${ANP_ICONS.trash}</button>
          </div>
        </td>
      </tr>`).join('');

    document.querySelectorAll('[data-del-evt]').forEach((b) => {
      b.addEventListener('click', () => {
        DB.write(ANP_KEYS.EVENTS, DB.getEvents().filter((x) => x.id !== b.dataset.delEvt));
        showToast('Event deleted.');
        refreshAll();
      });
    });
    document.querySelectorAll('[data-edit-evt]').forEach((b) => {
      b.addEventListener('click', () => openEventFormModal(b.dataset.editEvt));
    });
  };

  const openEventFormModal = (eventId = null) => {
    const existing = eventId ? DB.getEvents().find((e) => e.id === eventId) : null;
    openModal(
      existing ? 'Edit Event' : 'Add New Event',
      `<form id="dash-evt-form" class="form-grid">
         <div class="form-group full"><label class="form-label">Title *</label><input id="de-title" class="input" required value="${esc(existing?.title || '')}" /></div>
         <div class="form-group"><label class="form-label">Category</label><select id="de-cat" class="select">${['Reunion','Career','Networking','Webinar','Entrepreneurship'].map((c) => `<option ${c === existing?.category ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
         <div class="form-group"><label class="form-label">Mode</label><select id="de-mode" class="select">${['In-Person','Hybrid','Virtual'].map((m) => `<option ${m === existing?.mode ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
         <div class="form-group"><label class="form-label">Date *</label><input id="de-date" type="date" class="input" required value="${esc(existing?.date || '2027-04-15')}" /></div>
         <div class="form-group"><label class="form-label">Time *</label><input id="de-time" class="input" required value="${esc(existing?.time || '05:00 PM – 07:00 PM')}" /></div>
         <div class="form-group"><label class="form-label">Location *</label><input id="de-loc" class="input" required value="${esc(existing?.location || '')}" /></div>
         <div class="form-group"><label class="form-label">Capacity</label><input id="de-cap" type="number" class="input" value="${esc(existing?.capacity || 200)}" /></div>
         <div class="form-group full"><label class="form-label">Description *</label><textarea id="de-desc" class="textarea" required>${esc(existing?.description || '')}</textarea></div>
         <div class="full"><button type="submit" class="btn btn-primary btn-block">${existing ? 'Save Changes' : 'Create Event'}</button></div>
       </form>`
    );

    document.getElementById('dash-evt-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const events = DB.getEvents();
      const payload = {
        title: document.getElementById('de-title').value.trim(),
        category: document.getElementById('de-cat').value,
        mode: document.getElementById('de-mode').value,
        date: document.getElementById('de-date').value,
        time: document.getElementById('de-time').value.trim(),
        location: document.getElementById('de-loc').value.trim(),
        capacity: Number(document.getElementById('de-cap').value) || 200,
        description: document.getElementById('de-desc').value.trim()
      };
      if (existing) {
        const idx = events.findIndex((x) => x.id === existing.id);
        if (idx !== -1) events[idx] = { ...events[idx], ...payload };
        showToast('Event updated!', 'success');
      } else {
        events.unshift({ id: uid('evt'), ...payload, image: 'assets/images/event-conference.jpg', rsvps: [] });
        showToast('Event created!', 'success');
      }
      DB.write(ANP_KEYS.EVENTS, events);
      closeModal();
      refreshAll();
    });
  };

  const renderJobsTable = () => {
    document.getElementById('dash-jobs-body').innerHTML = DB.getJobs().map((j) => `
      <tr>
        <td><strong>${esc(j.title)}</strong><br/><span class="text-muted" style="font-size:12px;">${esc(j.company)}</span></td>
        <td><span class="badge badge-blue">${esc(j.type)}</span></td>
        <td>${esc(j.location)}</td>
        <td class="tabular">${esc(j.salary)}</td>
        <td><button type="button" class="btn btn-danger-outline btn-sm" data-del-job="${esc(j.id)}">${ANP_ICONS.trash}</button></td>
      </tr>`).join('');
    document.querySelectorAll('[data-del-job]').forEach((b) => {
      b.addEventListener('click', () => {
        DB.write(ANP_KEYS.JOBS, DB.getJobs().filter((x) => x.id !== b.dataset.delJob));
        showToast('Job posting removed.');
        refreshAll();
      });
    });
  };

  const renderMentorshipTable = () => {
    document.getElementById('dash-mentor-body').innerHTML = DB.getMentorRequests().map((r) => `
      <tr>
        <td><strong>${esc(r.studentName)}</strong></td>
        <td>${esc(r.mentorName)}</td>
        <td>${esc(r.topic)}</td>
        <td><span class="badge ${r.status === 'Accepted' ? 'badge-success' : r.status === 'Completed' ? 'badge-blue' : r.status === 'Declined' ? 'badge-danger' : 'badge-warning'}">${esc(r.status)}</span></td>
        <td>
          <select class="select" style="height:32px;width:130px;font-size:12.5px;" data-dash-req="${esc(r.id)}">
            ${['Pending','Accepted','Completed','Declined'].map((s) => `<option ${s === r.status ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>`).join('');
    document.querySelectorAll('[data-dash-req]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const list = DB.getMentorRequests();
        const item = list.find((x) => x.id === sel.dataset.dashReq);
        if (item) {
          item.status = sel.value;
          DB.write(ANP_KEYS.MENTOR_REQUESTS, list);
          showToast(`Status updated to ${sel.value}.`, 'success');
          renderOverview();
        }
      });
    });
  };

  const renderCampaignsTable = () => {
    document.getElementById('dash-camp-body').innerHTML = DB.getCampaigns().map((c) => {
      const pct = Math.min(100, Math.round((c.raised / Math.max(1, c.target)) * 100));
      return `
        <tr>
          <td><strong>${esc(c.title)}</strong><br/><span class="text-muted" style="font-size:12px;">${esc(c.category)}</span></td>
          <td class="tabular">${fmtINR(c.target)}</td>
          <td class="tabular" style="color:var(--success);font-weight:700;">${fmtINR(c.raised)} (${pct}%)</td>
          <td class="tabular">${c.donors}</td>
          <td><button type="button" class="btn btn-danger-outline btn-sm" data-del-camp="${esc(c.id)}">${ANP_ICONS.trash}</button></td>
        </tr>`;
    }).join('');
    document.querySelectorAll('[data-del-camp]').forEach((b) => {
      b.addEventListener('click', () => {
        DB.write(ANP_KEYS.CAMPAIGNS, DB.getCampaigns().filter((x) => x.id !== b.dataset.delCamp));
        showToast('Campaign deleted.');
        refreshAll();
      });
    });
  };

  const renderAnnouncementsTable = () => {
    document.getElementById('dash-ann-body').innerHTML = DB.getAnnouncements().map((a) => `
      <tr>
        <td><strong>${esc(a.title)}</strong><br/><span class="text-muted" style="font-size:12px;">${esc(a.body)}</span></td>
        <td><span class="badge badge-blue">${esc(a.category)}</span></td>
        <td class="tabular">${esc(fmtDate(a.date))}</td>
        <td><button type="button" class="btn btn-danger-outline btn-sm" data-del-ann="${esc(a.id)}">${ANP_ICONS.trash}</button></td>
      </tr>`).join('');
    document.querySelectorAll('[data-del-ann]').forEach((b) => {
      b.addEventListener('click', () => {
        DB.write(ANP_KEYS.ANNOUNCEMENTS, DB.getAnnouncements().filter((x) => x.id !== b.dataset.delAnn));
        showToast('Announcement deleted.');
        refreshAll();
      });
    });
  };

  const renderEmailLog = () => {
    const logs = DB.getEmails();
    document.getElementById('dash-email-body').innerHTML = logs.length === 0
      ? `<tr><td colspan="4" class="text-center text-muted" style="padding:28px;">No simulated emails logged yet. RSVP to an event, apply to a job, or make a demo donation!</td></tr>`
      : logs.map((m) => `<tr><td><code>${esc(m.to)}</code></td><td><strong>${esc(m.subject)}</strong></td><td class="text-muted">${esc(m.body)}</td><td class="tabular">${esc(m.sentAt)}</td></tr>`).join('');
  };

  const refreshAll = () => {
    updateCounts();
    renderOverview();
    renderAlumniTable();
    renderEventsTable();
    renderJobsTable();
    renderMentorshipTable();
    renderCampaignsTable();
    renderAnnouncementsTable();
    renderEmailLog();
  };

  // Sidebar tab switching
  document.querySelectorAll('[data-dash-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDashTab = btn.dataset.dashTab;
      document.querySelectorAll('[data-dash-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.dash-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${activeDashTab}`));
      if (activeDashTab === 'overview') setTimeout(renderDashboardCharts, 30);
    });
  });

  // Add buttons
  document.getElementById('dash-add-event')?.addEventListener('click', () => openEventFormModal(null));

  document.getElementById('dash-add-ann')?.addEventListener('click', () => {
    openModal(
      'Publish Announcement',
      `<form id="ann-form" class="form-grid" style="grid-template-columns:1fr;">
         <div class="form-group"><label class="form-label">Headline *</label><input id="af-title" class="input" required /></div>
         <div class="form-group"><label class="form-label">Category</label><select id="af-cat" class="select"><option>Events</option><option>Spotlight</option><option>Fundraising</option><option>Mentorship</option><option>Careers</option></select></div>
         <div class="form-group"><label class="form-label">Message *</label><textarea id="af-body" class="textarea" required></textarea></div>
         <button type="submit" class="btn btn-primary btn-block">Publish</button>
       </form>`
    );
    document.getElementById('ann-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const list = DB.getAnnouncements();
      list.unshift({ id: uid('ann'), title: document.getElementById('af-title').value.trim(), category: document.getElementById('af-cat').value, body: document.getElementById('af-body').value.trim(), date: new Date().toISOString().slice(0, 10) });
      DB.write(ANP_KEYS.ANNOUNCEMENTS, list);
      closeModal();
      showToast('Announcement published!', 'success');
      refreshAll();
    });
  });

  document.getElementById('dash-add-camp')?.addEventListener('click', () => {
    openModal(
      'Launch Fundraising Campaign',
      `<form id="camp-form" class="form-grid">
         <div class="form-group full"><label class="form-label">Campaign Title *</label><input id="cf-title" class="input" required /></div>
         <div class="form-group"><label class="form-label">Category</label><select id="cf-cat" class="select"><option>Infrastructure</option><option>Scholarships</option><option>Entrepreneurship</option><option>Community</option></select></div>
         <div class="form-group"><label class="form-label">Goal Amount (₹) *</label><input id="cf-target" type="number" min="10000" class="input" required value="500000" /></div>
         <div class="form-group"><label class="form-label">Deadline *</label><input id="cf-deadline" type="date" class="input" required value="2027-07-31" /></div>
         <div class="form-group full"><label class="form-label">Description *</label><textarea id="cf-desc" class="textarea" required></textarea></div>
         <div class="full"><button type="submit" class="btn btn-primary btn-block">Launch Campaign</button></div>
       </form>`
    );
    document.getElementById('camp-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const list = DB.getCampaigns();
      list.unshift({ id: uid('cmp'), title: document.getElementById('cf-title').value.trim(), category: document.getElementById('cf-cat').value, target: Number(document.getElementById('cf-target').value) || 500000, raised: 0, donors: 0, deadline: document.getElementById('cf-deadline').value, description: document.getElementById('cf-desc').value.trim(), image: 'assets/images/campaign-library.jpg' });
      DB.write(ANP_KEYS.CAMPAIGNS, list);
      closeModal();
      showToast('Campaign launched!', 'success');
      refreshAll();
    });
  });

  // CSV Export button
  document.getElementById('dash-export-csv')?.addEventListener('click', () => {
    downloadCSV(
      'aurora-platform-summary.csv',
      ['Module', 'Count / Value'],
      [
        ['Total Alumni', DB.getAlumni().length],
        ['Total Events', DB.getEvents().length],
        ['Total Job Postings', DB.getJobs().length],
        ['Total Job Applications', DB.getApplications().length],
        ['Total Mentorship Requests', DB.getMentorRequests().length],
        ['Total Fundraising Raised (INR)', DB.getCampaigns().reduce((s, c) => s + (Number(c.raised) || 0), 0)],
        ['Total Announcements', DB.getAnnouncements().length]
      ]
    );
  });

  window.addEventListener('resize', () => {
    if (activeDashTab === 'overview') renderDashboardCharts();
  });

  refreshAll();
}
