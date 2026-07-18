# 🛡️ TruthGrid Frontend

TruthGrid Frontend is the user interface of the **TruthGrid** platform, an AI-powered fake news detection and verification system. It provides a responsive public website and an authenticated dashboard for managing news articles, analytics, users, and notifications.

---

## 📸 Project Preview

> Add screenshots here after uploading them.

| Home Page | Dashboard |
|-----------|-----------|
| ![Home](screenshots/home.png) | ![Dashboard](screenshots/dashboard.png) |

---

# ✨ Features

### 🌐 Public Website

- Modern responsive homepage
- Latest verified news
- News details page
- About page
- Contact page
- Responsive navigation
- Professional footer

### 🔐 Authentication

- Login
- Register
- JWT Authentication
- Protected Routes

### 📊 Dashboard

- Dashboard Overview
- News Management
- Add News
- Edit News
- Analytics
- Notifications
- User Management
- Profile Management

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|----------|
| React | Frontend Framework |
| Vite | Build Tool |
| React Router | Routing |
| Material UI | UI Components |
| Axios | API Calls |
| CSS Modules | Styling |
| JWT | Authentication |

---

# 📂 Project Structure

```
truthgrid-frontend
│
├── public
│
├── src
│   ├── assets
│   │
│   ├── components
│   │   ├── Footer
│   │   ├── Navbar
│   │   ├── Hero
│   │   ├── Features
│   │   ├── LatestNewsSection
│   │   ├── NewsCard
│   │   ├── Sidebar
│   │   ├── StatCard
│   │   └── ProtectedRoute
│   │
│   ├── pages
│   │   ├── Home
│   │   ├── LatestNews
│   │   ├── About
│   │   ├── Contact
│   │   ├── Login
│   │   ├── Register
│   │   ├── Dashboard
│   │   ├── News
│   │   ├── AddNews
│   │   ├── EditNews
│   │   ├── ViewNews
│   │   ├── Analytics
│   │   ├── Notifications
│   │   ├── Users
│   │   └── Profile
│   │
│   ├── services
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── App.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the repository

```bash
git clone https://github.com/hareeshamanchi/truthgrid-frontend.git
```

---

## 2. Navigate into the project

```bash
cd truthgrid-frontend
```

---

## 3. Install dependencies

```bash
npm install
```

---

## 4. Configure Environment Variables

Create a `.env` file in the project root.

Example:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Update the URL according to your backend server.

---

## 5. Run the project

```bash
npm run dev
```

---

## 6. Open in your browser

```
http://localhost:5173
```

---

# 🔗 Backend Repository

Backend Source Code:

https://github.com/hareeshamanchi/truthgrid-backend

---

# 📡 API Communication

The frontend communicates with the Spring Boot backend using REST APIs.

Examples:

- Authentication
- News Management
- Dashboard Statistics
- Analytics
- Notifications
- User Management

---

# 📱 Responsive Design

The application is fully responsive and supports:

- Desktop
- Laptop
- Tablet
- Mobile

---

# 🚀 Future Improvements

- Dark Mode
- Advanced Search
- Multi-language Support
- AI News Summarization
- Bookmark News
- Email Notifications

---

# 👨‍💻 Author

**Hareesh Amanchi**

GitHub:
https://github.com/hareeshamanchi

Portfolio:
https://hareeshamanchi.netlify.app/

---

# 📄 License

This project is developed for educational and learning purposes.
