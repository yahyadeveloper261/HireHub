# HireHub — MERN Stack Job Portal

HireHub is a full-stack job portal built using the MERN Stack. It connects employers with candidates and provides role-based authentication, job management, and application management.

## 🚀 Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication & Security**
- JWT Authentication
- bcrypt Password Hashing
- Zod Validation
- Role-Based Authorization

## ✨ Features

- Candidate and Employer registration and login
- Separate dashboards for Candidates and Employers
- Employers can create, update, and close job postings
- Candidates can search and filter jobs
- Candidates can apply with PDF resumes and cover letters
- Employers can view applicants and download resumes
- Prevent duplicate applications
- Pagination and job filters

## 📁 Project Structure

```text
HireHub/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/HireHub.git
cd HireHub
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure your MongoDB URI and JWT secret.

### 3. Start Backend

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example` and configure the API URL.

### 5. Start Frontend

```bash
npm run dev
```

## 🔐 Authentication

- JWT-based authentication
- Secure password hashing with bcrypt
- Zod request validation
- Protected routes
- Role-based authorization for Candidates and Employers

## 📌 Project Status

Currently under development.

## 👨‍💻 Developer

**Muhammad Yahya**

GitHub: https://github.com/yahyadeveloper261
