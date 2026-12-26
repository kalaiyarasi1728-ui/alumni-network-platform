/* ==========================================================================
   AURORA ALUMNI NETWORK — Shared Data Store, Seed Data & UI Shell
   Task ID: WD-COL-005 | Data Alcott Systems Internship Project
   NOTE: All identities, events, jobs, emails & donations are demonstration data.
   ========================================================================== */

const ANP_KEYS = {
  USERS: 'anp_users',
  SESSION: 'anp_session',
  ALUMNI: 'anp_alumni',
  EVENTS: 'anp_events',
  JOBS: 'anp_jobs',
  APPLICATIONS: 'anp_job_applications',
  MENTORS: 'anp_mentors',
  MENTOR_REQUESTS: 'anp_mentor_requests',
  CAMPAIGNS: 'anp_campaigns',
  DONATIONS: 'anp_donations',
  ANNOUNCEMENTS: 'anp_announcements',
  EMAILS: 'anp_email_log',
  THEME: 'anp_theme'
};

const ANP_ICONS = {
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  moon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  sun: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  mapPin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  briefcase: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  gradCap: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  calendar: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  heart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>`,
  globe: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  award: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  chart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  plus: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4h8v2"/></svg>`,
  edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  linkedin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`
};

/* ---------- Utility Helpers ---------- */
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function fmtINR(amount) {
  return '₹' + Math.round(Number(amount) || 0).toLocaleString('en-IN');
}

function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  return isNaN(d) ? iso : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getBatchBucket(year) {
  const y = Number(year);
  if (y <= 2015) return '2010–2015';
  if (y <= 2020) return '2016–2020';
  return '2021–2025';
}

function encodeDemoPass(plain) {
  try { return btoa(unescape(encodeURIComponent(plain))); } catch { return plain; }
}

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
}

/* ---------- Seed Data (Fictional Demonstration Records) ---------- */
const SEED_ALUMNI = [
  {
    id: 'alm-01', name: 'Ananya Iyer', email: 'ananya.iyer@alumni.edu', gradYear: 2018, batch: '2016–2020',
    branch: 'Computer Science', company: 'Atlassian India', role: 'Principal Software Engineer',
    profession: 'Software Engineer', location: 'Bangalore', photo: 'assets/images/alumni-01.jpg',
    bio: 'Leads distributed collaboration infrastructure teams serving millions of developers globally. Passionate about mentoring women in systems engineering and open-source tooling.',
    skills: ['Distributed Systems', 'Go', 'React', 'Kubernetes', 'System Design'],
    education: 'B.Tech Computer Science, Aurora Institute of Technology (2018)',
    linkedin: 'https://linkedin.com', github: 'https://github.com', website: 'https://example.edu'
  },
  {
    id: 'alm-02', name: 'Karthik Subramanian', email: 'karthik.s@alumni.edu', gradYear: 2014, batch: '2010–2015',
    branch: 'Data Science & AI', company: 'Microsoft Research', role: 'Lead Data Scientist',
    profession: 'Data Scientist', location: 'Hyderabad', photo: 'assets/images/alumni-02.jpg',
    bio: 'Works on multilingual NLP and responsible AI benchmarks for Indian languages. Published 18 peer-reviewed papers and regularly judges campus hackathons.',
    skills: ['Machine Learning', 'Python', 'PyTorch', 'NLP', 'MLOps'],
    education: 'B.Tech Computer Science (2014) · M.S. AI, IISc (2016)',
    linkedin: 'https://linkedin.com', github: 'https://github.com', website: ''
  },
  {
    id: 'alm-03', name: 'Meera Deshmukh', email: 'meera.d@alumni.edu', gradYear: 2015, batch: '2010–2015',
    branch: 'Mechanical Engg.', company: 'VayuGrid Energy', role: 'Co-Founder & CEO',
    profession: 'Entrepreneur', location: 'Mumbai', photo: 'assets/images/alumni-03.jpg',
    bio: 'Founded a clean-tech startup deploying smart solar microgrids across 120 rural communities in Maharashtra. Featured in Campus Founders 40 Under 40.',
    skills: ['Venture Building', 'CleanTech', 'Fundraising', 'Product Strategy', 'IoT'],
    education: 'B.Tech Mechanical Engineering, AIT (2015)',
    linkedin: 'https://linkedin.com', github: '', website: 'https://example.edu'
  },
  {
    id: 'alm-04', name: 'Dr. Arvind Nair', email: 'arvind.nair@alumni.edu', gradYear: 2011, batch: '2010–2015',
    branch: 'Biomedical Engg.', company: 'Apollo HealthTech Labs', role: 'Director of Clinical AI',
    profession: 'Healthcare Professional', location: 'Chennai', photo: 'assets/images/alumni-04.jpg',
    bio: 'Physician-engineer bridging diagnostic imaging and affordable point-of-care devices for tier-2 hospitals across South India.',
    skills: ['Medical Imaging', 'Biomedical Devices', 'Clinical Trials', 'Healthcare AI'],
    education: 'B.Tech Biomedical Engg. (2011) · M.D. Digital Health (2016)',
    linkedin: 'https://linkedin.com', github: '', website: ''
  },
  {
    id: 'alm-05', name: 'Priya Menon', email: 'priya.menon@alumni.edu', gradYear: 2019, batch: '2016–2020',
    branch: 'Electronics & Comm.', company: 'IIT Madras Research Park', role: 'Assistant Professor & Researcher',
    profession: 'Academician', location: 'Chennai', photo: 'assets/images/alumni-05.jpg',
    bio: 'Teaches VLSI design and low-power embedded architecture. Advises graduate fellowships and collaborates with alumni industry labs.',
    skills: ['VLSI Design', 'Embedded C', 'Academic Research', 'Curriculum Design'],
    education: 'B.Tech ECE (2019) · Ph.D. Microelectronics (2023)',
    linkedin: 'https://linkedin.com', github: '', website: 'https://example.edu'
  },
  {
    id: 'alm-06', name: 'Siddharth Rao', email: 'siddharth.rao@alumni.edu', gradYear: 2022, batch: '2021–2025',
    branch: 'Computer Science', company: 'Razorpay', role: 'Senior Backend Engineer',
    profession: 'Software Engineer', location: 'Bangalore', photo: 'assets/images/alumni-06.jpg',
    bio: 'Builds resilient high-throughput payment settlement pipelines and mentors final-year students on backend engineering interviews.',
    skills: ['Java', 'PostgreSQL', 'Redis', 'Microservices', 'AWS'],
    education: 'B.Tech Computer Science, AIT (2022)',
    linkedin: 'https://linkedin.com', github: 'https://github.com', website: ''
  },
  {
    id: 'alm-07', name: 'Neha Kulkarni', email: 'neha.k@alumni.edu', gradYear: 2021, batch: '2021–2025',
    branch: 'Data Science & AI', company: 'Flipkart', role: 'Staff Data Scientist',
    profession: 'Data Scientist', location: 'Bangalore', photo: 'assets/images/alumni-07.jpg',
    bio: 'Designs supply-chain forecasting and recommendation models operating at national e-commerce scale.',
    skills: ['Time Series', 'SQL', 'Spark', 'Experimentation', 'Python'],
    education: 'B.Tech Data Science & AI, AIT (2021)',
    linkedin: 'https://linkedin.com', github: 'https://github.com', website: ''
  },
  {
    id: 'alm-08', name: 'Rohan Malhotra', email: 'rohan.m@alumni.edu', gradYear: 2013, batch: '2010–2015',
    branch: 'Computer Science', company: 'FinBridge Capital', role: 'Founder & Managing Partner',
    profession: 'Entrepreneur', location: 'Delhi', photo: 'assets/images/alumni-08.jpg',
    bio: 'Built and exited an enterprise SaaS company before launching an early-stage seed fund focused on university spinouts.',
    skills: ['Angel Investing', 'SaaS GTM', 'Leadership', 'M&A'],
    education: 'B.Tech Computer Science, AIT (2013)',
    linkedin: 'https://linkedin.com', github: '', website: 'https://example.edu'
  },
  {
    id: 'alm-09', name: 'Dr. Kavita Sharma', email: 'kavita.s@alumni.edu', gradYear: 2016, batch: '2016–2020',
    branch: 'Biomedical Engg.', company: 'AIIMS Innovation Cell', role: 'Senior Telehealth Specialist',
    profession: 'Healthcare Professional', location: 'Delhi', photo: 'assets/images/alumni-09.jpg',
    bio: 'Champions remote maternal healthcare diagnostics and digital health interoperability programs across northern India.',
    skills: ['Telemedicine', 'Public Health', 'FHIR Standards', 'Research'],
    education: 'B.Tech Biomedical Engg., AIT (2016)',
    linkedin: 'https://linkedin.com', github: '', website: ''
  },
  {
    id: 'alm-10', name: 'Vikramaditya Joshi', email: 'vikram.j@alumni.edu', gradYear: 2017, batch: '2016–2020',
    branch: 'Mechanical Engg.', company: 'Tata Elxsi', role: 'EV Systems Architect',
    profession: 'Software Engineer', location: 'Mumbai', photo: 'assets/images/alumni-10.jpg',
    bio: 'Leads embedded software safety architecture for next-generation electric passenger vehicles and connected mobility.',
    skills: ['Embedded Systems', 'AUTOSAR', 'C++', 'Battery Telemetry'],
    education: 'B.Tech Mechanical Engineering, AIT (2017)',
    linkedin: 'https://linkedin.com', github: '', website: ''
  },
  {
    id: 'alm-11', name: 'Divya Krishnan', email: 'divya.k@alumni.edu', gradYear: 2023, batch: '2021–2025',
    branch: 'Data Science & AI', company: 'Deloitte Analytics', role: 'Applied AI Engineer',
    profession: 'Data Scientist', location: 'Hyderabad', photo: 'assets/images/alumni-11.jpg',
    bio: 'Helps enterprise healthcare and financial organizations adopt reliable retrieval-augmented generation and governance pipelines.',
    skills: ['GenAI', 'LangChain', 'Data Engineering', 'FastAPI'],
    education: 'B.Tech Data Science & AI, AIT (2023)',
    linkedin: 'https://linkedin.com', github: 'https://github.com', website: ''
  },
  {
    id: 'alm-12', name: 'Prof. Rajesh Verma', email: 'rajesh.v@alumni.edu', gradYear: 2012, batch: '2010–2015',
    branch: 'Electronics & Comm.', company: 'Aurora Institute of Technology', role: 'Dean of Alumni & Research',
    profession: 'Academician', location: 'Delhi', photo: 'assets/images/alumni-12.jpg',
    bio: 'Returned to his alma mater to lead industry-sponsored robotics research, accreditation initiatives, and global alumni relations.',
    skills: ['Robotics', 'Signal Processing', 'Grants', 'Mentoring'],
    education: 'B.Tech ECE (2012) · Ph.D. Robotics (2017)',
    linkedin: 'https://linkedin.com', github: '', website: ''
  },
  {
    id: 'alm-13', name: 'Aditya Reddy', email: 'aditya.r@alumni.edu', gradYear: 2024, batch: '2021–2025',
    branch: 'Computer Science', company: 'PulseCart Studio', role: 'Founder & Product Lead',
    profession: 'Entrepreneur', location: 'Hyderabad', photo: 'assets/images/alumni-13.jpg',
    bio: 'Started building indie retail analytics software in his senior year dorm room; now serves 140+ D2C brands nationwide.',
    skills: ['Product Design', 'Growth', 'TypeScript', 'Customer Discovery'],
    education: 'B.Tech Computer Science, AIT (2024)',
    linkedin: 'https://linkedin.com', github: 'https://github.com', website: ''
  },
  {
    id: 'alm-14', name: 'Nikita Banerjee', email: 'nikita.b@alumni.edu', gradYear: 2020, batch: '2016–2020',
    branch: 'Biomedical Engg.', company: 'Fortis Diagnostics', role: 'Biomedical Data Lead',
    profession: 'Healthcare Professional', location: 'Mumbai', photo: 'assets/images/alumni-14.jpg',
    bio: 'Applies wearable telemetry and predictive triage analytics to reduce hospital readmission rates across western India.',
    skills: ['Biostatistics', 'Health Informatics', 'R', 'SQL'],
    education: 'B.Tech Biomedical Engg., AIT (2020)',
    linkedin: 'https://linkedin.com', github: '', website: ''
  }
];

const SEED_EVENTS = [
  {
    id: 'evt-01', title: 'Annual Global Alumni Homecoming 2027', category: 'Reunion',
    date: '2027-01-24', time: '09:30 AM – 06:00 PM', location: 'Main Campus Auditorium, Chennai',
    mode: 'In-Person', image: 'assets/images/event-graduation.jpg',
    description: 'Reconnect with classmates across all batches, tour the new Innovation Block, attend keynote panels, and celebrate distinguished alumni awards.',
    rsvps: ['ananya.iyer@alumni.edu', 'rohit.varma@student.edu'], capacity: 450
  },
  {
    id: 'evt-02', title: 'AI & Systems Engineering Career Summit', category: 'Career',
    date: '2027-02-08', time: '02:00 PM – 05:30 PM', location: 'Hybrid · Zoom & Seminar Hall B',
    mode: 'Hybrid', image: 'assets/images/event-conference.jpg',
    description: 'Senior alumni engineers from Atlassian, Microsoft, and Flipkart share real-world architecture insights, resume clinics, and live mock interviews.',
    rsvps: ['rohit.varma@student.edu'], capacity: 300
  },
  {
    id: 'evt-03', title: 'Campus Founders Demo Day & Pitch Mixer', category: 'Entrepreneurship',
    date: '2027-02-21', time: '04:00 PM – 07:30 PM', location: 'Alumni Incubator, Bangalore Hub',
    mode: 'In-Person', image: 'assets/images/event-startup.jpg',
    description: 'Meet 10 student-led startups pitching for seed grants, angel feedback, and mentorship from alumni founders and venture partners.',
    rsvps: [], capacity: 120
  },
  {
    id: 'evt-04', title: 'Healthcare Innovation & MedTech Fireside Chat', category: 'Webinar',
    date: '2027-03-06', time: '06:30 PM – 08:00 PM', location: 'Online Live Stream',
    mode: 'Virtual', image: 'assets/images/event-auditorium.jpg',
    description: 'Dr. Arvind Nair and Dr. Kavita Sharma explore careers combining clinical medicine, diagnostic imaging, and accessible rural telehealth.',
    rsvps: [], capacity: 500
  },
  {
    id: 'evt-05', title: 'Mumbai Chapter Networking Brunch', category: 'Networking',
    date: '2027-03-19', time: '11:00 AM – 02:00 PM', location: 'Bandra Kurla Complex Lounge, Mumbai',
    mode: 'In-Person', image: 'assets/images/hero-campus.jpg',
    description: 'Casual Saturday meetup for Mumbai-based alumni and summer interns across software, finance, clean-tech, and healthcare.',
    rsvps: [], capacity: 80
  },
  {
    id: 'evt-06', title: 'Batch of 2016 Decade Reunion (Past)', category: 'Reunion',
    date: '2026-09-14', time: '10:00 AM – 04:00 PM', location: 'Central Quad, Campus',
    mode: 'In-Person', image: 'assets/images/campus-building.jpg',
    description: 'Celebrated 10 years of the 2016 graduating class with campus memory walks, scholarship pledges, and faculty tributes.',
    rsvps: ['ananya.iyer@alumni.edu'], capacity: 200
  },
  {
    id: 'evt-07', title: 'Resume & Open-Source Bootcamp (Past)', category: 'Career',
    date: '2026-10-28', time: '05:00 PM – 07:00 PM', location: 'Online Live Workshop',
    mode: 'Virtual', image: 'assets/images/gallery-study.jpg',
    description: 'Interactive portfolio review and first-PR workshop mentored by 12 recent alumni engineers.',
    rsvps: [], capacity: 250
  }
];

const SEED_JOBS = [
  {
    id: 'job-01', title: 'Frontend Software Engineer (UI Platform)', company: 'Atlassian India',
    location: 'Bangalore', type: 'Full-Time', salary: '₹22 – ₹34 LPA',
    skills: ['JavaScript', 'TypeScript', 'CSS3', 'Accessibility'],
    description: 'Build high-performance design systems and collaborative workspace interfaces used by teams worldwide.',
    postedBy: 'Ananya Iyer (2018)', postedDate: '2026-12-18'
  },
  {
    id: 'job-02', title: 'Data Science Intern (Summer 2027)', company: 'Flipkart',
    location: 'Bangalore', type: 'Internship', salary: '₹65,000 / month',
    skills: ['Python', 'SQL', 'Statistics', 'Machine Learning'],
    description: 'Six-month applied internship working alongside alumni mentors on ranking, demand forecasting, and A/B testing.',
    postedBy: 'Neha Kulkarni (2021)', postedDate: '2026-12-20'
  },
  {
    id: 'job-03', title: 'Backend Engineer – Payments Core', company: 'Razorpay',
    location: 'Bangalore', type: 'Full-Time', salary: '₹18 – ₹28 LPA',
    skills: ['Java', 'Go', 'PostgreSQL', 'Redis'],
    description: 'Design resilient, observable APIs handling real-time UPI and merchant settlements at national scale.',
    postedBy: 'Siddharth Rao (2022)', postedDate: '2026-12-15'
  },
  {
    id: 'job-04', title: 'Applied AI Engineer', company: 'Deloitte Analytics',
    location: 'Hyderabad', type: 'Full-Time', salary: '₹14 – ₹22 LPA',
    skills: ['Python', 'GenAI', 'FastAPI', 'Vector DBs'],
    description: 'Prototype and productionize enterprise AI copilots with strong evaluation pipelines and security guardrails.',
    postedBy: 'Divya Krishnan (2023)', postedDate: '2026-12-22'
  },
  {
    id: 'job-05', title: 'Biomedical Data Analyst', company: 'Apollo HealthTech Labs',
    location: 'Chennai', type: 'Full-Time', salary: '₹10 – ₹16 LPA',
    skills: ['SQL', 'Python', 'Biostatistics', 'Power BI'],
    description: 'Analyze diagnostic imaging cohorts and telehealth patient journeys to improve rural screening speed.',
    postedBy: 'Dr. Arvind Nair (2011)', postedDate: '2026-12-12'
  },
  {
    id: 'job-06', title: 'EV Embedded Systems Intern', company: 'Tata Elxsi',
    location: 'Mumbai', type: 'Internship', salary: '₹35,000 / month',
    skills: ['C++', 'Embedded C', 'CAN Bus', 'RTOS'],
    description: 'Hands-on exposure to battery management telemetry and automotive safety verification workflows.',
    postedBy: 'Vikramaditya Joshi (2017)', postedDate: '2026-12-19'
  },
  {
    id: 'job-07', title: 'Product & Growth Associate', company: 'PulseCart Studio',
    location: 'Remote', type: 'Full-Time', salary: '₹9 – ₹14 LPA',
    skills: ['Product Analytics', 'Figma', 'SQL', 'User Research'],
    description: 'Work directly with the founding team to launch self-serve analytics dashboards for D2C commerce founders.',
    postedBy: 'Aditya Reddy (2024)', postedDate: '2026-12-21'
  },
  {
    id: 'job-08', title: 'Research Fellow – Microelectronics', company: 'IIT Madras Research Park',
    location: 'Chennai', type: 'Fellowship', salary: '₹50,000 / month',
    skills: ['VLSI', 'Verilog', 'Academic Writing', 'Python'],
    description: 'One-year paid research fellowship contributing to ultra-low-power sensor chips with publication support.',
    postedBy: 'Priya Menon (2019)', postedDate: '2026-12-10'
  }
];

const SEED_MENTORS = [
  { id: 'mnt-01', alumniId: 'alm-01', experience: '8+ yrs', expertise: ['Backend & Systems', 'Career Switching', 'Interview Prep'], availability: '2 slots open', rate: 'Volunteer Alumni Mentor' },
  { id: 'mnt-02', alumniId: 'alm-02', experience: '12+ yrs', expertise: ['Machine Learning', 'Higher Studies / MS', 'Research Papers'], availability: '1 slot open', rate: 'Volunteer Alumni Mentor' },
  { id: 'mnt-03', alumniId: 'alm-03', experience: '11+ yrs', expertise: ['Startup Fundraising', 'CleanTech', 'Product Strategy'], availability: '3 slots open', rate: 'Volunteer Alumni Mentor' },
  { id: 'mnt-04', alumniId: 'alm-04', experience: '15+ yrs', expertise: ['MedTech Careers', 'Clinical AI', 'Healthcare Leadership'], availability: '1 slot open', rate: 'Volunteer Alumni Mentor' },
  { id: 'mnt-05', alumniId: 'alm-05', experience: '7+ yrs', expertise: ['Ph.D. Guidance', 'VLSI & Hardware', 'Fellowships'], availability: '2 slots open', rate: 'Volunteer Alumni Mentor' },
  { id: 'mnt-06', alumniId: 'alm-06', experience: '4+ yrs', expertise: ['DSA & Placements', 'Backend APIs', 'First-Job Growth'], availability: '3 slots open', rate: 'Volunteer Alumni Mentor' }
];

const SEED_MENTOR_REQUESTS = [
  {
    id: 'req-01', mentorId: 'mnt-01', mentorName: 'Ananya Iyer',
    studentName: 'Rohit Varma', studentEmail: 'rohit.varma@student.edu',
    topic: 'System Design & Internships', message: 'Would love guidance on transitioning from campus web projects to scalable distributed backend roles.',
    status: 'Pending', createdAt: '2026-12-20'
  },
  {
    id: 'req-02', mentorId: 'mnt-02', mentorName: 'Karthik Subramanian',
    studentName: 'Sneha Pillai', studentEmail: 'sneha.p@student.edu',
    topic: 'Research Paper Review', message: 'Preparing a low-resource Tamil NLP paper for submission and hoping for feedback on methodology.',
    status: 'Accepted', createdAt: '2026-12-14'
  },
  {
    id: 'req-03', mentorId: 'mnt-06', mentorName: 'Siddharth Rao',
    studentName: 'Harish Gowda', studentEmail: 'harish.g@student.edu',
    topic: 'Final-Year Placement Prep', message: 'Seeking advice on structuring backend portfolio projects and mock interview schedules.',
    status: 'Completed', createdAt: '2026-11-28'
  }
];

const SEED_CAMPAIGNS = [
  {
    id: 'cmp-01', title: 'Next-Gen AI & Computing Research Lab', category: 'Infrastructure',
    description: 'Equip a 60-seat GPU cluster and collaborative robotics studio accessible to all undergraduate researchers and capstone teams.',
    target: 2500000, raised: 1840000, donors: 142, image: 'assets/images/campaign-lab.jpg', deadline: '2027-04-30'
  },
  {
    id: 'cmp-02', title: 'First-Generation Merit Scholarship Fund', category: 'Scholarships',
    description: 'Provide full tuition, laptop grants, and hostel stipends for 25 outstanding first-generation engineering students every academic year.',
    target: 1500000, raised: 1125000, donors: 218, image: 'assets/images/campaign-library.jpg', deadline: '2027-03-31'
  },
  {
    id: 'cmp-03', title: 'Student Innovation & Startup Incubator', category: 'Entrepreneurship',
    description: 'Fund prototype grants, legal mentorship, and cloud credits for student founders building climate, SaaS, and education ventures.',
    target: 1200000, raised: 690000, donors: 87, image: 'assets/images/campaign-incubator.jpg', deadline: '2027-05-15'
  },
  {
    id: 'cmp-04', title: 'Campus Digital Mentorship & Wellness Hub', category: 'Community',
    description: 'Upgrade hybrid mentoring studios, career counseling rooms, and rural telehealth outreach kits run by alumni volunteers.',
    target: 800000, raised: 540000, donors: 96, image: 'assets/images/campaign-mentorship.jpg', deadline: '2027-06-30'
  }
];

const SEED_ANNOUNCEMENTS = [
  { id: 'ann-01', title: 'Registrations Open for Annual Homecoming 2027', category: 'Events', date: '2026-12-22', body: 'Early-bird alumni passes and campus accommodation requests are now live in the Events portal.' },
  { id: 'ann-02', title: 'VayuGrid Energy Raises Series A Led by Alumni Fund', category: 'Spotlight', date: '2026-12-16', body: 'Co-founded by Meera Deshmukh (2015), VayuGrid has scaled clean solar microgrids past 120 villages.' },
  { id: 'ann-03', title: 'First-Gen Scholarship Crosses 75% Funding Milestone', category: 'Fundraising', date: '2026-12-11', body: 'Over 218 alumni donors have contributed ₹11.25 Lakh toward next semester’s incoming scholar cohort.' },
  { id: 'ann-04', title: 'Spring 2027 Mentorship Cohort Matching Now Live', category: 'Mentorship', date: '2026-12-05', body: 'Students can now submit mentorship goals across AI, Systems, Startups, Hardware, and MedTech tracks.' },
  { id: 'ann-05', title: '8 New Alumni-Referred Internships Added to Job Board', category: 'Careers', date: '2026-11-29', body: 'Verified referrals from Atlassian, Flipkart, Razorpay, Deloitte, and IIT Madras Research Park are open.' }
];

const SEED_STORIES = [
  {
    name: 'Meera Deshmukh', batch: 'Batch of 2015 · CEO, VayuGrid Energy', photo: 'assets/images/alumni-03.jpg',
    quote: 'Meeting our first seed advisor at an Aurora alumni mixer completely reshaped our company trajectory. Giving back to current student founders is the highlight of my year.'
  },
  {
    name: 'Ananya Iyer', batch: 'Batch of 2018 · Principal Engineer, Atlassian', photo: 'assets/images/alumni-01.jpg',
    quote: 'My mentor from the 2012 batch spent four weekends reviewing my first distributed-systems design doc. Now I proudly mentor final-year students navigating the same leap.'
  },
  {
    name: 'Dr. Arvind Nair', batch: 'Batch of 2011 · Director, Apollo HealthTech Labs', photo: 'assets/images/alumni-04.jpg',
    quote: 'The interdisciplinary friendships formed between biomedical and CS students on campus became the foundation of our rural diagnostic imaging initiative.'
  }
];

const SEED_GALLERY = [
  { src: 'assets/images/campus-building.jpg', caption: 'Innovation & Engineering Block' },
  { src: 'assets/images/event-graduation.jpg', caption: 'Convocation Celebration' },
  { src: 'assets/images/event-conference.jpg', caption: 'Annual Alumni Tech Summit' },
  { src: 'assets/images/gallery-campus-walk.jpg', caption: 'Evening Walk on Main Quad' }
];

const SEED_USERS = [
  { id: 'usr-admin', name: 'Prof. Rajesh Verma', email: 'admin@auroraalumni.edu', passwordHash: encodeDemoPass('Admin@123'), role: 'Admin', department: 'Electronics & Comm.', gradYear: 2012, alumniId: 'alm-12' },
  { id: 'usr-alumni', name: 'Ananya Iyer', email: 'ananya.iyer@alumni.edu', passwordHash: encodeDemoPass('Alumni@123'), role: 'Alumni', department: 'Computer Science', gradYear: 2018, alumniId: 'alm-01' },
  { id: 'usr-student', name: 'Rohit Varma', email: 'rohit.varma@student.edu', passwordHash: encodeDemoPass('Student@123'), role: 'Student', department: 'Computer Science', gradYear: 2027, alumniId: null }
];

/* ---------- LocalStorage DB Wrapper ---------- */
const DB = {
  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  write(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  },
  seed() {
    if (!localStorage.getItem(ANP_KEYS.ALUMNI)) this.write(ANP_KEYS.ALUMNI, SEED_ALUMNI);
    if (!localStorage.getItem(ANP_KEYS.EVENTS)) this.write(ANP_KEYS.EVENTS, SEED_EVENTS);
    if (!localStorage.getItem(ANP_KEYS.JOBS)) this.write(ANP_KEYS.JOBS, SEED_JOBS);
    if (!localStorage.getItem(ANP_KEYS.APPLICATIONS)) this.write(ANP_KEYS.APPLICATIONS, []);
    if (!localStorage.getItem(ANP_KEYS.MENTORS)) this.write(ANP_KEYS.MENTORS, SEED_MENTORS);
    if (!localStorage.getItem(ANP_KEYS.MENTOR_REQUESTS)) this.write(ANP_KEYS.MENTOR_REQUESTS, SEED_MENTOR_REQUESTS);
    if (!localStorage.getItem(ANP_KEYS.CAMPAIGNS)) this.write(ANP_KEYS.CAMPAIGNS, SEED_CAMPAIGNS);
    if (!localStorage.getItem(ANP_KEYS.DONATIONS)) this.write(ANP_KEYS.DONATIONS, []);
    if (!localStorage.getItem(ANP_KEYS.ANNOUNCEMENTS)) this.write(ANP_KEYS.ANNOUNCEMENTS, SEED_ANNOUNCEMENTS);
    if (!localStorage.getItem(ANP_KEYS.EMAILS)) this.write(ANP_KEYS.EMAILS, []);
    if (!localStorage.getItem(ANP_KEYS.USERS)) this.write(ANP_KEYS.USERS, SEED_USERS);
  },
  getSession() { return this.read(ANP_KEYS.SESSION, null); },
  setSession(user) {
    if (!user) localStorage.removeItem(ANP_KEYS.SESSION);
    else this.write(ANP_KEYS.SESSION, { id: user.id, name: user.name, email: user.email, role: user.role, department: user.department, gradYear: user.gradYear, alumniId: user.alumniId || null });
  },
  getAlumni() { return this.read(ANP_KEYS.ALUMNI, []); },
  getEvents() { return this.read(ANP_KEYS.EVENTS, []); },
  getJobs() { return this.read(ANP_KEYS.JOBS, []); },
  getMentors() { return this.read(ANP_KEYS.MENTORS, []); },
  getMentorRequests() { return this.read(ANP_KEYS.MENTOR_REQUESTS, []); },
  getCampaigns() { return this.read(ANP_KEYS.CAMPAIGNS, []); },
  getAnnouncements() { return this.read(ANP_KEYS.ANNOUNCEMENTS, []); },
  getUsers() { return this.read(ANP_KEYS.USERS, []); },
  getApplications() { return this.read(ANP_KEYS.APPLICATIONS, []); },
  getDonations() { return this.read(ANP_KEYS.DONATIONS, []); },
  getEmails() { return this.read(ANP_KEYS.EMAILS, []); }
};

DB.seed();

/* ---------- Toast & Simulated Email Notification ---------- */
function showToast(msg, type = 'info') {
  let box = document.getElementById('toast-container');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toast-container';
    box.className = 'toast-container';
    box.setAttribute('aria-live', 'polite');
    document.body.appendChild(box);
  }
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = esc(msg);
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.22s ease';
    setTimeout(() => el.remove(), 240);
  }, 3200);
}

function logSimulatedEmail(to, subject, body) {
  const logs = DB.getEmails();
  logs.unshift({ id: uid('mail'), to, subject, body, sentAt: new Date().toLocaleString('en-IN') });
  DB.write(ANP_KEYS.EMAILS, logs.slice(0, 50));
}

/* ---------- CSV Download Helper ---------- */
function downloadCSV(filename, headers, rows) {
  const escapeCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`Downloaded ${filename}`, 'success');
}

/* ---------- Shared Modal Helper ---------- */
function openModal(title, bodyHtml, footHtml = '') {
  let overlay = document.getElementById('app-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'app-modal';
    overlay.className = 'modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-head">
          <h3 id="app-modal-title"></h3>
          <button type="button" class="icon-btn" id="app-modal-close" aria-label="Close modal">${ANP_ICONS.close}</button>
        </div>
        <div class="modal-body" id="app-modal-body"></div>
        <div class="modal-foot" id="app-modal-foot"></div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    overlay.querySelector('#app-modal-close').addEventListener('click', closeModal);
  }
  overlay.querySelector('#app-modal-title').textContent = title;
  overlay.querySelector('#app-modal-body').innerHTML = bodyHtml;
  const foot = overlay.querySelector('#app-modal-foot');
  foot.innerHTML = footHtml;
  foot.style.display = footHtml ? 'flex' : 'none';
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('app-modal');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- Dark Mode ---------- */
function applySavedTheme() {
  const theme = localStorage.getItem(ANP_KEYS.THEME) || 'light';
  document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(ANP_KEYS.THEME, next);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.innerHTML = next === 'dark' ? ANP_ICONS.sun : ANP_ICONS.moon;
    btn.title = next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  });
  if (typeof renderDashboardCharts === 'function' && document.body.dataset.page === 'dashboard') {
    renderDashboardCharts();
  }
}

applySavedTheme();

/* ---------- Shared Header, Drawer & Footer ---------- */
function renderShell() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const session = DB.getSession();
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  const navItems = [
    { href: 'index.html', label: 'Home' },
    { href: 'directory.html', label: 'Directory' },
    { href: 'events.html', label: 'Events' },
    { href: 'jobs.html', label: 'Jobs' },
    { href: 'mentorship.html', label: 'Mentorship' },
    { href: 'fundraising.html', label: 'Fundraising' },
    { href: 'dashboard.html', label: 'Dashboard' }
  ];

  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    const cleanParts = session ? session.name.split(' ').filter((w) => !/^(prof|dr|mr|ms|mrs)\.?$/i.test(w)) : [];
    const displayFirst = cleanParts[0] || (session ? session.name.split(' ')[0] : '');
    const initials = cleanParts.length ? cleanParts.map((w) => w[0]).join('').slice(0, 2).toUpperCase() : (session ? session.name.slice(0, 2).toUpperCase() : '');
    headerMount.innerHTML = `
      <header class="site-header" id="main-header">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="Aurora Alumni Network Home">
            <img src="assets/icons/logo.svg" alt="" class="brand-mark" />
            <span class="brand-text">
              <span class="brand-name">Aurora Alumni</span>
              <span class="brand-sub">Institute Network</span>
            </span>
          </a>

          <nav class="nav-links" aria-label="Primary navigation">
            ${navItems.map((n) => `<a href="${n.href}" class="nav-link ${page === n.href ? 'active' : ''}">${n.label}</a>`).join('')}
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" data-theme-toggle aria-label="Toggle dark mode" title="${isDark ? 'Switch to light mode' : 'Switch to dark mode'}">
              ${isDark ? ANP_ICONS.sun : ANP_ICONS.moon}
            </button>
            ${
              session
                ? `<a href="profile.html" class="user-chip" title="${esc(session.name)} (${esc(session.role)})">
                     <span class="user-chip-avatar">${esc(initials)}</span>
                     <span class="user-chip-label">${esc(displayFirst)}</span>
                   </a>`
                : `<a href="login.html" class="btn btn-outline btn-sm">Sign In</a>
                   <a href="register.html" class="btn btn-primary btn-sm">Join</a>`
            }
            <button type="button" class="icon-btn mobile-toggle" id="drawer-open-btn" aria-label="Open menu">
              ${ANP_ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <div class="drawer-backdrop" id="drawer-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile menu">
        <div class="drawer-head">
          <a href="index.html" class="brand">
            <img src="assets/icons/logo.svg" alt="" class="brand-mark" />
            <span class="brand-text"><span class="brand-name">Aurora Alumni</span></span>
          </a>
          <button type="button" class="icon-btn" id="drawer-close-btn" aria-label="Close menu">${ANP_ICONS.close}</button>
        </div>
        <div class="drawer-body">
          <nav class="drawer-nav">
            ${navItems.map((n) => `<a href="${n.href}" class="${page === n.href ? 'active' : ''}">${n.label}</a>`).join('')}
            <a href="profile.html" class="${page === 'profile.html' ? 'active' : ''}">My Profile</a>
          </nav>
        </div>
        <div class="drawer-foot">
          ${
            session
              ? `<button type="button" class="btn btn-outline btn-block btn-sm" onclick="logoutAccount()">Sign Out (${esc(session.role)})</button>`
              : `<a href="login.html" class="btn btn-outline btn-block btn-sm">Sign In</a>
                 <a href="register.html" class="btn btn-primary btn-block btn-sm">Register</a>`
          }
        </div>
      </aside>
    `;

    document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', toggleTheme));
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const toggleDrawer = (open) => {
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    document.getElementById('drawer-open-btn')?.addEventListener('click', () => toggleDrawer(true));
    document.getElementById('drawer-close-btn')?.addEventListener('click', () => toggleDrawer(false));
    backdrop?.addEventListener('click', () => toggleDrawer(false));
    window.addEventListener('scroll', () => {
      document.getElementById('main-header')?.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeModal(); toggleDrawer(false); }
    });
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand light">
                <img src="assets/icons/logo.svg" alt="" class="brand-mark" />
                <span class="brand-text">
                  <span class="brand-name">Aurora Alumni</span>
                  <span class="brand-sub">Institute Network</span>
                </span>
              </a>
              <p style="font-size:13.5px;margin-top:14px;color:rgba(241,245,249,0.7);max-width:300px;">
                Connecting graduates, current students, and faculty across careers, mentorship, reunions, and institutional giving.
              </p>
              <div class="social-row">
                <a href="https://linkedin.com" target="_blank" rel="noopener" class="social-btn" aria-label="LinkedIn">${ANP_ICONS.linkedin}</a>
                <a href="mailto:alumni@aurora-demo.edu" class="social-btn" aria-label="Email">${ANP_ICONS.mail}</a>
                <a href="index.html" class="social-btn" aria-label="Website">${ANP_ICONS.globe}</a>
              </div>
            </div>
            <div>
              <h3 class="footer-heading">Community</h3>
              <ul class="footer-links">
                <li><a href="directory.html">Alumni Directory</a></li>
                <li><a href="events.html">Events & Reunions</a></li>
                <li><a href="mentorship.html">Mentorship Program</a></li>
                <li><a href="fundraising.html">Giving & Campaigns</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-heading">Opportunities</h3>
              <ul class="footer-links">
                <li><a href="jobs.html">Job & Internship Board</a></li>
                <li><a href="profile.html">My Profile</a></li>
                <li><a href="dashboard.html">Admin Dashboard</a></li>
                <li><a href="login.html">Demo Sign In</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-heading">Contact Office</h3>
              <ul class="footer-links">
                <li>Aurora Institute of Technology</li>
                <li>12 Knowledge Park Road, Chennai 600036</li>
                <li>+91 44 2257 8400</li>
                <li>alumni@aurora-demo.edu</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} Aurora Alumni Network &middot; Task ID: WD-COL-005 (Data Alcott Systems Internship Demo).</span>
            <span>Frontend-only demo backed by LocalStorage.</span>
          </div>
        </div>
      </footer>
    `;
  }
}

