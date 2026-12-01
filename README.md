# 🚀 AI-Powered Placement Tracker & Peer Prep Hub (Frontend)

A full-stack SaaS web application designed to help students organize job/internship applications, analyze resume-to-JD compatibility using Generative AI, and collaborate with peers in real time.

🔗 **Live Demo:** [akankshaplacement.vercel.app](https://akankshaplacement.vercel.app) _(Click **"Try Live Demo"** on the login page for 1-click guest access!)_  
🔗 **Backend Repository:** [placement-tracker-backend](https://github.com/akankshau990-byte/placement-tracker-backend)

---

## ✨ Key Features

- **📊 Interactive Kanban & Table Pipelines:** Track applications across stages (`Applied`, `OA`, `Interview`, `Offer`, `Rejected`) with real-time status analytics and CSV export.
- **🤖 Gemini AI ATS Resume Matcher:** Compare your resume against any Job Description to get an ATS match score, missing keywords, and improvement tips.
- **📚 Company-Specific Interview Prep Vault & AI Mentor:** Generate tailored interview questions and chat with an AI placement mentor.
- **💬 Real-Time Peer Community Hub:** Multi-room live chat (`#MERN-Stack`, `#DSA-Grind`, `#Off-Campus-Leads`) powered by **Socket.io** and JWT authentication.
- **⏰ Automated Interview Alerts:** Daily 9:00 AM interview reminder emails and 7-day follow-up notifications via `node-cron`.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, CSS3 / Bootstrap, Axios, Socket.io-client
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, Socket.io, JWT, node-cron
- **AI & Cloud:** Google Gemini API, Vercel (Frontend), Render (Backend), MongoDB Atlas

---

## ⚙️ Local Setup

```bash
git clone [https://github.com/akankshau990-byte/placement-tracker-frontend.git](https://github.com/akankshau990-byte/placement-tracker-frontend.git)
cd placement-tracker-frontend
npm install
npm run dev
```
