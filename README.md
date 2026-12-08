# HireHub – MERN Stack Job Portal

A full-stack Job Portal application built using the MERN Stack, featuring separate dashboards and role-based access for Candidates, Employers, and Admins.

## 🌐 Live Demo

**[Visit HireHub Website](https://a508c6a3-hirehub.balochyahya753.workers.dev/)**

## 🔑 Demo Login Credentials

Use the following accounts to explore different user roles:

| Role | Email | Password |
|---|---|---|
| Candidate | demo-candidate@example.com | DemoCandidate123 |
| Employer | demo-employer@example.com | DemoEmployer123 |
| Admin | demo-admin@example.com | DemoAdmin123 |

Note: These are demonstration accounts.

## 🎥 Project Demo Video

▶️ [Watch HireHub Live Demo on YouTube](https://youtu.be/p-C338mv1OM)

## 📌 About The Project

HireHub is a full-stack job portal where candidates can search and apply for jobs, employers can create and manage job listings, and admins can manage users, jobs, and applications.

The application provides a role-based authentication system with dedicated dashboards for each user role.

## ✨ Features

### 👨‍💻 Candidate
- Register and login
- Browse and search jobs
- Filter jobs by location and job type
- View job details
- Apply for jobs with PDF resume upload
- Save and remove favorite jobs
- Track application status
- View personal dashboard

### 🏢 Employer
- Employer dashboard
- Create, edit, and delete jobs
- Manage job listings
- View candidate applications
- Update application status
- Email notifications for application status updates

### 🛡️ Admin
- Admin dashboard with statistics
- Manage users
- Block and unblock users
- Delete users
- Manage job listings
- Update job status
- Manage applications

### 🔐 Authentication & Security
- JWT-based authentication
- Role-based access control (RBAC)
- Protected routes
- Access and refresh token authentication
- Password hashing
- Secure resume uploads

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemailer
- Multer

**Cloud & Deployment**
- Cloudinary – Resume Storage
- MongoDB Atlas – Database
- Cloudflare Workers – Frontend Hosting
- Northflank – Backend Hosting

## 📸 Screenshots

### Desktop

| Home Page | All Jobs |
|---|---|
| ![Home](screenshots/desktop/home.png) | ![All Jobs](screenshots/desktop/all-jobs.png) |

| Login | About |
|---|---|
| ![Login](screenshots/desktop/login.png) | ![About](screenshots/desktop/about.png) |

| Candidate Dashboard | Saved Jobs |
|---|---|
| ![Candidate Dashboard](screenshots/desktop/candidate-dashboard.png) | ![Saved Jobs](screenshots/desktop/savedJobs.png) |

| Employer Dashboard | Employer Applications |
|---|---|
| ![Employer Dashboard](screenshots/desktop/employer-dashboard.png) | ![Employer Applications](screenshots/desktop/employer-applications.png) |

| Admin Jobs | Admin Manage Users |
|---|---|
| ![Admin Jobs](screenshots/desktop/admin-jobs-control.png) | ![Manage Users](screenshots/desktop/admin-manage-user.png) |

### Mobile Responsive Design

| Home | All Jobs |
|---|---|
| ![Mobile Home](screenshots/mobile/home.png) | ![Mobile Jobs](screenshots/mobile/all-jobs.png) |

| Admin Dashboard | Manage Jobs |
|---|---|
| ![Admin Dashboard](screenshots/mobile/admin-dashboard.png) | ![Manage Jobs](screenshots/mobile/manage-jobs-admin.png) |

| Employer Applications | Saved Jobs |
|---|---|
| ![Employer Applications](screenshots/mobile/employer-applications.png) | ![Saved Jobs](screenshots/mobile/savedJobs-candidate.png) |

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/yahyadeveloper261/HireHub.git
```

### 2. Navigate to Project

```bash
cd HireHub
```

### 3. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string

FRONTED_URL=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
EMAIL_FROM=your_email
```

Start backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Open the local development URL shown in your terminal.

## 📬 API Testing (Postman)

HireHub provides a Postman collection to test backend REST APIs.

**Postman Collection:** [Download HireHub API Collection](postman/HireHub.postman_collection.json)

### Included API Modules
- Authentication (Register, Login, Logout, Refresh Token)
- Jobs (Create, Read, Update, Delete)
- Applications (Apply, View, Update Status)
- Saved Jobs (Save, View, Remove)
- Admin (Users, Jobs, Applications Management)

### How to Use
1. Download the Postman collection from the link above.
2. Import it into Postman.
3. Check the `BASE_URL` collection variable.
4. Login with your account to get an access token.
5. Test the APIs using the appropriate user role.

**Note:** Replace `jobId`, `applicationId`, and `userId` with valid MongoDB document IDs when needed.


## 📁 Project Structure

```text
HireHub/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── package.json
│
├── screenshots/
│   ├── desktop/
│   └── mobile/
│
├── postman/
│   └── HireHub.postman_collection.json
│
└── README.md
```

## 👨‍💻 Author

**Muhammad Yahya**

MERN Stack Developer

- GitHub: [@yahyadeveloper261](https://github.com/yahyadeveloper261)
- LinkedIn: [Muhammad Yahya](https://www.linkedin.com/in/muhammad-yahya-117607393/)

---

⭐ If you find this project useful, consider giving it a star on GitHub!