function logoutAccount() {
  DB.setSession(null);
  showToast('Signed out successfully.');
  setTimeout(() => { window.location.href = 'index.html'; }, 350);
}

/* ---------- Shared Card Renderers ---------- */
function renderAlumniCard(a) {
  return `
    <article class="card card-hover alumni-card">
      <div class="alumni-card-top">
        <img src="${esc(a.photo)}" alt="${esc(a.name)}" class="avatar" loading="lazy" />
        <div style="min-width:0;">
          <h3 class="alumni-name">${esc(a.name)}</h3>
          <div class="alumni-role">${esc(a.role)}</div>
          <div style="font-size:12.5px;color:var(--primary);font-weight:600;">${esc(a.company)}</div>
        </div>
      </div>
      <div class="alumni-meta-list">
        <div class="alumni-meta-item">${ANP_ICONS.gradCap} <span>Class of ${esc(a.gradYear)} &middot; ${esc(a.branch)}</span></div>
        <div class="alumni-meta-item">${ANP_ICONS.briefcase} <span>${esc(a.profession)}</span></div>
        <div class="alumni-meta-item">${ANP_ICONS.mapPin} <span>${esc(a.location)}</span></div>
      </div>
      <div class="chip-row" style="margin-bottom:14px;">
        ${(a.skills || []).slice(0, 3).map((s) => `<span class="skill-chip">${esc(s)}</span>`).join('')}
      </div>
      <div class="alumni-card-foot">
        <span class="badge badge-blue">${esc(a.batch || getBatchBucket(a.gradYear))}</span>
        <a href="profile.html?id=${encodeURIComponent(a.id)}" class="btn btn-soft btn-sm">View Profile ${ANP_ICONS.arrowRight}</a>
      </div>
    </article>
  `;
}

