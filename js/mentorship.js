/* ==========================================================================
   AURORA ALUMNI NETWORK — Mentorship Program (Student & Mentor Views)
   ========================================================================== */

function initMentorshipPage() {
  const wrap = document.getElementById('mentorship-mount');
  if (!wrap) return;

  const tabs = document.querySelectorAll('[data-mentor-tab]');
  const session = DB.getSession();
  let view = 'mentors';

  const getMentorAlumni = (mentor) => DB.getAlumni().find((a) => a.id === mentor.alumniId);

  const statusBadge = (st) => {
    if (st === 'Accepted') return 'badge-success';
    if (st === 'Completed') return 'badge-blue';
    if (st === 'Declined') return 'badge-danger';
    return 'badge-warning';
  };

  const render = () => {
    const mentors = DB.getMentors();
    const requests = DB.getMentorRequests();

    if (view === 'mentors') {
      wrap.className = 'grid-3';
      wrap.innerHTML = mentors.map((m) => {
        const a = getMentorAlumni(m);
        if (!a) return '';
        const myReq = requests.find((r) => r.mentorId === m.id && (!session || r.studentEmail === session.email) && r.status === 'Pending');
        return `
          <article class="card card-hover alumni-card">
            <div class="alumni-card-top">
              <img src="${esc(a.photo)}" alt="${esc(a.name)}" class="avatar" loading="lazy" />
              <div>
                <h3 class="alumni-name">${esc(a.name)}</h3>
                <div class="alumni-role">${esc(a.role)}</div>
                <div style="font-size:12.5px;color:var(--primary);font-weight:600;">${esc(a.company)}</div>
              </div>
            </div>
            <div class="alumni-meta-list">
              <div class="alumni-meta-item">${ANP_ICONS.briefcase} <span>${esc(m.experience)} experience &middot; ${esc(a.location)}</span></div>
              <div class="alumni-meta-item">${ANP_ICONS.gradCap} <span>Class of ${esc(a.gradYear)} &middot; ${esc(m.availability)}</span></div>
            </div>
            <div class="chip-row" style="margin-bottom:14px;">
              ${(m.expertise || []).map((e) => `<span class="skill-chip">${esc(e)}</span>`).join('')}
            </div>
            <div class="alumni-card-foot">
              <a href="profile.html?id=${encodeURIComponent(a.id)}" class="btn btn-outline btn-sm">Profile</a>
              ${
                myReq
                  ? `<span class="badge badge-warning">Requested</span>`
                  : `<button type="button" class="btn btn-primary btn-sm" data-request-mentor="${esc(m.id)}">Request Mentorship</button>`
              }
            </div>
          </article>`;
      }).join('');

      wrap.querySelectorAll('[data-request-mentor]').forEach((btn) => {
        btn.addEventListener('click', () => openRequestModal(btn.dataset.requestMentor));
      });
      return;
    }

    // Student View & Mentor View (requests table/cards)
    wrap.className = '';
    const filtered = view === 'student' && session
      ? requests.filter((r) => r.studentEmail === session.email || r.studentName === session.name)
      : requests;

    if (filtered.length === 0) {
      wrap.innerHTML = `<div class="empty-state"><div class="empty-icon">${ANP_ICONS.users}</div><h3>No mentorship requests yet</h3><p class="text-muted mt-1">Browse our volunteer alumni mentors to send your first request.</p></div>`;
      return;
    }

    wrap.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Mentor</th>
              <th>Topic</th>
              <th>Date</th>
              <th>Status</th>
              <th>${view === 'mentor-inbox' ? 'Action' : 'Notes'}</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((r) => `
              <tr>
                <td><strong>${esc(r.studentName)}</strong><br/><span class="text-muted" style="font-size:12px;">${esc(r.studentEmail)}</span></td>
                <td>${esc(r.mentorName)}</td>
                <td>${esc(r.topic)}</td>
                <td class="tabular">${esc(fmtDate(r.createdAt))}</td>
                <td><span class="badge ${statusBadge(r.status)}">${esc(r.status)}</span></td>
                <td>
                  ${
                    view === 'mentor-inbox'
                      ? `<div class="flex-gap" style="gap:6px;">
                           ${r.status === 'Pending' ? `<button class="btn btn-primary btn-sm" data-req-status="Accepted" data-req-id="${esc(r.id)}">Accept</button><button class="btn btn-danger-outline btn-sm" data-req-status="Declined" data-req-id="${esc(r.id)}">Decline</button>` : r.status === 'Accepted' ? `<button class="btn btn-soft btn-sm" data-req-status="Completed" data-req-id="${esc(r.id)}">Mark Done</button>` : `<span class="text-muted" style="font-size:12px;">Closed</span>`}
                         </div>`
                      : `<span class="text-muted" style="font-size:12.5px;">${esc(r.message.slice(0, 56))}${r.message.length > 56 ? '…' : ''}</span>`
                  }
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    wrap.querySelectorAll('[data-req-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = DB.getMentorRequests();
        const item = list.find((x) => x.id === btn.dataset.reqId);
        if (!item) return;
        item.status = btn.dataset.reqStatus;
        DB.write(ANP_KEYS.MENTOR_REQUESTS, list);
        logSimulatedEmail(item.studentEmail, `Mentorship Request ${item.status}`, `Your request to ${item.mentorName} for "${item.topic}" is now ${item.status}.`);
        showToast(`Request marked as ${item.status}.`, 'success');
        render();
      });
    });
  };

  const openRequestModal = (mentorId) => {
    const mentor = DB.getMentors().find((m) => m.id === mentorId);
    const alumni = mentor ? getMentorAlumni(mentor) : null;
    if (!mentor || !alumni) return;

    openModal(
      `Request Mentorship — ${alumni.name}`,
      `<p class="text-muted mb-2" style="font-size:13.5px;">${esc(alumni.role)} at ${esc(alumni.company)} &middot; ${esc(mentor.availability)}</p>
       <form id="mentor-req-form" class="form-grid" style="grid-template-columns:1fr;">
         <div class="form-group"><label class="form-label" for="mr-name">Your Name *</label><input id="mr-name" class="input" value="${esc(session?.name || '')}" required /></div>
         <div class="form-group"><label class="form-label" for="mr-email">Your Email *</label><input id="mr-email" type="email" class="input" value="${esc(session?.email || '')}" required /></div>
         <div class="form-group"><label class="form-label" for="mr-topic">Mentorship Focus *</label><input id="mr-topic" class="input" required placeholder="e.g., Career Guidance, System Design, MS Applications" /></div>
         <div class="form-group"><label class="form-label" for="mr-msg">Introduction & Goals *</label><textarea id="mr-msg" class="textarea" required placeholder="Briefly share your background and what you hope to learn..."></textarea></div>
         <button type="submit" class="btn btn-primary btn-block">Send Mentorship Request</button>
       </form>`
    );

    document.getElementById('mentor-req-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const list = DB.getMentorRequests();
      const studentName = document.getElementById('mr-name').value.trim();
      const studentEmail = document.getElementById('mr-email').value.trim().toLowerCase();
      const topic = document.getElementById('mr-topic').value.trim();
      const message = document.getElementById('mr-msg').value.trim();
      list.unshift({ id: uid('req'), mentorId, mentorName: alumni.name, studentName, studentEmail, topic, message, status: 'Pending', createdAt: new Date().toISOString().slice(0, 10) });
      DB.write(ANP_KEYS.MENTOR_REQUESTS, list);
      logSimulatedEmail(alumni.email, `New Mentorship Request from ${studentName}`, `Topic: ${topic} — ${message}`);
      closeModal();
      showToast(`Mentorship request sent to ${alumni.name}!`, 'success');
      render();
    });
  };

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      view = t.dataset.mentorTab;
      tabs.forEach((b) => b.classList.toggle('active', b === t));
      render();
    });
  });

  render();
}
