# Backend API Activity

A RESTful backend API built with **Node.js + Express.js**, featuring authentication with JWT (Access & Refresh Tokens), email verification, and a **Dream Journal** CRUD module — all backed by **NeonDB (PostgreSQL)**.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** NeonDB (PostgreSQL via `pg`)
- **Authentication:** JWT (Access Token 15m + Refresh Token 7d)
- **Email:** Nodemailer (Ethereal for testing)
- **Validation:** Zod
- **Password Hashing:** bcryptjs

## Folder Structure

```
src/
├── config/
│   ├── db.js           # PostgreSQL pool connection
│   └── initDb.js       # Table initialization script
├── routes/
│   ├── authRoutes.js   # Auth API routes
│   └── dreamRoutes.js  # Dream CRUD routes
├── middlewares/
│   └── authMiddleware.js # JWT requireAuth middleware
├── controllers/
│   ├── authController.js  # HTTP handlers for auth
│   └── dreamController.js # HTTP handlers for dreams
├── repositories/
│   ├── userRepository.js  # Raw DB queries for users
│   └── dreamRepository.js # Raw DB queries for dreams
├── services/
│   ├── authService.js     # Auth business logic
│   └── dreamService.js    # Dream business logic
├── utils/
│   └── mailer.js          # Nodemailer email utility
└── app.js                 # Express app setup

server.js                  # Entry point
```

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Eychz/Backend-API.git
   cd Backend-API
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables by copying `.env.example` to `.env`:
   ```env
   PORT=8000
   DATABASE_URL=your_neondb_connection_string
   JWT_SECRET=your_jwt_secret
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_gmail@gmail.com
   SMTP_PASSWORD=your_app_password
   SMTP_FROM=your_gmail@gmail.com
   BACKEND_URL=http://localhost:8000
   FRONTEND_URL=http://localhost:3000
   ```

4. Run the server:
   ```bash
   npm run dev
   ```

---

## API Endpoints (Postman Testable)

### Auth — `/api/auth`

| Method | Endpoint           | Body / Query                             | Description                      |
|--------|--------------------|------------------------------------------|----------------------------------|
| POST   | `/api/auth/signup` | `{ "email": "", "password": "" }`        | Register a new user              |
| GET    | `/api/auth/verify` | `?token=<verificationToken>`             | Verify email via token           |
| POST   | `/api/auth/login`  | `{ "email": "", "password": "" }`        | Login and receive tokens         |
| POST   | `/api/auth/refresh`| `{ "token": "<refreshToken>" }`          | Get new access token             |

> After signing up, check your inbox for the verification email. We use **Gmail SMTP** for sending emails.

---

### Dream Journal — `/api/dreams` 🔒 (Requires `Authorization: Bearer <accessToken>`)

| Method | Endpoint           | Body                                                                                     | Description              |
|--------|--------------------|------------------------------------------------------------------------------------------|--------------------------|
| POST   | `/api/dreams`      | `{ "title": "", "content": "", "lucidityLevel": 7, "date": "2026-05-06T00:00:00.000Z" }` | Create a new dream       |
| GET    | `/api/dreams`      | —                                                                                        | Get all your dreams      |
| GET    | `/api/dreams/:id`  | —                                                                                        | Get a specific dream     |
| PUT    | `/api/dreams/:id`  | Any subset of dream fields                                                               | Update a specific dream  |
| DELETE | `/api/dreams/:id`  | —                                                                                        | Delete a specific dream  |

---

## Data Flow

```
Routes → Middleware → Controllers → Services → Repositories → DB
```

Each layer has a single responsibility:
- **Routes**: Define HTTP endpoints and apply middleware
- **Middleware**: `requireAuth` — validates JWT and attaches `req.user`
- **Controllers**: Parse request, call service, send response
- **Services**: Contain business logic
- **Repositories**: Execute raw SQL queries against PostgreSQL