function renderEventCardCompact(ev) {
  const d = new Date(ev.date + 'T00:00:00');
  const mon = isNaN(d) ? '' : d.toLocaleString('en-IN', { month: 'short' });
  const day = isNaN(d) ? '' : d.getDate();
  return `
    <article class="card card-hover event-card">
      <div class="event-media">
        <img src="${esc(ev.image)}" alt="${esc(ev.title)}" loading="lazy" />
        <div class="event-date-pill"><div class="month">${mon}</div><div class="day">${day}</div></div>
        <span class="badge badge-blue event-mode-badge">${esc(ev.mode)}</span>
      </div>
      <div class="event-body">
        <span class="badge badge-neutral" style="align-self:flex-start;margin-bottom:8px;">${esc(ev.category)}</span>
        <h3 class="event-title">${esc(ev.title)}</h3>
        <p class="event-desc">${esc(ev.description)}</p>
        <div class="alumni-meta-list" style="margin-top:0;">
          <div class="alumni-meta-item">${ANP_ICONS.clock} <span>${esc(ev.time)}</span></div>
          <div class="alumni-meta-item">${ANP_ICONS.mapPin} <span>${esc(ev.location)}</span></div>
        </div>
        <div class="event-foot">
          <span class="text-muted" style="font-size:12.5px;">${(ev.rsvps || []).length} registered</span>
          <a href="events.html" class="btn btn-primary btn-sm">Register</a>
        </div>
      </div>
    </article>
  `;
}

