# Authentication & Authorization Backend

A secure backend system built with **Node.js**, **Express**, and **MongoDB**. It handles user registration, login, and role-based access control (Student vs. Admin) using **JWT (JSON Web Tokens)**.

##Features
- **Signup:** Secure user registration with password hashing (bcrypt).
- **Login:** User authentication returning a JWT token.
- **Role-Based Access:** Middleware to protect routes for `Student` or `Admin`.
- **Security:**
  - Passwords are hashed (never stored in plain text).
  - Protected routes verify tokens via Cookies or Headers.
  - Standard `.gitignore` setup to protect sensitive keys.

##  Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Atlas)
- **Authentication:** JWT & Bcrypt
- **Tools:** Postman (for testing API)

## Installation & Run

1. **Clone the repository**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)
   cd auth-backend