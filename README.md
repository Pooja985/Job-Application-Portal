# Job Application Portal – Node.js REST API

## Overview

A RESTful backend application built using **Node.js and Express.js** that allows users to register, log in, upload resumes, apply for jobs, and view their applications.
This project demonstrates **JWT authentication, file uploads, MongoDB integration, and REST API design**.

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT
- **File Upload:** Multer
- **Deployment:** Render

---

## Features

- User registration & login
- JWT-protected routes
- Resume upload (PDF/DOC/DOCX)
- Sample job listings API
- Apply for jobs
- View applied jobs

---

## Project Structure

```
controllers/   → Business logic
models/        → MongoDB schemas
routes/        → API routes
middleware/    → Auth & upload middleware
uploads/       → Resume files
```

---

## Setup & Run

```bash
git clone https://github.com/Pooja985/Job-Application-Portal.git
cd job-application-portal
npm install
npm run seed
npm run start
```

### Environment Variables

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

## API Endpoints

### Auth

- **POST** `/api/auth/register`
- **POST** `/api/auth/login`

### Jobs

- **POST** `/api/jobs/add`
- **GET** `/api/jobs`
- **GET** `/api/jobs/:id`

### Applications

- **POST** `/api/applications/apply` (JWT + Resume)
- **GET** `/api/applications/my-applications` (JWT)

---

## Security

- Password hashing using bcrypt
- JWT authentication
- Resume file validation (type & size)

---

Note: This is a backend-only REST API.
There is no frontend UI. APIs can be tested using Postman.
