/* ==========================================================================
   AURORA ALUMNI NETWORK — Fundraising Campaigns & Simulated Donations
   NO real payment gateway — all donations are LocalStorage simulations.
   ========================================================================== */

function initFundraisingPage() {
  const grid = document.getElementById('campaigns-grid');
  const recentWrap = document.getElementById('recent-donations-list');
  const summaryEl = document.getElementById('fundraising-summary');
  if (!grid) return;

  const session = DB.getSession();

  const render = () => {
    const campaigns = DB.getCampaigns();
    const donations = DB.getDonations();
    const totalRaised = campaigns.reduce((s, c) => s + (Number(c.raised) || 0), 0);
    const totalTarget = campaigns.reduce((s, c) => s + (Number(c.target) || 0), 0);
    const totalDonors = campaigns.reduce((s, c) => s + (Number(c.donors) || 0), 0);

    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.heart}</div><div><div class="stat-value">${fmtINR(totalRaised)}</div><div class="stat-label">Total Raised (Demo)</div></div></div>
        <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.award}</div><div><div class="stat-value">${Math.min(100, Math.round((totalRaised / Math.max(1, totalTarget)) * 100))}%</div><div class="stat-label">Of ${fmtINR(totalTarget)} Goal</div></div></div>
        <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.users}</div><div><div class="stat-value">${totalDonors}</div><div class="stat-label">Total Contributions</div></div></div>
        <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.calendar}</div><div><div class="stat-value">${campaigns.length}</div><div class="stat-label">Active Campaigns</div></div></div>
      `;
    }

    grid.innerHTML = campaigns.map((c) => {
      const pct = Math.min(100, Math.round(((Number(c.raised) || 0) / Math.max(1, Number(c.target) || 1)) * 100));
      return `
        <article class="card card-hover campaign-card">
          <div class="campaign-media"><img src="${esc(c.image || 'assets/images/campaign-library.jpg')}" alt="${esc(c.title)}" loading="lazy" /></div>
          <div class="campaign-body">
            <div class="flex-between mb-1">
              <span class="badge badge-blue">${esc(c.category)}</span>
              <span class="text-muted" style="font-size:12px;">Ends ${esc(fmtDate(c.deadline))}</span>
            </div>
            <h3 style="font-size:18px;margin:6px 0 8px;">${esc(c.title)}</h3>
            <p class="text-muted" style="font-size:13.5px;flex:1;">${esc(c.description)}</p>
            <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="progress-meta tabular">
              <span><strong>${fmtINR(c.raised)}</strong> raised</span>
              <span class="text-muted">${pct}% of ${fmtINR(c.target)}</span>
            </div>
            <div class="event-foot" style="padding-top:12px;">
              <span class="text-muted" style="font-size:12.5px;">${c.donors} supporters</span>
              <button type="button" class="btn btn-primary btn-sm" data-donate="${esc(c.id)}">Donate Now</button>
            </div>
          </div>
        </article>`;
    }).join('');

    grid.querySelectorAll('[data-donate]').forEach((btn) => {
      btn.addEventListener('click', () => openDonateModal(btn.dataset.donate));
    });

    if (recentWrap) {
      if (donations.length === 0) {
        recentWrap.innerHTML = `<p class="text-muted" style="font-size:13.5px;">Make a simulated gift above to see your live donor receipt recorded here.</p>`;
      } else {
        recentWrap.innerHTML = `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Receipt ID</th><th>Donor</th><th>Campaign</th><th>Amount</th><th>Date</th></tr></thead>
              <tbody>
                ${donations.slice(0, 10).map((d) => `
                  <tr>
                    <td><code>${esc(d.id)}</code></td>
                    <td><strong>${esc(d.donorName)}</strong></td>
                    <td>${esc(d.campaignTitle)}</td>
                    <td class="tabular" style="font-weight:700;color:var(--success);">${fmtINR(d.amount)}</td>
                    <td class="tabular">${esc(fmtDate(d.date))}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>`;
      }
    }
  };

  const openDonateModal = (campaignId) => {
    const campaign = DB.getCampaigns().find((c) => c.id === campaignId);
    if (!campaign) return;

    openModal(
      `Support: ${campaign.title}`,
      `<form id="donate-form" class="form-grid" style="grid-template-columns:1fr;">
         <div>
           <label class="form-label mb-1" style="display:block;">Select Donation Amount (₹)</label>
           <div class="flex-gap" style="gap:8px;margin-bottom:10px;">
             ${[1000, 2500, 5000, 10000].map((amt) => `<button type="button" class="btn btn-outline btn-sm" data-preset="${amt}">${fmtINR(amt)}</button>`).join('')}
           </div>
           <input id="don-amount" type="number" min="100" step="100" class="input" value="2500" required />
         </div>
         <div class="form-group"><label class="form-label" for="don-name">Full Name *</label><input id="don-name" class="input" value="${esc(session?.name || '')}" required placeholder="Your name" /></div>
         <div class="form-group"><label class="form-label" for="don-email">Email for Simulated Receipt *</label><input id="don-email" type="email" class="input" value="${esc(session?.email || '')}" required placeholder="name@example.edu" /></div>
         <div class="form-group"><label class="form-label" for="don-note">Dedication / Message</label><input id="don-note" class="input" placeholder="Optional message (e.g., Proud Class of 2018!)" /></div>
         <div class="notice-bar">Simulated donation only — no real payment gateway is connected and no funds are charged.</div>
         <button type="submit" class="btn btn-primary btn-block">Confirm Simulated Donation</button>
       </form>`
    );

    document.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => { document.getElementById('don-amount').value = b.dataset.preset; });
    });

    document.getElementById('donate-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Math.max(100, Number(document.getElementById('don-amount').value) || 0);
      const donorName = document.getElementById('don-name').value.trim();
      const donorEmail = document.getElementById('don-email').value.trim().toLowerCase();
      if (!donorName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
        showToast('Please enter a valid name and email.', 'error');
        return;
      }

      const campaigns = DB.getCampaigns();
      const target = campaigns.find((c) => c.id === campaignId);
      if (target) {
        target.raised = (Number(target.raised) || 0) + amount;
        target.donors = (Number(target.donors) || 0) + 1;
        DB.write(ANP_KEYS.CAMPAIGNS, campaigns);
      }

      const receiptId = `DON-${Date.now().toString().slice(-6)}`;
      const donations = DB.getDonations();
      donations.unshift({ id: receiptId, campaignId, campaignTitle: campaign.title, donorName, donorEmail, amount, date: new Date().toISOString().slice(0, 10) });
      DB.write(ANP_KEYS.DONATIONS, donations);
      logSimulatedEmail(donorEmail, `Thank You — Donation Receipt ${receiptId}`, `Simulated pledge of ${fmtINR(amount)} toward ${campaign.title}.`);

      openModal(
        'Thank You for Your Support!',
        `<div class="text-center" style="padding:12px 0;">
           <div class="empty-icon" style="background:var(--success-bg);color:var(--success);">${ANP_ICONS.check}</div>
           <h3 style="margin-bottom:6px;">Simulated Donation Confirmed</h3>
           <p class="text-muted mb-2">Receipt ID: <code>${esc(receiptId)}</code></p>
           <p style="font-size:15px;">You pledged <strong>${fmtINR(amount)}</strong> to <strong>${esc(campaign.title)}</strong>. Progress bars have been updated live.</p>
         </div>`,
        `<button type="button" class="btn btn-primary" onclick="closeModal()">Done</button>`
      );
      showToast(`Simulated gift of ${fmtINR(amount)} recorded!`, 'success');
      render();
    });
  };

  render();
}
