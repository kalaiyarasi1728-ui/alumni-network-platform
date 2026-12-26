/* ==========================================================================
   AURORA ALUMNI NETWORK — Events Management (RSVP, Filter & Create Event)
   ========================================================================== */

function initEventsPage() {
  const grid = document.getElementById('events-grid');
  if (!grid) return;

  const tabs = document.querySelectorAll('[data-event-tab]');
  const searchEl = document.getElementById('evt-search');
  const modeEl = document.getElementById('evt-mode');
  const catEl = document.getElementById('evt-category');
  const createBtn = document.getElementById('create-event-btn');
  const session = DB.getSession();

  let activeTab = 'upcoming';

  const getActiveEmail = () => session?.email || 'guest@aurora-demo.edu';

  const render = () => {
    const today = new Date().toISOString().slice(0, 10);
    const q = (searchEl?.value || '').trim().toLowerCase();
    const mode = modeEl?.value || '';
    const cat = catEl?.value || '';
    const email = getActiveEmail();

    let events = DB.getEvents().filter((e) => {
      const isUpcoming = e.date >= today;
      if (activeTab === 'upcoming' && !isUpcoming) return false;
      if (activeTab === 'past' && isUpcoming) return false;
      if (activeTab === 'mine' && !(e.rsvps || []).includes(email)) return false;
      if (q && !(e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.location.toLowerCase().includes(q))) return false;
      if (mode && e.mode !== mode) return false;
      if (cat && e.category !== cat) return false;
      return true;
    });

    events.sort((a, b) => (activeTab === 'past' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

    if (events.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">${ANP_ICONS.calendar}</div>
          <h3>No events in this view</h3>
          <p class="text-muted mt-1">Try switching tabs or adjusting your search filters.</p>
        </div>`;
      return;
    }

    grid.innerHTML = events.map((ev) => {
      const d = new Date(ev.date + 'T00:00:00');
      const mon = isNaN(d) ? '' : d.toLocaleString('en-IN', { month: 'short' });
      const day = isNaN(d) ? '' : d.getDate();
      const isPast = ev.date < today;
      const rsvps = ev.rsvps || [];
      const registered = rsvps.includes(email);
      const isFull = rsvps.length >= (ev.capacity || 999);

      return `
        <article class="card card-hover event-card">
          <div class="event-media">
            <img src="${esc(ev.image || 'assets/images/event-conference.jpg')}" alt="${esc(ev.title)}" loading="lazy" />
            <div class="event-date-pill"><div class="month">${mon}</div><div class="day">${day}</div></div>
            <span class="badge ${isPast ? 'badge-neutral' : 'badge-blue'} event-mode-badge">${isPast ? 'Past' : esc(ev.mode)}</span>
          </div>
          <div class="event-body">
            <span class="badge badge-neutral" style="align-self:flex-start;margin-bottom:8px;">${esc(ev.category)}</span>
            <h3 class="event-title">${esc(ev.title)}</h3>
            <p class="event-desc">${esc(ev.description)}</p>
            <div class="alumni-meta-list" style="margin-top:0;">
              <div class="alumni-meta-item">${ANP_ICONS.calendar} <span>${esc(fmtDate(ev.date))}</span></div>
              <div class="alumni-meta-item">${ANP_ICONS.clock} <span>${esc(ev.time)}</span></div>
              <div class="alumni-meta-item">${ANP_ICONS.mapPin} <span>${esc(ev.location)}</span></div>
            </div>
            <div class="event-foot">
              <span class="text-muted tabular" style="font-size:12.5px;">${rsvps.length} / ${ev.capacity || 200} attending</span>
              ${
                isPast
                  ? `<span class="badge badge-neutral">Completed</span>`
                  : registered
                    ? `<button type="button" class="btn btn-outline btn-sm" data-rsvp="${esc(ev.id)}">Cancel RSVP</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-rsvp="${esc(ev.id)}" ${isFull ? 'disabled' : ''}>${isFull ? 'Full' : 'Register Now'}</button>`
              }
            </div>
          </div>
        </article>`;
    }).join('');

    grid.querySelectorAll('[data-rsvp]').forEach((btn) => {
      btn.addEventListener('click', () => handleEventRsvp(btn.dataset.rsvp));
    });
  };

  const handleEventRsvp = (eventId) => {
    const events = DB.getEvents();
    const ev = events.find((e) => e.id === eventId);
    if (!ev) return;
    const email = getActiveEmail();
    ev.rsvps = Array.isArray(ev.rsvps) ? ev.rsvps : [];

    if (ev.rsvps.includes(email)) {
      ev.rsvps = ev.rsvps.filter((x) => x !== email);
      DB.write(ANP_KEYS.EVENTS, events);
      showToast(`RSVP canceled for ${ev.title}.`);
      render();
      return;
    }

    openModal(
      `Register: ${ev.title}`,
      `
      <p class="text-muted mb-2" style="font-size:13.5px;">${esc(fmtDate(ev.date))} &middot; ${esc(ev.time)} &middot; ${esc(ev.location)}</p>
      <form id="rsvp-form" class="form-grid" style="grid-template-columns:1fr;">
        <div class="form-group">
          <label class="form-label" for="rsvp-name">Full Name *</label>
          <input id="rsvp-name" class="input" value="${esc(session?.name || '')}" required placeholder="Your full name" />
        </div>
        <div class="form-group">
          <label class="form-label" for="rsvp-email">Email Address *</label>
          <input id="rsvp-email" type="email" class="input" value="${esc(session?.email || '')}" required placeholder="name@example.edu" />
        </div>
        <div class="form-group">
          <label class="form-label" for="rsvp-note">Notes / Dietary Preferences</label>
          <input id="rsvp-note" class="input" placeholder="Optional note for organizers" />
        </div>
        <button type="submit" class="btn btn-primary btn-block">Confirm RSVP</button>
      </form>`
    );

    document.getElementById('rsvp-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rsvp-name').value.trim();
      const regEmail = document.getElementById('rsvp-email').value.trim().toLowerCase();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail)) {
        showToast('Please enter a valid name and email.', 'error');
        return;
      }
      if (!ev.rsvps.includes(email)) ev.rsvps.push(email);
      DB.write(ANP_KEYS.EVENTS, events);
      logSimulatedEmail(regEmail, `RSVP Confirmed: ${ev.title}`, `Hi ${name}, your seat is reserved for ${ev.title} on ${fmtDate(ev.date)}.`);
      closeModal();
      showToast(`RSVP confirmed! Confirmation email logged for ${regEmail}.`, 'success');
      render();
    });
  };

  if (createBtn) {
    createBtn.addEventListener('click', () => {
      openModal(
        'Create New Event',
        `<form id="new-event-form" class="form-grid">
          <div class="form-group full"><label class="form-label" for="ne-title">Event Title *</label><input id="ne-title" class="input" required placeholder="e.g., Delhi Alumni Mixer 2027" /></div>
          <div class="form-group"><label class="form-label" for="ne-cat">Category</label><select id="ne-cat" class="select"><option>Networking</option><option>Reunion</option><option>Career</option><option>Webinar</option><option>Entrepreneurship</option></select></div>
          <div class="form-group"><label class="form-label" for="ne-mode">Mode</label><select id="ne-mode" class="select"><option>In-Person</option><option>Hybrid</option><option>Virtual</option></select></div>
          <div class="form-group"><label class="form-label" for="ne-date">Date *</label><input id="ne-date" type="date" class="input" required value="2027-04-10" /></div>
          <div class="form-group"><label class="form-label" for="ne-time">Time *</label><input id="ne-time" class="input" required value="05:00 PM – 07:30 PM" /></div>
          <div class="form-group"><label class="form-label" for="ne-loc">Location *</label><input id="ne-loc" class="input" required placeholder="Venue or Zoom link" /></div>
          <div class="form-group"><label class="form-label" for="ne-cap">Capacity</label><input id="ne-cap" type="number" min="10" class="input" value="150" /></div>
          <div class="form-group full"><label class="form-label" for="ne-desc">Description *</label><textarea id="ne-desc" class="textarea" required placeholder="Describe the agenda and highlights..."></textarea></div>
          <div class="full"><button type="submit" class="btn btn-primary btn-block">Publish Event</button></div>
        </form>`
      );

      document.getElementById('new-event-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const events = DB.getEvents();
        events.unshift({
          id: uid('evt'),
          title: document.getElementById('ne-title').value.trim(),
          category: document.getElementById('ne-cat').value,
          mode: document.getElementById('ne-mode').value,
          date: document.getElementById('ne-date').value,
          time: document.getElementById('ne-time').value.trim(),
          location: document.getElementById('ne-loc').value.trim(),
          capacity: Number(document.getElementById('ne-cap').value) || 150,
          description: document.getElementById('ne-desc').value.trim(),
          image: 'assets/images/event-conference.jpg',
          rsvps: []
        });
        DB.write(ANP_KEYS.EVENTS, events);
        closeModal();
        showToast('New event published!', 'success');
        activeTab = 'upcoming';
        tabs.forEach((t) => t.classList.toggle('active', t.dataset.eventTab === 'upcoming'));
        render();
      });
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.eventTab;
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      render();
    });
  });

  [searchEl, modeEl, catEl].forEach((el) => {
    if (!el) return;
    el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', render);
  });

  render();
}
