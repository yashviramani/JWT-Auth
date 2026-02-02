# JWT Authentication & Authorization API

A **secure and production-ready authentication system** built with **Node.js, Express, TypeScript, and MongoDB**, implementing **JWT Access & Refresh Tokens**, **RSA public/private key encryption (RS256)**, **refresh token rotation**, and **token blacklisting**.

This project can be used as a backend starter for **MERN apps**, **microservices**, or any application requiring robust authentication.

---

## Features

* User Registration
* Admin Registration
* Secure Login with **bcrypt password hashing**
* JWT **Access Token** (15 minutes expiry)
* JWT **Refresh Token** (7 days expiry)
* **Refresh Token Rotation** (old token invalidated on use)
* Token Blacklisting on Logout
* Protected Routes using Middleware
* Role-based Access (**User / Admin**)
* MongoDB persistence using Mongoose
* Written in **TypeScript** for type safety

---

## Tech Stack

* **Node.js**
* **Express.js**
* **TypeScript**
* **MongoDB + Mongoose**
* **JWT (RS256 – Public/Private Key)**
* **bcryptjs**

---

## Project Structure

```
src/
│── controllers/
│   └── controller.ts
│
│── middleware/
│   └── middleware.ts
│
│── models/
│   ├── user.ts
│   ├── refreshtoken.ts
│   └── blacklisttoken.ts
│
│── routes/
│   └── routes.ts
│
│── keys/
│   └── keys.ts
│
│── app.ts
│── server.ts
```

---

## 🔑 Authentication Flow

1. User/Admin registers
2. User logs in
3. Server returns:

   * Access Token (short-lived)
   * Refresh Token (long-lived)
4. Access token is used to access protected routes
5. When access token expires:

   * Refresh token is sent to `/refresh`
   * New access & refresh tokens are generated
6. On logout:

   * Access token is blacklisted
   * Refresh token is removed from database

---

## 📌 API Endpoints

### 🔹 Auth Routes

| Method | Endpoint         | Description                |
| ------ | ---------------- | -------------------------- |
| POST   | `/register`      | Register a new user        |
| POST   | `/registerAdmin` | Register a new admin       |
| POST   | `/login`         | Login user/admin           |
| POST   | `/refresh`       | Refresh access token       |
| POST   | `/logout`        | Logout user                |
| GET    | `/profile`       | Get logged-in user profile |

---

### 🔹 User Management

| Method | Endpoint       | Description    |
| ------ | -------------- | -------------- |
| GET    | `/getallusers` | Get all users  |
| GET    | `/getalladmin` | Get all admins |

---

## 🔐 Security Highlights

* Passwords hashed using **bcrypt**
* JWT signed using **RS256 (asymmetric encryption)**
* Refresh tokens stored securely in database
* Token reuse prevention using **rotation strategy**
* Blacklisted access tokens cannot be reused after logout

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

RSA keys are managed inside the `keys/` directory.

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the server

```bash
npm run dev
```

Server will start on:

```
http://localhost:5000
```

---

## 🧪 Testing

You can test APIs using:

* Postman
* Thunder Client
* REST Client

Make sure to include:

```
Authorization: Bearer <access_token>
```

for protected routes.

---

## 📌 Use Cases

* MERN Stack Authentication
* Secure Backend APIs
* Role-based Systems
* Microservices Authentication
* Learning JWT & Security Best Practices

---

## 🧠 Future Improvements

* Role-based route authorization (RBAC)
* Email verification
* Password reset flow
* Rate limiting
* OAuth (Google, GitHub)

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙌 Author

**Yashvi Ramani**

If you like this project, don’t forget to ⭐ the repo!
