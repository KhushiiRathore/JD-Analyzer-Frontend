# JobSense AI – AI-Powered Job Description Analyzer

An intelligent career tool that analyzes job descriptions and matches them against your personal skills profile — giving you instant, personalized insights to make smarter job application decisions.

🌐 **Live Demo:** [jd-analyzer-frontend-theta.vercel.app](https://jd-analyzer-frontend-theta.vercel.app)
🔗 **Backend Repo:** [JD-Analyzer-Backend](https://github.com/KhushiiRathore/JD-Analyzer-Backend)

---

## ✨ Features

- 🔐 **Secure Authentication** — JWT-based login and registration with bcrypt password hashing
- ⚡ **Personal Skills Profile** — Add, remove, and update your skills anytime; used to personalize every analysis
- 🤖 **AI-Powered JD Analysis** — Paste any job description and get an instant, structured breakdown powered by Google Gemini AI
- 🎯 **Skill Match Score** — See exactly how well you match a role (0–100%) based on your skills vs JD requirements
- ✅ **Skill Gap Detection** — Clearly shows which skills you have, which must-have skills you're missing, and which are optional
- ⚠️ **Red Flag Detection** — AI identifies hidden warning signs in job descriptions (unrealistic demands, vague roles, etc.)
- 💰 **Salary Estimation** — AI estimates realistic salary range based on role, skills, and seniority
- 📊 **Experience Reality Check** — Shows what experience is actually needed vs what's written in the JD
- 🕐 **Analysis History** — All past analyses saved and accessible from the sidebar (like ChatGPT's chat history)
- 🌙 **Dark Mode** — Full dark mode support with persistent preference

---

## 🤖 How the AI Analysis Works

1. User pastes any job description into the analyzer
2. Backend fetches the user's personal skills profile from MongoDB
3. A structured prompt is built — combining the JD text + user's skills + analysis instructions
4. Prompt is sent to **Google's Gemini API** which returns a structured JSON response
5. Backend parses and saves the analysis to MongoDB
6. Frontend displays results in a clean, organized dashboard

The AI extracts and analyzes:
- Must-have vs nice-to-have skills (from JD)
- Which of those skills the candidate already has
- Missing skills (split into critical vs optional)
- Real experience level needed (not just what's written)
- Red flags and warning signs
- Estimated salary range

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS v4, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT, bcrypt |
| AI Integration | Google Gemini API |
| Notifications | react-hot-toast |
| Deployment | Vercel (frontend), Render (backend) |

---

## 📸 Screenshots

### Sign Up Page 
<img width="958" height="411" alt="Screenshot 2026-07-03 141511" src="https://github.com/user-attachments/assets/c121a80f-3f6b-45b3-b9ce-c6354195e57f" />

### Login Page
<img width="959" height="415" alt="Screenshot 2026-07-03 141418" src="https://github.com/user-attachments/assets/29b28ac8-166b-41ca-a2c7-3a9bafd0d9ef" />

### Dashboard — Analyze JD
<img width="959" height="416" alt="Screenshot 2026-07-03 142040" src="https://github.com/user-attachments/assets/25886288-9897-49df-822a-9c4991897eb0" />

### Analysis Result
<img width="959" height="415" alt="Screenshot 2026-07-03 142628" src="https://github.com/user-attachments/assets/348aba6d-7bc5-4705-803a-2d776be71d03" />
<img width="956" height="415" alt="Screenshot 2026-07-03 142642" src="https://github.com/user-attachments/assets/8ab7aa42-88f7-449e-9f24-cbfdf2a1e8c6" />

### Skills Setup (New User Onboarding)
<img width="959" height="410" alt="Screenshot 2026-07-03 142214" src="https://github.com/user-attachments/assets/8fabdb6d-88b3-4127-9621-6afb1ce6e9e6" />

### Skills Settings (Returning User)
<img width="959" height="412" alt="Screenshot 2026-07-03 142245" src="https://github.com/user-attachments/assets/f20fde8d-1e53-49e6-a54f-e1c36132b4e3" />

### Dark Mode
<img width="959" height="413" alt="image" src="https://github.com/user-attachments/assets/14299843-6d08-4d40-8e90-92369dc5cf3b" />

---

## 🚀 Getting Started (Local Setup)

### Prerequisites
- Node.js installed
- MongoDB Atlas account (free tier works)
- Google Gemini API key — get one free at [aistudio.google.com](https://aistudio.google.com)

### Backend Setup
```bash
cd Backend
npm install
```

Create a `.env` file in the Backend folder:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5001
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

### Frontend Setup
```bash
cd Frontend
npm install
```

Create a `.env` file in the Frontend folder:
```
VITE_API_URL=http://localhost:5001
```

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📁 Project Structure

```
JD-Analyzer/
├── Backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── analyzerController.js
│   ├── middleware/authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Analysis.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── analyzerRoutes.js
│   └── server.js
└── Frontend/
    └── src/
        ├── context/userContext.jsx
        ├── hooks/useUserAuth.jsx
        ├── pages/
        │   ├── auth/
        │   └── Dashboard/
        └── utils/
```
---

## 👩‍💻 Author

**Khushi Rathore**
- GitHub: [@KhushiiRathore](https://github.com/KhushiiRathore)
- Email: khushirathore1630@gmail.com
