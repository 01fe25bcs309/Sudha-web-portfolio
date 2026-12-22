# Sudha — Web Technology Portfolio

A standalone Web Technology Portfolio built with **pure HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no bundlers, and no build step required.

- **Student:** Sudha
- **USN:** `01FE25BCS309`
- **Roll No:** `528`
- **Semester:** 3rd Sem

## Folder Structure

```text
Sudha-WT-Portfolio/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── images/
│   │   ├── SUDHA_PHOTO_ff27ffc5.jpeg
│   │   └── ... (all portfolio, assignment, learning, and project screenshots)
│   │
│   └── other-assets/
│
└── README.md
```

## Technologies Used

- **HTML5** — semantic layout and accessible page sections
- **CSS3** — responsive design, animations, transitions, shadows, and theme variables
- **Vanilla JavaScript** — hash-based page navigation, interactive tabs, dark code viewer with copy/expand controls, marquee, scroll reveals, portrait parallax, and image lightbox
- **Google Fonts** — `Bricolage Grotesque`, `DM Sans`, and `JetBrains Mono`

## How to Run Locally

No installation or build command is needed. Just open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari).

## Sections Included

- **Home** — Hero introduction, Sudha's photograph with scroll parallax, topic marquee, and quick navigation rows
- **About** — Student profile, photograph, and academic details
- **Learning** — Overview plus 5 topics (HTML, CSS, JavaScript, Node.js & Express, React.js) with tabbed code viewer and screenshots
- **Assignments** — Evaluation 1 (Gym Registration Form), Experiment 2 (Car Booking System), and Evaluation 3 (Food Ordering Application)
- **Skills** — Core web technologies learned
- **Projects** — SmartBill: Offline Shop Billing and Inventory Management System (overview, tech table, 8-module explorer, and 6 screenshots)
- **Contact** — Contact details and direct navigation

## How to Upload to GitHub & Publish on GitHub Pages

### Option 1: Upload directly in the browser (easiest)

1. Sign in to [GitHub](https://github.com) and click **New repository**.
2. Name the repository (for example, `sudha-wt-portfolio`), choose **Public**, and click **Create repository**.
3. Click **uploading an existing file** on the new repository page.
4. Drag and drop `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder into the upload area.
   - Make sure `index.html` sits at the root of the repository (not nested inside an extra subfolder).
5. Click **Commit changes**.
6. Open the repository's **Settings** tab → **Pages** (in the left sidebar).
7. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` (or `master`), folder `/ (root)`
8. Click **Save**. After 1–2 minutes, GitHub will show your live website URL:
   `https://<your-username>.github.io/<repository-name>/`

### Option 2: Upload using Git command line

```bash
git init
git add index.html style.css script.js assets README.md
git commit -m "Add Web Technology Portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

Then enable **Settings → Pages → Branch: `main` / `(root)` → Save** in GitHub.

## Notes

- All asset references use relative paths (`style.css`, `script.js`, `assets/images/...`), so the site works both locally via `index.html` and when hosted under a GitHub Pages subpath.