/* ---------- Home Page Initializer ---------- */
function initHomePage() {
  const alumni = DB.getAlumni();
  const events = DB.getEvents();
  const jobs = DB.getJobs();
  const campaigns = DB.getCampaigns();
  const totalRaised = campaigns.reduce((s, c) => s + (Number(c.raised) || 0), 0);

  const statsEl = document.getElementById('home-stats');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.users}</div><div><div class="stat-value">${alumni.length}</div><div class="stat-label">Verified Alumni Profiles</div></div></div>
      <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.calendar}</div><div><div class="stat-value">${events.length}</div><div class="stat-label">Reunions & Events</div></div></div>
      <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.briefcase}</div><div><div class="stat-value">${jobs.length}</div><div class="stat-label">Open Career Roles</div></div></div>
      <div class="stat-tile"><div class="stat-icon">${ANP_ICONS.heart}</div><div><div class="stat-value">₹${(totalRaised / 100000).toFixed(1)}L</div><div class="stat-label">Funds Raised (Demo)</div></div></div>
    `;
  }

  const featuredEl = document.getElementById('home-featured-alumni');
  if (featuredEl) featuredEl.innerHTML = alumni.slice(0, 4).map(renderAlumniCard).join('');

  const upcomingEl = document.getElementById('home-upcoming-events');
  if (upcomingEl) {
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
    upcomingEl.innerHTML = (upcoming.length ? upcoming : events.slice(0, 3)).map(renderEventCardCompact).join('');
  }

  const storiesEl = document.getElementById('home-stories');
  if (storiesEl) {
    storiesEl.innerHTML = SEED_STORIES.map((s) => `
      <article class="card story-card">
        <p class="story-quote">"${esc(s.quote)}"</p>
        <div style="display:flex;align-items:center;gap:12px;padding-top:12px;border-top:1px solid var(--border);">
          <img src="${esc(s.photo)}" alt="${esc(s.name)}" class="table-avatar" style="width:44px;height:44px;" />
          <div>
            <strong style="display:block;font-size:14px;">${esc(s.name)}</strong>
            <span class="text-muted" style="font-size:12px;">${esc(s.batch)}</span>
          </div>
        </div>
      </article>`).join('');
  }

  const galleryEl = document.getElementById('home-gallery');
  if (galleryEl) {
    galleryEl.innerHTML = SEED_GALLERY.map((g, i) => `
      <figure class="gallery-item" data-gallery-idx="${i}">
        <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" />
        <figcaption class="gallery-caption">${esc(g.caption)}</figcaption>
      </figure>`).join('');
    galleryEl.querySelectorAll('.gallery-item').forEach((item) => {
      item.addEventListener('click', () => {
        const g = SEED_GALLERY[Number(item.dataset.galleryIdx)];
        openModal(g.caption, `<img src="${esc(g.src)}" alt="${esc(g.caption)}" style="width:100%;border-radius:10px;" />`);
      });
    });
  }

  const annEl = document.getElementById('home-announcements');
  if (annEl) {
    annEl.innerHTML = DB.getAnnouncements().slice(0, 5).map((a) => `
      <article class="announcement-item">
        <div class="announcement-date-col">${esc(fmtDate(a.date))}</div>
        <div style="flex:1;">
          <div class="flex-between mb-1">
            <h3 style="font-size:15.5px;">${esc(a.title)}</h3>
            <span class="badge badge-blue">${esc(a.category)}</span>
          </div>
          <p class="text-muted" style="font-size:13.5px;">${esc(a.body)}</p>
        </div>
      </article>`).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderShell();
  const page = document.body.dataset.page;
  if (page === 'home') initHomePage();
  if (page === 'login' && typeof initLoginPage === 'function') initLoginPage();
  if (page === 'register' && typeof initRegisterPage === 'function') initRegisterPage();
  if (page === 'directory' && typeof initDirectoryPage === 'function') initDirectoryPage();
  if (page === 'events' && typeof initEventsPage === 'function') initEventsPage();
  if (page === 'jobs' && typeof initJobsPage === 'function') initJobsPage();
  if (page === 'mentorship' && typeof initMentorshipPage === 'function') initMentorshipPage();
  if (page === 'fundraising' && typeof initFundraisingPage === 'function') initFundraisingPage();
  if (page === 'profile' && typeof initProfilePage === 'function') initProfilePage();
  if (page === 'dashboard' && typeof initDashboardPage === 'function') initDashboardPage();
});
