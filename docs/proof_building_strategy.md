# Day-Wise Proof Building Strategy 📈

This document provides a 7-day development plan to build and commit your code step-by-step. Committing regularly shows clean git habits, which is highly appreciated by hiring managers and recruiters looking at your GitHub profile.

---

## Day 1: Project Setup & Initialization
*   **What to do:** Initialize git repository, structure folders (`client/` and `server/`), create configuration files, set up `.gitignore`, and install package dependencies.
*   **Commit Target:** Create a root directory, configure `.gitignore` and `README.md`.
*   **Suggested Commit Message:**
    ```bash
    git commit -m "chore: initial project structure, setup package configs and gitignore"
    ```
*   **Screenshots to save:** Terminal showing folder structure or a screenshot of the folder directory.

## Day 2: Database Configuration & Models
*   **What to do:** Create `server/config/db.js` for MongoDB, set up environment variables in `.env.example`, and write schema files for `User.js` and `JobApplication.js`.
*   **Commit Target:** Push mongoose database connection logic and database model schemas.
*   **Suggested Commit Message:**
    ```bash
    git commit -m "feat: implement database config and Mongoose User & JobApplication schemas"
    ```
*   **Screenshots to save:** MongoDB Compass showing the collections structured or the Mongoose model files in your code editor.

## Day 3: Backend Authentication & Controller Setup
*   **What to do:** Implement JWT auth middleware, create user registration/login routes and write password crypt encryption handlers.
*   **Commit Target:** Add login/registration controllers and auth routes.
*   **Suggested Commit Message:**
    ```bash
    git commit -m "feat: add user registration/login routes with JWT auth and crypt hashing"
    ```
*   **Screenshots to save:** Postman or API testing tool testing the register / login endpoints and showing a returned `token`.

## Day 4: Job CRUD & Subdocuments Controller
*   **What to do:** Build controllers for job application updates, nested task creation, note additions, contact creations, and ICS calendar exports.
*   **Commit Target:** Add CRUD APIs for applications, tasks, notes, and contacts.
*   **Suggested Commit Message:**
    ```bash
    git commit -m "feat: implement Job Application CRUD, task trackers, notes, and contacts endpoints"
    ```
*   **Screenshots to save:** Postman or API client making a successful `POST` request to add a job and returning the structured JSON.

## Day 5: Local Keyword Extractor & Stats Analytics API
*   **What to do:** Write the regex heuristics logic for skill extraction inside jobController, and implement dashboard metrics (response rate, funnel counts, weekly velocity aggregations) in statsController.
*   **Commit Target:** Add NLP skill extraction and stats aggregation routes.
*   **Suggested Commit Message:**
    ```bash
    git commit -m "feat: implement regex keyword extraction and dashboard analytics aggregates"
    ```
*   **Screenshots to save:** Postman request checking `/api/stats/dashboard` showing computed funnel and response rate JSON.

## Day 6: Frontend Pages, Auth Context, & Route Guardian
*   **What to do:** Scaffold Vite frontend, configure Tailwind styles, write `AuthContext` API, build Auth Guard routes, and design landing, registration and login pages.
*   **Commit Target:** Push client router, auth context, layout sheets, and auth forms.
*   **Suggested Commit Message:**
    ```bash
    git commit -m "feat: scaffold react Vite frontend, add auth context and design signup/signin pages"
    ```
*   **Screenshots to save:** Browser rendering the Landing, Login, or Register page.

## Day 7: Kanban Board, Detail Drawer, Reports & Final Integration
*   **What to do:** Build the visual Kanban board columns, code the drawer side panel (tasks, calendar invite generation, notes logging, and skill extraction trigger), integrate search filters, and add reports charts.
*   **Commit Target:** Connect frontend pages to backend APIs, polish design aesthetics, write final reports, and run test verification.
*   **Suggested Commit Message:**
    ```bash
    git commit -m "feat: build kanban board, drawer details panel, analytics reports, and complete API integration"
    ```
*   **Screenshots to save:** Dashboard with job cards, detail drawer open showing scanned skills, reports page with line charts.
