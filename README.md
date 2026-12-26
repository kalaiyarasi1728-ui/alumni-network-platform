# Aurora Alumni Network Platform

> **Task ID:** WD-COL-005  
> **Organization:** Data Alcott Systems — Web Development Internship  
> **Domain:** Education & Networking  
> **Tagline:** *Connecting Alumni. Inspiring Futures.*

A modern, responsive, interactive **Alumni Network Platform** built purely with **HTML5, CSS3, and Vanilla JavaScript** using `localStorage` for full client-side persistence.

---

## Project Objectives

- Connect college alumni, current students, and institutional administrators on a unified digital platform.
- Provide searchable alumni networking across graduation batches, branches, locations, and professions.
- Enable interactive event discovery, RSVP management, job/internship referrals, mentorship matching, and simulated fundraising campaigns.
- Deliver a complete **Admin Dashboard** with live statistics, native HTML5 Canvas charts, CRUD management tables, simulated email logs, and CSV exports.

---

## Technologies Used

- **HTML5** (semantic multi-page architecture)
- **CSS3** (custom properties, CSS Grid/Flexbox, responsive media queries, Light & Dark themes)
- **Vanilla JavaScript (ES6+)** (modular controllers, HTML5 Canvas charts, modal/toast system, CSV export)
- **LocalStorage API** (persistent demo database for alumni, events, jobs, mentorship requests, donations, users, announcements, theme, and simulated email logs)

*No React, Vue, Node.js, PHP, backend frameworks, or external databases are used.*

---

## Main Features

- **Home / Landing Page (`index.html`):** Campus hero banner, live platform statistics, featured alumni, upcoming events, success stories, interactive photo gallery lightbox, and news/announcements.
- **Alumni Directory (`directory.html`):** Search by name/company/profession; filter by batch (`2010–2015`, `2016–2020`, `2021–2025`), branch, location (`Chennai`, `Mumbai`, `Bangalore`, `Delhi`, `Hyderabad`), and profession; **Export CSV**.
- **Events Management (`events.html`):** Upcoming, Past, and My RSVPs tabs; search & filter by mode/category; RSVP modal with confirmation & simulated email log; **Create Event** modal.
- **Job & Internship Board (`jobs.html`):** Search & filter roles; **Post Opportunity** modal; simulated **Apply Now** modal with instant status tracking.
- **Mentorship Program (`mentorship.html`):** Mentor cards, **Student View**, **Mentor Inbox** (Accept / Decline / Mark Done actions), and mentorship request modal.
- **Fundraising (`fundraising.html`):** Live campaign progress bars, preset donation chips, simulated **Donate Now** modal with receipt ID, dynamic progress updates, and recent donor table.
- **Alumni Profile (`profile.html`):** Individual profile view (`?id=...`), education, skills, social links, and **Edit Profile** modal persisted to `localStorage`.
- **Admin Dashboard (`dashboard.html`):** KPI cards, **Canvas Bar Chart** (Alumni by Batch), **Canvas Donut Chart** (Alumni by Profession), full management tables (Alumni, Events CRUD, Jobs, Mentorship status updates, Campaigns, Announcements), Simulated Email Outbox, and **CSV Report Download**.
- **Bonus Features:** Dark mode toggle (persisted across reloads), toast notifications, form validation, empty states, photo lightbox, and responsive mobile navigation drawer.

---

## Folder Structure

```text
alumni-network-platform/
├── index.html
├── login.html
├── register.html
├── directory.html
├── events.html
├── jobs.html
├── mentorship.html
├── fundraising.html
├── profile.html
├── dashboard.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── dashboard.css
├── js/
│   ├── app.js
│   ├── auth.js
│   ├── directory.js
│   ├── events.js
│   ├── jobs.js
│   ├── mentorship.js
│   ├── fundraising.js
│   ├── profile.js
│   └── dashboard.js
├── assets/
│   ├── images/        # 26 local campus, event, campaign & portrait photos
│   └── icons/         # logo.svg brand mark
└── README.md
```

---

## Installation & Running Locally

1. Clone or download this repository/folder.
2. Open `index.html` directly in a browser, **or** run a local static server:
   ```bash
   cd alumni-network-platform
   python3 -m http.server 8080
   ```
3. Visit `http://localhost:8080/index.html`.

---

## Demo Account Credentials

> **Disclaimer:** Authentication, email notifications, job applications, and donations are **frontend-only simulations** stored in `localStorage`. Do not enter real passwords or payment details.

| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@auroraalumni.edu` | `Admin@123` |
| **Alumni** | `ananya.iyer@alumni.edu` | `Alumni@123` |
| **Student** | `rohit.varma@student.edu` | `Student@123` |

*(Quick-fill buttons for all three roles are built into `login.html`.)*

---

## Screenshots

Add screenshots of your deployment here before final internship submission:
- `screenshots/home-desktop.png`
- `screenshots/directory-filters.png`
- `screenshots/dashboard-charts.png`
- `screenshots/mobile-view.png`

---

## GitHub Pages Deployment

1. Push the contents of `alumni-network-platform/` to a public GitHub repository.
2. Go to **Settings → Pages → Build and deployment**.
3. Choose **Deploy from a branch** → select `main` and `/ (root)` → click **Save**.
4. Your live URL will appear at `https://<username>.github.io/<repo-name>/`.

---

*Built with fictional sample data for Task ID **WD-COL-005** (Data Alcott Systems Web Development Internship).*
