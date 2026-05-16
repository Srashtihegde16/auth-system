# Authentication & Authorization System

## Introduction
This project implements a secure backend authentication and authorization system using Node.js, Express.js, MongoDB, JWT, and bcrypt.

## Features
- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Authentication
- Role-Based Authorization
- Admin and Student Roles
- Protected Routes

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Installation

1. Clone repository
2. Install dependencies

```bash
npm install
```

3. Create .env file

```env
PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=mysecretkey
```

4. Start server

```bash
npm run dev
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

### Admin Routes
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/admin/users | Get All Users |
| DELETE | /api/admin/users/:id | Delete User |

### Student Routes
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/student/profile | Get Own Profile |

## Functionalities
- Only authenticated users can access protected routes
- Admin can access all users
- Students can access only their own profile
- Unauthorized access is restricted