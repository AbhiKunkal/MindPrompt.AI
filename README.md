# MindPrompt.AI

A full-stack AI toolkit for students and job seekers: write articles and blog titles, generate and edit images, and prepare for placements with resume review, cover letters and interview questions. Used by 20+ students.

**Live demo:** https://mind-prompt-ai.vercel.app

Built with the PERN stack (PostgreSQL, Express, React, Node.js), Clerk for auth and billing, and Google Gemini, ClipDrop and Cloudinary for the AI features.

---

## Features

| Tool | What it does | Powered by | Plan |
|---|---|---|---|
| Write Article | Article on any topic, short / medium / long | Gemini | Free (10 uses) |
| Blog Titles | Title ideas for a keyword and category | Gemini | Free (10 uses) |
| Generate Images | Text-to-image, with styles, optional publish to Community | ClipDrop + Cloudinary | Premium |
| Remove Background | Removes the background from a photo | Cloudinary | Premium |
| Remove Object | Removes a named object from a photo | Cloudinary generative remove | Premium |
| Review Resume | Detailed review of a PDF resume for a target role | pdf-parse + Gemini | Premium |
| Cover Letter | Cover letter from resume + company + job description | pdf-parse + Gemini | Premium |
| Interview Questions | Technical questions based on your own resume | pdf-parse + Gemini | Premium |
| HR Questions | HR / behavioural questions based on your resume | pdf-parse + Gemini | Premium |
| Community | Browse and like published images | PostgreSQL | All users |
| Dashboard | Your past creations and current plan | PostgreSQL + Clerk | All users |

---

## How it works

```
React (client)  ──Axios + Clerk token──▶  Express (server)
                                            │
                                 requireAuth() + auth middleware
                                 (who is the user, free or premium,
                                  how many free uses are left)
                                            │
                                       controller
                                 ├─ Gemini / ClipDrop / Cloudinary
                                 ├─ save result in Neon PostgreSQL
                                 └─ update free-usage count in Clerk
                                            │
                              JSON { success, content | message }
```

- **Auth & plans:** Clerk handles sign-in. A user is premium if they have the Clerk Billing `premium` plan, or if `publicMetadata.plan = "premium"` is set on their Clerk user (used for admin/demo accounts).
- **Free limit:** free users get 10 text generations. The count lives in Clerk private metadata and is checked on the server, so it cannot be bypassed from the browser.
- **API keys** stay on the server only.
- **Errors:** every endpoint returns `{ success: false, message }` with the real cause, and the client shows it in a toast.
- **Model:** the Gemini model is set by `GEMINI_MODEL` (default `gemini-3.8-flash`), so a model retirement only needs an env change.

---

## Tech stack

- **Frontend:** React 19, Vite, Tailwind CSS 4, React Router, Axios, React Markdown, React Hot Toast, Lucide icons
- **Backend:** Node.js, Express 5, Multer, pdf-parse, OpenAI SDK (pointed at Gemini's OpenAI-compatible endpoint)
- **Database:** Neon serverless PostgreSQL
- **Auth & billing:** Clerk
- **AI & media:** Google Gemini, ClipDrop, Cloudinary
- **Deployment:** Vercel (client and server as two projects)

---

## Project structure

```
MindPrompt.AI/
├── client/                 React + Vite frontend
│   └── src/
│       ├── components/     Navbar, Hero, Sidebar, AiTools, Testimonials, Plan, Footer…
│       ├── pages/          One page per tool + Home, Dashboard, Community, Layout
│       └── assets/
└── server/                 Express backend
    ├── configs/            Neon DB, Cloudinary, Multer
    ├── middlewares/auth.js Plan + free-usage check
    ├── controllers/        aiController.js (all AI tools), userController.js
    ├── routes/             /api/ai/*, /api/user/*
    └── server.js
```

---

## Running locally

### 1. Clone and install

```bash
git clone https://github.com/AbhiKunkal/MindPrompt.AI.git
cd MindPrompt.AI
cd server && npm install
cd ../client && npm install
```

### 2. Environment variables

`server/.env`

```
DATABASE_URL=            # Neon connection string
CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
GEMINI_API_KEY=
GEMINI_MODEL=            # optional, defaults to gemini-3.8-flash
CLIPDROP_API_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

`client/.env`

```
VITE_CLERK_PUBLISHABLE_KEY=   # same Clerk app as the server
VITE_BASE_URL=http://localhost:3000
```

### 3. Database table

Run once in the Neon SQL editor:

```sql
CREATE TABLE creations (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  prompt TEXT NOT NULL,
  content TEXT NOT NULL,
  type TEXT NOT NULL,
  publish BOOLEAN DEFAULT FALSE,
  likes TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Start

```bash
# terminal 1
cd server && npm run server     # http://localhost:3000

# terminal 2
cd client && npm run dev        # http://localhost:5173
```

### 5. Premium access for testing

In the Clerk dashboard → Users → your user → Metadata → **Public**, set:

```json
{ "plan": "premium" }
```

Sign out and back in. Or create a `premium` plan in Clerk Billing and subscribe.

---

## Deployment (Vercel)

Deploy `server/` and `client/` as two separate Vercel projects (Root Directory = `server` / `client`), add the environment variables above to each, and set the client's `VITE_BASE_URL` to the server's URL. Pushes to `main` redeploy both.

---

## What I'd add next

- Streaming responses so long articles appear as they are generated
- Rate limiting per user
- Tests for the controllers and auth middleware
- Usage analytics on the dashboard

---

## License

MIT
