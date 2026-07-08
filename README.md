# 🎓 Mini Academy API

![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)
![Express](https://img.shields.io/badge/Express-5.x-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-blue)
![Jest](https://img.shields.io/badge/Test-Jest-red?logo=jest)
![License](https://img.shields.io/badge/License-MIT-yellow)

A RESTful API for managing online courses, built with **Node.js**, **Express**, and **MongoDB**. This project simulates the backend of a simple e-learning platform and demonstrates authentication, authorization, CRUD operations, validation, testing, logging, and API documentation.

---

# 📌 Features

## Course Management

- View all courses
- View course details
- Create a new course
- Update course information
- Delete a course

## Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes

## Authorization

- Admin can:
  - Create Course
  - Update Course
  - Delete Course

- User can:
  - View Courses
  - View Profile

## Validation

- Express Validator
- Required fields checking
- Email validation
- Password validation
- Course validation

## Search & Filter

- Search by title
- Search by instructor
- Filter by minimum price
- Pagination
- Limit results

Example:

```
GET /api/courses?search=node
```

```
GET /api/courses?price[gte]=500000
```

```
GET /api/courses?limit=10&page=2
```

---

# 🛠 Tech Stack

| Technology        | Description           |
| ----------------- | --------------------- |
| Node.js           | JavaScript Runtime    |
| Express.js        | Backend Framework     |
| MongoDB           | NoSQL Database        |
| Mongoose          | ODM                   |
| JWT               | Authentication        |
| bcryptjs          | Password Hashing      |
| Express Validator | Validation            |
| Winston           | Logging               |
| Swagger           | API Documentation     |
| Jest              | Testing               |
| Supertest         | API Testing           |
| Dotenv            | Environment Variables |

---

# 📁 Project Structure

```
mini-academy-api
│
├── config
│   ├── db.js
│   ├── logger.js
│   └── swagger.js
│
├── controllers
│   ├── auth.controller.js
│   └── course.controller.js
│
├── middleware
│   ├── auth.middleware.js
│   ├── auth.validation.js
│   ├── course.validation.js
│   ├── error.middleware.js
│   └── logger.middleware.js
│
├── models
│   ├── User.js
│   └── Course.js
│
├── routes
│   ├── auth.routes.js
│   └── course.routes.js
│
├── tests
│   ├── auth.test.js
│   ├── course.test.js
│   ├── setup.js
│   └── jest.config.js
│
├── uploads
├── logs
├── .env
├── .env.example
├── .gitignore
├── package.json
├── server.js
├── app.js
└── README.md
```

---

# ⚙ Installation

## Clone repository

```bash
git clone https://github.com/PhamDangHoan/Mini-Academy-API.git
```

```bash
cd mini-academy-api
```

---

## Install dependencies

```bash
npm install
```

---

# 🔑 Environment Variables

Create a file named **.env**

```env
PORT=3000

MONGO_URI=mongodb://127.0.0.1:27017/mini_academy

JWT_SECRET=your_secret_key

JWT_EXPIRE=7d
```

---

# ▶ Running the Project

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

---

# 🧪 Running Tests

```bash
npm test
```

Example Result

```
PASS tests/auth.test.js
PASS tests/course.test.js

Test Suites: 2 passed
Tests: 4 passed
```

---

# 📚 API Documentation

Swagger UI

```
http://localhost:3000/api-docs
```

---

# 🔐 Authentication API

## Register

```
POST /api/auth/register
```

Body

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}
```

---

## Login

```
POST /api/auth/login
```

Body

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

Returns

```json
{
  "success": true,
  "token": "JWT_TOKEN"
}
```

---

## Profile

```
GET /api/auth/profile
```

Header

```
Authorization: Bearer YOUR_TOKEN
```

---

# 📖 Course API

## Get All Courses

```
GET /api/courses
```

---

## Get Course By ID

```
GET /api/courses/:id
```

---

## Create Course

```
POST /api/courses
```

Requires JWT Authentication.

Example

```json
{
  "title": "NodeJS",
  "description": "Complete NodeJS Course",
  "price": 500000,
  "instructor": "David"
}
```

---

## Update Course

```
PUT /api/courses/:id
```

---

## Delete Course

```
DELETE /api/courses/:id
```

Admin only.

---

# 🔍 Search & Filter Examples

Search

```
GET /api/courses?search=node
```

Price

```
GET /api/courses?price[gte]=500000
```

Pagination

```
GET /api/courses?page=2&limit=5
```

---

# 📝 Logging

The project uses **Winston** for logging.

Generated log files:

```
logs/error.log

logs/combined.log
```

---

# 🧪 Testing

Testing framework

- Jest
- Supertest
- MongoDB Memory Server

Current Tests

- User Register
- Duplicate Email
- Get Courses
- Search Courses

---

# 🚀 Deployment

The project can be deployed to

- Render
- Railway
- Vercel (Backend)
- VPS

---

# 📈 Future Improvements

- Upload Course Thumbnail
- Course Enrollment
- Payment Integration
- Refresh Token
- Forgot Password
- Email Verification
- Socket.IO Notifications
- Docker Support

---

# 👨‍💻 Author

**Phạm Đăng Hoàn**

Backend Developer

Node.js • Express • MongoDB

---
