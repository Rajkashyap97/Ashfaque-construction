# Ashfaque-construction  — Construction Contractor Portfolio Website

Full-stack portfolio website for a construction contractor, built with the requested tech stack:

- **Frontend:** React.js (Vite) + Tailwind CSS + Framer Motion
- **Backend:** Node.js + Express
- **Database:** MongoDB (via Mongoose) — stores contact form leads

## Folder Structure

```
construction-portfolio/
├── frontend/          React app (Vite)
│   ├── src/
│   │   ├── components/   One component per section
│   │   ├── data/          Editable content (services, projects, testimonials, etc.)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── public/
│       ├── robots.txt
│       └── sitemap.xml
└── backend/           Express + MongoDB API
    ├── models/Contact.js
    ├── routes/contact.js
    └── server.js
```

## 1. Run the Backend (API + MongoDB)

```bash
cd backend
cp .env.example .env      # edit MONGODB_URI if needed
npm install
npm run dev                # starts on http://localhost:5000
```

You need a MongoDB instance running — either locally (`mongodb://127.0.0.1:27017`) or a free cloud cluster from MongoDB Atlas (recommended: paste the Atlas connection string into `MONGODB_URI` in `.env`).

## 2. Run the Frontend

```bash
cd frontend
cp .env.example .env      # VITE_API_BASE_URL should point to your backend
npm install
npm run dev                 # starts on http://localhost:5173
```

Open http://localhost:5173 in your browser. The contact form on the site will POST to your Express backend and save leads in MongoDB.

## 3. Editing Content

All text content (company info, services, projects, testimonials, FAQs, phone/email) lives in one file:
`frontend/src/data/content.js` — edit this to update the site without touching component code.

Replace the Unsplash placeholder image URLs with your own real project photos before going live.

## 4. Deployment

- **Frontend:** `npm run build` inside `frontend/` produces a `dist/` folder — deploy to Vercel, Netlify, or any static host.
- **Backend:** Deploy `backend/` to Render, Railway, or any Node host. Set `MONGODB_URI` and `CLIENT_ORIGIN` (your deployed frontend URL) as environment variables.
- **Database:** MongoDB Atlas free tier works well for this scale.
- Update `frontend/public/sitemap.xml` and `robots.txt` with your real production domain.
- Submit the sitemap in Google Search Console and connect Google Analytics for tracking (add the tracking script in `frontend/index.html`).

## 5. Notes

- The contact form currently saves leads to MongoDB. To also send an email/WhatsApp notification on new leads, extend `backend/routes/contact.js` with a mail service (e.g. Nodemailer) or a WhatsApp Business API call.
- The `GET /api/contact` route lists all leads — add authentication before using it as a real admin panel.
