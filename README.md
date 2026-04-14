# ✨ TaskNova

TaskNova is an intelligent, beautifully designed project management dashboard built to streamline workflows. It features an interactive Kanban board, seamless authentication, and an integrated AI assistant powered by Google Gemini to automatically break down project goals into actionable tasks.

## 🚀 Features

* **🤖 AI-Powered Task Generation:** Describe your project goal, and TaskNova's integrated AI (Gemini 2.0 Flash) will automatically generate a structured list of actionable tasks.
* **📋 Interactive Kanban Board:** Drag-and-drop tasks between "To Do", "In Progress", and "Done" columns for frictionless workflow management.
* **🎨 Premium UI/UX:** A sleek, glassmorphism-inspired interface with fully responsive components and a flawless Dark/Light mode toggle.
* **🔐 Secure Authentication:** Seamless user login featuring both Email/Password authentication and Google OAuth integration.
* **🔔 Smart Notifications:** Custom, non-blocking toast notifications that elegantly handle successes and API rate limits.
* **📁 Project Workspaces:** Create, rename, and switch between multiple project workspaces on the fly.

## 🛠️ Tech Stack

### Frontend:

* React (Vite)
* CSS3 (Variables, CSS Grid/Flexbox, Glassmorphism)
* `@react-oauth/google` (Authentication)
* `lucide-react` (Icons)
* `axios` (API Requests)

### Backend:

* Node.js & Express.js
* MongoDB & Mongoose (Database & Schemas)
* `@google/genai` (Google Gemini API Integration)
* `jsonwebtoken` & `bcryptjs` (Security)

## 💻 Getting Started

### Prerequisites

Make sure you have Node.js and MongoDB installed on your machine.

### Installation

1. **Clone the repository:**

```bash
git clone https://github.com/rajpootgarvit/TaskNova.git
cd TaskNova
```

2. **Install Backend Dependencies:**

```bash
cd server
npm install
```

3. **Install Frontend Dependencies:**

```bash
cd ../client
npm install
```

### Environment Variables

Create a `.env` file in your **server** directory and add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

### Running the App

Open two separate terminal windows.

**Terminal 1 (Backend):**

```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**

```bash
cd client
npm run dev
```

The app will now be running on:

```
http://localhost:5173
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## 📝 License

This project is open-source and available under the MIT License.
