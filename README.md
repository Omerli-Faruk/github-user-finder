# GitHub Developer Finder

A sleek, responsive, and type-safe web application built with **React**, **TypeScript**, and **Tailwind CSS**. This application integrates with the official GitHub REST API to search for developers and retrieve their profile information alongside their 5 most recently created repositories.

---

## 💡 About This Project (My Learning Journey)

I built this project as a crucial milestone in my journey toward becoming a professional **Full-Stack Developer** (focusing on **Go** on the backend and **React / Next.js** on the frontend). 

This is my very first project utilizing **React + TypeScript (TSX)** from scratch. By building this app, I actively learned:
- **TypeScript Type Safety:** Creating custom interfaces (like `GitHubUser` and `repo`) to handle API payloads safely.
- **Controlled Components:** Managing form inputs using React's `useState` hook.
- **Async Data Fetching:** Making parallel `fetch` calls with `async/await` and handling edge cases (loading indicators, 404 user not found errors) using structured `try/catch` blocks.
- **Tailwind CSS Layouts:** Designing clean, modern UI components with utility classes.

---

## 🛠️ Tech Stack

- **Frontend Library:** React (Functional Components & Hooks)
- **Language:** TypeScript (TSX)
- **Styling:** Tailwind CSS v3
- **Build Tool:** Vite
- **API:** GitHub REST API

---

## ✨ Features

- **Real-time User Search:** Query any active GitHub username.
- **Dynamic Profile Card:** Displays the user's avatar, display name, biography, and follower/following counts.
- **Repository List:** Fetches and lists the 5 most recently created public repositories, sorted by creation date in descending order.
- **Loading States:** Modern spin loader during async network requests.
- **Error Handling:** Graceful, descriptive error messages if a user does not exist or if the API call fails.
- **Responsive Design:** Designed with mobile-first and desktop-friendly Tailwind layouts.

---

## 🚀 How to Run the Project Locally

To run this project on your local machine, follow these steps:

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/github-finder.git
cd github-finder
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` to explore the app!
