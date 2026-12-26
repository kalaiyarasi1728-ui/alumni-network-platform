/* ==========================================================================
   AURORA ALUMNI NETWORK — Alumni Directory (Search & Multi-Facet Filter)
   ========================================================================== */

function initDirectoryPage() {
  const grid = document.getElementById('directory-grid');
  if (!grid) return;

  const searchEl = document.getElementById('dir-search');
  const batchEl = document.getElementById('dir-batch');
  const branchEl = document.getElementById('dir-branch');
  const locationEl = document.getElementById('dir-location');
  const professionEl = document.getElementById('dir-profession');
  const countEl = document.getElementById('dir-count');
  const resetBtn = document.getElementById('dir-reset');
  const exportBtn = document.getElementById('dir-export');

  const alumni = DB.getAlumni();

  // Populate branches dynamically
  if (branchEl) {
    const branches = Array.from(new Set(alumni.map((a) => a.branch))).sort();
    branchEl.innerHTML = `<option value="">All Branches</option>` + branches.map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join('');
  }

  let currentList = alumni;

  const render = () => {
    const q = (searchEl?.value || '').trim().toLowerCase();
    const batch = batchEl?.value || '';
    const branch = branchEl?.value || '';
    const loc = locationEl?.value || '';
    const prof = professionEl?.value || '';

    currentList = alumni.filter((a) => {
      if (q && !(a.name.toLowerCase().includes(q) || a.profession.toLowerCase().includes(q) || a.company.toLowerCase().includes(q) || (a.role || '').toLowerCase().includes(q))) return false;
      if (batch && (a.batch || getBatchBucket(a.gradYear)) !== batch) return false;
      if (branch && a.branch !== branch) return false;
      if (loc && a.location !== loc) return false;
      if (prof && a.profession !== prof) return false;
      return true;
    });

    if (countEl) countEl.textContent = `Showing ${currentList.length} of ${alumni.length} alumni`;

    if (currentList.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">${ANP_ICONS.search}</div>
          <h3>No matching alumni found</h3>
          <p class="text-muted mt-1 mb-2">Try adjusting your search keywords or resetting the active filters.</p>
          <button type="button" class="btn btn-primary btn-sm" id="dir-empty-reset">Reset Filters</button>
        </div>`;
      document.getElementById('dir-empty-reset')?.addEventListener('click', resetAll);
      return;
    }

    grid.innerHTML = currentList.map(renderAlumniCard).join('');
  };

  const resetAll = () => {
    if (searchEl) searchEl.value = '';
    if (batchEl) batchEl.value = '';
    if (branchEl) branchEl.value = '';
    if (locationEl) locationEl.value = '';
    if (professionEl) professionEl.value = '';
    render();
  };

  [searchEl, batchEl, branchEl, locationEl, professionEl].forEach((el) => {
    if (!el) return;
    el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', render);
  });
  resetBtn?.addEventListener('click', resetAll);
  exportBtn?.addEventListener('click', () => {
    downloadCSV(
      'aurora-alumni-directory.csv',
      ['Name', 'Graduation Year', 'Batch', 'Branch', 'Profession', 'Role', 'Company', 'Location', 'Email'],
      currentList.map((a) => [a.name, a.gradYear, a.batch || getBatchBucket(a.gradYear), a.branch, a.profession, a.role, a.company, a.location, a.email])
    );
  });

  render();
}
