#  Task Manager Full Stack Application

A complete **Task Management System** built with a modern full-stack architecture using **Node.js, Express, TypeScript, MySQL, and Next.js**.

---

##  Features

###  Authentication

* User Registration
* User Login (JWT आधारित)
* Access Token + Refresh Token
* Secure API using middleware

### 📝 Task Management (CRUD)

* Create Task
* Get User-specific Tasks
* Update Task
* Delete Task
* Toggle Task Status (Complete / Pending)

###  Advanced Features

* Pagination
* Filtering (status-based)
* Search (by title)

---

##  Tech Stack

### Backend

* Node.js
* Express.js
* TypeScript
* MySQL (SQL Database)
* JWT Authentication

### Frontend

* Next.js (App Router)
* Tailwind CSS
* Axios

---

##  Project Structure

```
CompanyTask/
├── taskbackend/     # Backend (API + DB)
├── taskfrontend/    # Frontend (Next.js UI)
├── database.sql     # Database setup file
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash

cd git clone https://github.com/Ordanaryboy1/CompleteTask.git
cd CompleteTask

```

---

### 2️⃣ Backend Setup

```bash
cd taskbackend
npm install
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash
cd taskfrontend
npm install
npm run dev
```

---

### 4️⃣ Database Setup

Open MySQL and run:

```sql
SOURCE path/to/database.sql;
```

---



---

## 🌐 API Endpoints

### Auth Routes

* `POST /auth/register`
* `POST /auth/login`
* `POST /auth/refresh`
* `POST /auth/logout`

### Task Routes

* `GET /tasks`
* `POST /tasks`
* `PATCH /tasks/:id`
* `DELETE /tasks/:id`
* `PATCH /tasks/:id/toggle`

---

## 🧠 Key Concepts Implemented

* JWT Authentication & Authorization
* Middleware for protected routes
* User-specific data access (multi-user system)
* RESTful API design
* Full-stack integration

---

## 🚀 Future Improvements

* Task edit UI
* Better error handling UI
* Deployment (Render / Vercel)
* Dark mode support

---

## 👨‍💻 Author

**Your Name**

---

## ⭐ Notes

This project demonstrates a **real-world full-stack application** with authentication, secure APIs, and responsive UI.

---
