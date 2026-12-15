# CNP EXPORT

A resume builder with ten templates, a live A4 preview, keyword and wording suggestions,
a job description analyzer, and exports to PDF, DOCX, TXT and HTML.
Built with a plain HTML/CSS/JavaScript frontend and an Express + SQLite backend.

## Features

- Guided form for profile, education, skills, projects, experience, certifications and achievements
- 10 templates with different layouts; switching never loses data
- Editor with live preview, font and accent color, drag-and-drop section order, show/hide sections
- Resume optimizer: summary draft, stronger bullet wording, ATS checks, missing sections.
  Suggestions use only what you typed and apply only after you click Apply
- Job description analyzer: matched, thin and missing keywords against your resume
- Multiple saved resumes (create, rename, duplicate, delete)
- Export to PDF, DOCX, TXT and HTML
- Works offline from localStorage; sign in to sync resumes to the server

## Project structure

```
cnp-export/
├── server.js          Express API + SQLite database
├── package.json
├── .env.example       Environment variables
└── public/
    ├── index.html     Page shell and resume paper styles
    ├── css/style.css  App interface styles
    └── js/app.js      Application logic (routing, form, templates, AI, exports)
```

## Getting started

Requires Node.js 22.13 or newer (uses the built-in `node:sqlite`, so no build tools are needed).

```bash
npm install
cp .env.example .env     # on Windows: copy .env.example .env
# edit .env and set JWT_SECRET
npm start
```

Open http://localhost:3000.

## API

All routes except auth need the header `Authorization: Bearer <token>`.

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account `{ email, password }` |
| POST | `/api/auth/login` | Sign in, returns `{ token }` |
| GET | `/api/resumes` | List your resumes |
| GET | `/api/resumes/:id` | Get one resume |
| PUT | `/api/resumes/:id` | Create or update `{ name, data }` |
| DELETE | `/api/resumes/:id` | Delete a resume |
| DELETE | `/api/me` | Delete your account and all resumes |
| POST | `/api/ai/rewrite` | Optional LLM rewrite; needs `ANTHROPIC_API_KEY` |

## Database

SQLite file `cnp.db` (created on first run), two tables:
`users(id, email, hash, created)` and `resumes(id, user_id, name, data, updated)`.

## Deployment notes

- Serve behind HTTPS and use a long random `JWT_SECRET`.
- Back up `cnp.db`, or set `DB_FILE` to a path on a persistent disk.
- Passwords are hashed with bcrypt; auth routes are rate limited.


