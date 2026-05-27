# CareerPulse: Job Application Tracker Portal 🎯

[![MERN Stack](https://img.shields.github.io/badge/Stack-MERN-blue.svg)](https://mongodb.com)
[![License: MIT](https://img.shields.github.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**CareerPulse** is an industry-grade, full-stack Job Application Tracker Portal built to help job seekers, placement cells, and software engineering students coordinate their application lifecycle in one unified dashboard. It replaces scattered spreadsheets with an interactive visual pipeline, task checklists, calendar synchronizations, contact logs, and keyword heuristic scan tools.

---

## 1. Project Overview & Problem Statement

### The Problem
During job hunting, candidates apply to dozens of companies across multiple job portals (LinkedIn, Indeed, company pages, etc.). Juggling varying stages (OA, screening, technical rounds, HM interviews, offers), deadline dates, and recruiter contact details in spreadsheets or notes leads to:
*   **Missed Deadlines:** Overlooking online assessment links or interview response time windows.
*   **Context Loss:** Forgetting which resume variation was used or what specific requirements were in the Job Description (JD).
*   **Lack of Analytics:** Inability to visualize response rates, conversion funnel bottlenecks, and submission velocity.

### The Solution
**CareerPulse** centralizes the job search:
1.  **Kanban Visual Pipeline:** Seamlessly transition jobs across stages (Applied → OA → Interview → Offer).
2.  **Reminders & Calendar Sync:** Schedule follow-up tasks and export calendar-compatible `.ics` invites.
3.  **ATS Matcher Heuristics:** Match Job Descriptions (JD) against target industry keywords to identify skill gaps.
4.  **Analytics & Reports:** Monitor response rates and weekly submission velocity.

---

## 2. Tech Stack

*   **Frontend:** React.js (Vite), Tailwind CSS, React Router DOM, Recharts, Lucide Icons.
*   **Backend:** Node.js, Express.js, JWT Authentication, JSON Web Tokens, `ics` file generation.
*   **Database:** MongoDB, Mongoose ORM.
*   **Development Tools:** Concurrently, Git.

---

## 3. Project Architecture

```
                 +-----------------------+
                 |    React Frontend     |
                 | (Dashboard/Kanban/UI) |
                 +-----------+-----------+
                             |
                     HTTP API (JWT Auth)
                             |
                             v
                 +-----------------------+
                 |    Express Backend    |
                 | (Auth, CRUD, NLP Engine|
                 +-----------+-----------+
                             |
                       Mongoose ORM
                             |
                             v
                 +-----------------------+
                 |    MongoDB Database   |
                 | (Users & Applications) |
                 +-----------------------+
```

### Database Schema Flow
*   **User Collection:** Holds User profile login records (hashed password storage via `bcryptjs`).
*   **Job Application Collection:** Normalized document collection referencing `userId` with subdocument arrays for `tasks`, `notes`, and `contacts`.

---

## 4. Folder Structure

```
job-tracker-portal/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/      # UI components (KanbanBoard, AppCard, AppDrawer, StatsBanner, AddAppModal)
│   │   ├── pages/           # Pages (Landing, Login, Register, Dashboard, Reports)
│   │   ├── context/         # AuthContext state provider
│   │   ├── App.jsx          # Protected route wiring
│   │   ├── main.jsx         # Mount entrypoint
│   │   └── index.css        # Tailwind directives and animations
│   ├── package.json         # Client build and dependencies
│   └── vite.config.js       # Proxies API to backend (port 5000)
├── server/
│   ├── config/              # Mongoose DB connections
│   ├── controllers/         # Authentication and Job CRUD logic
│   ├── middleware/          # JWT authorization guards
│   ├── models/              # User.js & JobApplication.js models
│   ├── routes/              # Express endpoint mappings
│   ├── server.js            # Node express entry point
│   └── package.json         # Server dependencies
├── .gitignore               # Ignored dependencies & secrets
├── package.json             # Monorepo task runner script
└── README.md                # Project documentation
```

---

## 5. API Endpoints

### Authentication `/api/auth`
*   `POST /register` - Register a new user profile.
*   `POST /login` - Login user and return JWT.
*   `GET /me` - Get profile of the currently logged-in user. (Protected)

### Job Applications `/api/jobs` (All Protected)
*   `GET /` - Retrieve user job applications (Supports `?search=keyword` and `?stage=STAGE`).
*   `GET /:id` - Get details of a single job application.
*   `POST /` - Add a new job application.
*   `PUT /:id` - Update application details.
*   `DELETE /:id` - Remove a job application.
*   `POST /:id/extract-skills` - Run keyword parsing on the job description.
*   `POST /:id/notes` - Add a note to the job application.
*   `DELETE /:id/notes/:noteId` - Delete a specific note.
*   `POST /:id/tasks` - Add a task/deadline.
*   `PATCH /:id/tasks/:taskId` - Toggle task completion status.
*   `DELETE /:id/tasks/:taskId` - Delete a task.
*   `GET /:id/tasks/:taskId/ics` - Generate and download `.ics` calendar invitation.
*   `POST /:id/contacts` - Add recruiter contact details.
*   `DELETE /:id/contacts/:contactId` - Delete a recruiter contact.

### Statistics `/api/stats` (All Protected)
*   `GET /dashboard` - Compile funnel counts, response rates, and weekly application speed.

---

## 6. Installation & How to Run

### Prerequisites
*   [Node.js](https://nodejs.org/) installed (v16.0.0 or higher recommended).
*   [MongoDB](https://www.mongodb.com/) running locally (port 27017) or a MongoDB Atlas Cloud connection string.

### Setup Steps
1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/yourusername/job-tracker-portal.git
    cd job-tracker-portal
    ```

2.  **Install All Dependencies:**
    Use the root script to automatically run npm installs on the root, backend, and frontend folders:
    ```bash
    npm run install-all
    ```

3.  **Database Configuration:**
    Navigate to the `server/` directory and configure your `.env` variables (a default working `.env` file is pre-configured to connect to a local MongoDB instance `mongodb://127.0.0.1:27017/job_tracker`):
    ```env
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/job_tracker
    JWT_SECRET=default_secret_key_change_me_in_production
    ```

4.  **Run in Development Mode:**
    From the root directory, launch the client and server concurrently:
    ```bash
    npm run dev
    ```
    *   **Frontend Client:** Runs at [http://localhost:3000](http://localhost:3000)
    *   **Backend Server API:** Runs at [http://localhost:5000](http://localhost:5000)

---

## 7. Portfolio Simulation Guide
To present this project on GitHub as a high-quality "Proof of Work" element:
1.  **Register a Test User:** Sign up with a sample email (e.g., `student@test.com`).
2.  **Populate Sample Jobs:** Add 5 job applications (e.g., Google, Amazon, Meta, local startups) across various stages.
3.  **Demonstrate Stage Transitions:** Drag or update status cards from **Saved** to **OA** and then **Interview**.
4.  **Extract Skills:** Paste a real JD into the editor and hit **Scan JD** to view extracted tech tags.
5.  **Schedule Calendar Invites:** Create a task "Technical Interview", and click the **Download icon** to load the `.ics` file. Double-click it on Windows or Mac to watch it pop into your Calendar app.
6.  **Review Dashboard Analytics:** Open the **Reports & Analytics** page to display the pipeline charts.

---

## 8. Learning Outcomes & Professional Skills

By building this project, you demonstrate core full-stack competencies expected of MERN Stack and Software Engineers:
*   **Normalized Database Modeling:** Implementing relational architectures in MongoDB using nested subdocuments.
*   **Secured Session Authentication:** Implementing JWT tokens, hashing passwords via `bcryptjs`, and securing routes.
*   **Visual Board Development:** Designing Kanban flows and responsive state transitions in React.
*   **Data Visualization:** Utilizing Recharts to translate raw JSON logs into dashboards.
*   **Heuristics Parsing:** Implementing pattern-matching algorithms to process raw text.
*   **Calendar Protocol Integrations:** Constructing standard calendar-invite files.
