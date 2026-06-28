# Personal Portfolio Website — Yogesh Kumar

A full-stack personal portfolio website built with **HTML5, CSS3, Vanilla JavaScript**
(frontend) and **Node.js + Express.js + MySQL** (backend).

## 📁 Project Structure

```
portfolio/
├── frontend/
│   ├── index.html
│   ├── about.html
│   ├── skills.html
│   ├── projects.html
│   ├── resume.html
│   ├── certificates.html
│   ├── contact.html
│   ├── css/style.css
│   ├── js/
│   ├── images/
│   └── resume/Yogesh_Kumar_Resume.pdf
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── config/db.js
│   ├── .env.example
│   └── package.json
├── database/
│   └── portfolio.sql
└── README.md
```

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v16+)
- MySQL Server (running locally or remotely)

### 2. Set up the database

```bash
mysql -u root -p < database/portfolio.sql
```

This creates the `portfolio_db` database with tables `about`, `skills`,
`projects`, `certificates`, and `contact_messages`, pre-filled with data
from the resume.

### 3. Configure environment variables

```bash
cd backend
cp .env.example .env
```

Edit `.env` and set your MySQL credentials:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=portfolio_db
```

### 4. Install dependencies

```bash
cd backend
npm install
```

### 5. Run the server

```bash
npm start
```

Or for auto-restart during development:

```bash
npm run dev
```

The server starts at **http://localhost:5000** and serves both the API
and the static frontend (Express serves `frontend/` as static files,
so opening `http://localhost:5000` loads the website directly — no
separate frontend server needed).

## 🔌 REST API Endpoints

| Method | Endpoint            | Description                          |
|--------|---------------------|---------------------------------------|
| GET    | `/api/about`        | Profile + education info             |
| GET    | `/api/skills`       | All skills grouped by category       |
| GET    | `/api/projects`     | All projects                         |
| GET    | `/api/projects/:id` | Single project by ID                 |
| GET    | `/api/certificates` | All certifications                   |
| POST   | `/api/contact`      | Submit a contact form message        |
| GET    | `/api/health`       | Server health check                  |

## ✨ Features

- Animated typing effect on the hero section (Vanilla JS)
- Smooth scrolling + scroll-reveal animations (IntersectionObserver)
- Responsive navbar with mobile hamburger menu
- Animated skill progress bars
- Projects fetched dynamically from MySQL via REST API
- Resume preview (PDF embed) + download button
- Contact form with both client-side and server-side validation,
  storing messages in MySQL
- Fully responsive: desktop, tablet, and mobile
- Professional dark theme with gradient accents

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MySQL (via `mysql2`)
- **Other:** dotenv, cors

## 📝 Notes

- Project images referenced in the database (`/images/calai.png`, etc.)
  are placeholders — replace them with real screenshots in
  `frontend/images/` and update the `image_url` column in
  `database/portfolio.sql` as needed. If an image is missing, the
  frontend automatically falls back to a generated placeholder.
- Update GitHub/Live links in `database/portfolio.sql` to point to your
  actual repositories and deployed demos.
