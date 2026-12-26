/* ==========================================================================
   AURORA ALUMNI NETWORK — Simulated Frontend Authentication
   Supports Student, Alumni & Admin roles via LocalStorage.
   DISCLAIMER: Frontend-only demonstration — NOT secure production authentication.
   ========================================================================== */

function initLoginPage() {
  const form = document.getElementById('login-form');
  if (!form) return;

  const fillBtns = document.querySelectorAll('[data-demo-role]');
  const creds = {
    Admin: { email: 'admin@auroraalumni.edu', pass: 'Admin@123' },
    Alumni: { email: 'ananya.iyer@alumni.edu', pass: 'Alumni@123' },
    Student: { email: 'rohit.varma@student.edu', pass: 'Student@123' }
  };

  fillBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.demoRole;
      const c = creds[role];
      if (!c) return;
      document.getElementById('login-email').value = c.email;
      document.getElementById('login-password').value = c.pass;
      showToast(`${role} demo credentials filled.`);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailEl = document.getElementById('login-email');
    const passEl = document.getElementById('login-password');
    const errEl = document.getElementById('login-error');
    if (errEl) errEl.textContent = '';

    const email = emailEl.value.trim().toLowerCase();
    const password = passEl.value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errEl) errEl.textContent = 'Please enter a valid email address.';
      return;
    }
    if (!password) {
      if (errEl) errEl.textContent = 'Please enter your password.';
      return;
    }

    const user = DB.getUsers().find((u) => u.email.toLowerCase() === email && u.passwordHash === encodeDemoPass(password));
    if (!user) {
      if (errEl) errEl.textContent = 'Invalid email or password. Try one of the demo accounts above.';
      return;
    }

    DB.setSession(user);
    showToast(`Signed in as ${user.name} (${user.role}).`, 'success');
    const redirect = new URLSearchParams(window.location.search).get('next');
    const dest = redirect || (user.role === 'Admin' ? 'dashboard.html' : 'profile.html');
    setTimeout(() => { window.location.href = dest; }, 450);
  });
}

function initRegisterPage() {
  const form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelectorAll('.form-error').forEach((el) => (el.textContent = ''));
    form.querySelectorAll('.input, .select').forEach((el) => el.classList.remove('error'));

    const nameEl = document.getElementById('reg-name');
    const emailEl = document.getElementById('reg-email');
    const passEl = document.getElementById('reg-password');
    const deptEl = document.getElementById('reg-dept');
    const yearEl = document.getElementById('reg-year');
    const roleEl = document.getElementById('reg-role');

    let valid = true;
    const err = (el, msg) => {
      valid = false;
      el.classList.add('error');
      const target = el.closest('.form-group')?.querySelector('.form-error');
      if (target) target.textContent = msg;
    };

    const name = nameEl.value.trim();
    const email = emailEl.value.trim().toLowerCase();
    const pass = passEl.value;
    const gradYear = Number(yearEl.value);
    const dept = deptEl.value;
    const role = roleEl.value;

    if (name.length < 2) err(nameEl, 'Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err(emailEl, 'Enter a valid email address.');
    if (pass.length < 6) err(passEl, 'Password must be at least 6 characters.');
    if (!gradYear || gradYear < 1990 || gradYear > 2032) err(yearEl, 'Enter a valid graduation year.');

    if (!valid) return;

    const users = DB.getUsers();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      err(emailEl, 'An account with this email already exists.');
      return;
    }

    let alumniId = null;
    if (role === 'Alumni') {
      alumniId = uid('alm');
      const alumni = DB.getAlumni();
      alumni.unshift({
        id: alumniId,
        name,
        email,
        gradYear,
        batch: getBatchBucket(gradYear),
        branch: dept,
        company: 'Update your company',
        role: 'Alumni Member',
        profession: 'Software Engineer',
        location: 'Chennai',
        photo: 'assets/images/alumni-06.jpg',
        bio: 'New member of the Aurora Alumni Network. Edit this profile to share your story, skills, and experience.',
        skills: ['Networking', dept],
        education: `B.Tech ${dept}, Aurora Institute of Technology (${gradYear})`,
        linkedin: '',
        github: '',
        website: ''
      });
      DB.write(ANP_KEYS.ALUMNI, alumni);
    }

    const newUser = { id: uid('usr'), name, email, passwordHash: encodeDemoPass(pass), role, department: dept, gradYear, alumniId };
    users.push(newUser);
    DB.write(ANP_KEYS.USERS, users);
    DB.setSession(newUser);
    logSimulatedEmail(email, 'Welcome to Aurora Alumni Network', `Hi ${name}, your demo ${role} account is active.`);
    showToast(`Welcome, ${name}! Your demo ${role} account has been created.`, 'success');
    setTimeout(() => { window.location.href = role === 'Admin' ? 'dashboard.html' : 'profile.html'; }, 550);
  });
}
