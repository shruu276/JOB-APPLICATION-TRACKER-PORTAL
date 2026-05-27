# Virtual Simulation Guide 🎯

This document guides you through simulating a real-world job search using your **CareerPulse** portal. Walking through this workflow helps verify the functionality of the system and prepares you for video demonstrations or screenshots to attach to your GitHub repository.

---

## Step 1: User Account Registration & Initial Setup
1.  Open your browser and navigate to [http://localhost:3000](http://localhost:3000).
2.  Click **Get Started** or **Sign Up** to navigate to the Register page.
3.  Sign up with a sample credential:
    *   **Name:** `Alex Candidate`
    *   **Email:** `alex@test.com`
    *   **Password:** `password123`
4.  Upon successful signup, the page will automatically redirect you to the **Job Search Board** dashboard.

---

## Step 2: Drafting and Cataloging Applications
Let's add different jobs in various initial stages:

1.  **Draft / Saved Stage:**
    *   Click **Add Job Application**.
    *   Fill out details:
        *   **Role Title:** `Frontend Developer`
        *   **Company:** `Netflix`
        *   **Location:** `Los Gatos, CA`
        *   **Source:** `Referral`
        *   **URL:** `https://jobs.netflix.com`
        *   **Initial Stage:** `Saved`
    *   Click **Create Application**. A card will immediately appear in the **Saved** column.
2.  **Applied Stage:**
    *   Click **Add Job Application**.
    *   Fill out details:
        *   **Role Title:** `Full Stack Engineer`
        *   **Company:** `Google`
        *   **Location:** `Remote`
        *   **Source:** `LinkedIn`
        *   **URL:** `https://google.com/careers`
        *   **Initial Stage:** `Applied`
        *   **Job Description:** Copy and paste a real job listing description text. Make sure it contains keywords like `React`, `Node.js`, `TypeScript`, `Git`, and `AWS`.
    *   Click **Create Application**.

---

## Step 3: Transitioning Applications & Managing Details
1.  Click on the **Google** card in the Kanban board.
2.  A details panel will slide in from the right.
3.  **Scan Job Description:**
    *   Navigate to the **Details** tab in the drawer.
    *   Click **Scan JD** in the **ATS Skills Matcher** card.
    *   Notice that skill badges matching the text (e.g., `React`, `TypeScript`, `Node.js`, `AWS`, `Git`) instantly render.
4.  **Logging a Recruiter Contact:**
    *   Navigate to the **Tasks & Contacts** tab.
    *   Under **Key Contacts**, fill out:
        *   **Name:** `Jane Smith`
        *   **Title:** `Technical Recruiter`
        *   **Email:** `janesmith@google.com`
    *   Click **Add New Contact**.
5.  **Setting an Interview Reminder & Downloading ICS:**
    *   Under **Action Items & Reminders**, add:
        *   **Title:** `Google Technical Screen Interview`
        *   **Due Date:** Pick a future date/time.
    *   Click the **Plus (+)** button.
    *   A task card is generated. Click the **Download (arrow-down)** icon on the task to download `reminder-[id].ics`.
    *   Double-click the downloaded file. It will automatically load in your Outlook, Calendar (Windows), or Apple Calendar app with the event details filled out!
6.  **Transition to Interview Stage:**
    *   Go back to the **Details** tab.
    *   Click **TECH** (Technical Round) in the stage selector buttons.
    *   Close the drawer. Notice that the Google card has instantly transitioned from the **Applied** column to the **Tech Round** column on the board!

---

## Step 4: Adding Notes and Simulating Rejections or Offers
1.  Click on the **Netflix** card.
2.  In the **Details** tab, transition the stage to **REJECTED** or **OFFER** to simulate different pipeline flows.
3.  Go to the **JD & Notes** tab.
4.  Write a reflection note: `Completed technical assessment on Hackerrank. Solved 2/2 algorithms questions.` and click **Save Note**.

---

## Step 5: Dashboard Analytics Verification
1.  In the top navigation bar, click **Reports & Analytics**.
2.  Analyze the charts:
    *   **Funnel Chart:** Displays bars representing how many applications are in Saved, Applied, Tech, and Offer stages.
    *   **Response Rate:** Shows the percentage of applications that progressed beyond the initial stages (Saved/Applied).
    *   **Velocity:** Displays a line chart tracking how many jobs you have cataloged over the past few weeks.

---

## Screenshots to Capture for Your GitHub README
To make your repository stand out visually, take and upload these screenshots to your repository's `/docs/` folder:
1.  **Register Page:** `docs/screenshot-register.png` (displays clean input fields and branding).
2.  **Dashboard Board:** `docs/screenshot-dashboard.png` (displays cards distributed across various Kanban columns).
3.  **Detail Drawer:** `docs/screenshot-drawer.png` (displays task checkbox, saved contacts, and highlighted skill badges).
4.  **Reports Page:** `docs/screenshot-reports.png` (displays Recharts line charts and response rate cards).
5.  **Calendar Invite Pop-up:** `docs/screenshot-calendar.png` (displays the exported ICS file opened in Outlook/macOS calendar).
6.  **MongoDB Compass Data:** `docs/screenshot-mongodb.png` (displays your user or job database collection schema logs).
