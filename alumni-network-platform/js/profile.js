/* ==========================================================================
   AURORA ALUMNI NETWORK — Individual Alumni Profile & Edit Profile
   ========================================================================== */

function initProfilePage() {
  const mount = document.getElementById('profile-mount');
  if (!mount) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const session = DB.getSession();

  const getTargetAlumni = () => {
    const all = DB.getAlumni();
    if (requestedId) return all.find((a) => a.id === requestedId) || all[0];
    if (session?.alumniId) return all.find((a) => a.id === session.alumniId) || all[0];
    if (session?.email) return all.find((a) => a.email.toLowerCase() === session.email.toLowerCase()) || null;
    return all[0];
  };

  const render = () => {
    const alumni = getTargetAlumni();

    // Student logged in viewing own profile
    if (!requestedId && session && session.role === 'Student' && !alumni) {
      const initials = session.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
      mount.innerHTML = `
        <div class="profile-banner"></div>
        <div class="container">
          <div class="card profile-header-card">
            <div class="profile-identity">
              <div class="avatar avatar-lg" style="display:grid;place-items:center;background:var(--primary);color:#fff;font-family:var(--font-display);font-size:34px;font-weight:800;">${esc(initials)}</div>
              <div>
                <span class="badge badge-blue mb-1">Student Member</span>
                <h1 style="font-size:28px;">${esc(session.name)}</h1>
                <p class="text-muted">${esc(session.department)} &middot; Expected Class of ${esc(session.gradYear)}</p>
              </div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" onclick="logoutAccount()">Sign Out</button>
          </div>
          <div class="grid-2 mt-3" style="margin-bottom:56px;">
            <div class="card">
              <h3 class="mb-2">Quick Links</h3>
              <div class="flex-gap">
                <a href="mentorship.html" class="btn btn-primary btn-sm">Find a Mentor</a>
                <a href="jobs.html" class="btn btn-soft btn-sm">Browse Internships</a>
                <a href="events.html" class="btn btn-outline btn-sm">Upcoming Events</a>
              </div>
            </div>
            <div class="card">
              <h3 class="mb-2">Account Details</h3>
              <p class="text-muted" style="font-size:14px;">Email: <strong>${esc(session.email)}</strong><br/>Role: <strong>${esc(session.role)}</strong> (Frontend LocalStorage Demo)</p>
            </div>
          </div>
        </div>`;
      return;
    }

    if (!alumni) {
      mount.innerHTML = `<div class="container section"><div class="empty-state"><h3>Profile not found</h3><a href="directory.html" class="btn btn-primary mt-2">Back to Directory</a></div></div>`;
      return;
    }

    const canEdit = session && (session.role === 'Admin' || session.alumniId === alumni.id || session.email.toLowerCase() === alumni.email.toLowerCase());
    document.title = `${alumni.name} — Aurora Alumni Network`;

    mount.innerHTML = `
      <div class="profile-banner"></div>
      <div class="container" style="padding-bottom:64px;">
        <div class="card profile-header-card">
          <div class="profile-identity">
            <img src="${esc(alumni.photo)}" alt="${esc(alumni.name)}" class="avatar avatar-lg" />
            <div>
              <div class="flex-gap mb-1" style="gap:8px;">
                <span class="badge badge-blue">Class of ${esc(alumni.gradYear)}</span>
                <span class="badge badge-neutral">${esc(alumni.batch || getBatchBucket(alumni.gradYear))}</span>
              </div>
              <h1 style="font-size:clamp(1.5rem,2.6vw,2.1rem);">${esc(alumni.name)}</h1>
              <p style="font-size:15px;color:var(--text-secondary);font-weight:500;">${esc(alumni.role)} at <strong style="color:var(--primary);">${esc(alumni.company)}</strong></p>
              <div class="flex-gap mt-1 text-muted" style="font-size:13px;gap:14px;">
                <span class="alumni-meta-item">${ANP_ICONS.mapPin} ${esc(alumni.location)}</span>
                <span class="alumni-meta-item">${ANP_ICONS.gradCap} ${esc(alumni.branch)}</span>
                <span class="alumni-meta-item">${ANP_ICONS.briefcase} ${esc(alumni.profession)}</span>
              </div>
            </div>
          </div>
          <div class="flex-gap">
            ${canEdit ? `<button type="button" class="btn btn-primary btn-sm" id="edit-profile-btn">${ANP_ICONS.edit} Edit Profile</button>` : `<a href="mentorship.html" class="btn btn-primary btn-sm">Request Mentorship</a>`}
            <a href="directory.html" class="btn btn-outline btn-sm">Back to Directory</a>
            ${session && (!requestedId || canEdit) ? `<button type="button" class="btn btn-danger-outline btn-sm" onclick="logoutAccount()">Sign Out</button>` : ''}
          </div>
        </div>

        <div class="grid-2 mt-3">
          <div class="card">
            <h3 class="mb-2">Professional Biography</h3>
            <p style="color:var(--text-secondary);line-height:1.75;font-size:14.5px;margin-bottom:20px;">${esc(alumni.bio)}</p>
            <h3 class="mb-2">Skills & Expertise</h3>
            <div class="chip-row">
              ${(alumni.skills || []).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join('')}
            </div>
          </div>

          <div class="card">
            <h3 class="mb-2">Education & Details</h3>
            <ul class="alumni-meta-list" style="margin-top:0;font-size:14px;color:var(--text-secondary);gap:10px;">
              <li class="alumni-meta-item">${ANP_ICONS.gradCap} <span>${esc(alumni.education)}</span></li>
              <li class="alumni-meta-item">${ANP_ICONS.mail} <span>${esc(alumni.email)}</span></li>
              <li class="alumni-meta-item">${ANP_ICONS.mapPin} <span>${esc(alumni.location)}, India</span></li>
            </ul>
            <h3 class="mt-3 mb-2">Connect</h3>
            <div class="flex-gap">
              ${alumni.linkedin ? `<a href="${esc(alumni.linkedin)}" target="_blank" rel="noopener" class="btn btn-soft btn-sm">${ANP_ICONS.linkedin} LinkedIn</a>` : ''}
              ${alumni.github ? `<a href="${esc(alumni.github)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub</a>` : ''}
              ${alumni.website ? `<a href="${esc(alumni.website)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${ANP_ICONS.globe} Website</a>` : ''}
              ${!alumni.linkedin && !alumni.github && !alumni.website ? `<span class="text-muted" style="font-size:13px;">No social links added yet.</span>` : ''}
            </div>
            ${!session ? `<div class="notice-bar mt-3">Want to edit your own profile? <a href="login.html" style="text-decoration:underline;font-weight:700;">Sign in</a> with the Alumni or Admin demo account.</div>` : ''}
          </div>
        </div>
      </div>
    `;

    document.getElementById('edit-profile-btn')?.addEventListener('click', () => openEditModal(alumni));
  };

  const openEditModal = (alumni) => {
    openModal(
      'Edit Alumni Profile',
      `<form id="edit-profile-form" class="form-grid">
         <div class="form-group"><label class="form-label" for="ep-name">Full Name *</label><input id="ep-name" class="input" value="${esc(alumni.name)}" required /></div>
         <div class="form-group"><label class="form-label" for="ep-year">Graduation Year *</label><input id="ep-year" type="number" class="input" value="${esc(alumni.gradYear)}" required /></div>
         <div class="form-group"><label class="form-label" for="ep-company">Current Company *</label><input id="ep-company" class="input" value="${esc(alumni.company)}" required /></div>
         <div class="form-group"><label class="form-label" for="ep-role">Job Designation *</label><input id="ep-role" class="input" value="${esc(alumni.role)}" required /></div>
         <div class="form-group"><label class="form-label" for="ep-prof">Profession</label><select id="ep-prof" class="select">${['Software Engineer','Data Scientist','Entrepreneur','Academician','Healthcare Professional'].map((p) => `<option ${p === alumni.profession ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
         <div class="form-group"><label class="form-label" for="ep-loc">Location</label><select id="ep-loc" class="select">${['Chennai','Mumbai','Bangalore','Delhi','Hyderabad'].map((l) => `<option ${l === alumni.location ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
         <div class="form-group full"><label class="form-label" for="ep-skills">Skills (comma separated)</label><input id="ep-skills" class="input" value="${esc((alumni.skills || []).join(', '))}" /></div>
         <div class="form-group full"><label class="form-label" for="ep-bio">Biography</label><textarea id="ep-bio" class="textarea">${esc(alumni.bio)}</textarea></div>
         <div class="form-group full"><label class="form-label" for="ep-edu">Education</label><input id="ep-edu" class="input" value="${esc(alumni.education)}" /></div>
         <div class="form-group"><label class="form-label" for="ep-li">LinkedIn URL</label><input id="ep-li" type="url" class="input" value="${esc(alumni.linkedin || '')}" /></div>
         <div class="form-group"><label class="form-label" for="ep-gh">GitHub URL</label><input id="ep-gh" type="url" class="input" value="${esc(alumni.github || '')}" /></div>
         <div class="full"><button type="submit" class="btn btn-primary btn-block">Save Profile Changes</button></div>
       </form>`
    );

    document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const all = DB.getAlumni();
      const target = all.find((x) => x.id === alumni.id);
      if (!target) return;
      target.name = document.getElementById('ep-name').value.trim();
      target.gradYear = Number(document.getElementById('ep-year').value) || target.gradYear;
      target.batch = getBatchBucket(target.gradYear);
      target.company = document.getElementById('ep-company').value.trim();
      target.role = document.getElementById('ep-role').value.trim();
      target.profession = document.getElementById('ep-prof').value;
      target.location = document.getElementById('ep-loc').value;
      target.skills = document.getElementById('ep-skills').value.split(',').map((s) => s.trim()).filter(Boolean);
      target.bio = document.getElementById('ep-bio').value.trim();
      target.education = document.getElementById('ep-edu').value.trim();
      target.linkedin = document.getElementById('ep-li').value.trim();
      target.github = document.getElementById('ep-gh').value.trim();
      DB.write(ANP_KEYS.ALUMNI, all);
      if (session && session.alumniId === target.id) {
        session.name = target.name;
        DB.setSession(session);
        renderShell();
      }
      closeModal();
      showToast('Profile saved to LocalStorage!', 'success');
      render();
    });
  };

  render();
}
