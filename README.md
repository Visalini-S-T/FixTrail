# FixTrail

**Developer Error Memory and Solution Tracking System**

FixTrail is a MERN application for saving software error logs and keeping solutions alongside them. It helps developers recognize recurring errors and refer back to the fixes they have recorded.

## Problem and solution

Developers often spend time diagnosing the same errors repeatedly, while useful investigation notes and fixes are scattered across terminals, documents, and chat history. FixTrail provides an authenticated workspace to submit error logs, detect matching logs, review error history, and save step-by-step solutions.

## Features

- User registration and login with password hashing and JWT authentication.
- Protected API routes scoped to the logged-in user.
- Error log submission with normalization and SHA-256 fingerprinting.
- Duplicate detection for matching fingerprints belonging to the same user.
- Dashboard with error history and counts for total, open, and resolved errors and saved solutions.
- Error details view showing the original log and its saved solutions.
- Solution submission with optional step-by-step instructions.
- Helpful feedback that increments a solution's helpful count.

## Technology

- **MongoDB Atlas** and **Mongoose** for persistence.
- **Express.js** and **Node.js** for the REST API.
- **React** and **Vite** for the frontend.
- **JWT** for API authentication and **bcryptjs** for password hashing.
- **Axios** for frontend API requests.

## Project structure

```text
FixTrail/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Auth.jsx
│   │   ├── Auth.css
│   │   ├── Dashboard.jsx
│   │   ├── ErrorDetails.jsx
│   │   ├── ErrorDetails.css
│   │   ├── SubmitError.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   ├── errorController.js
│   │   └── fixController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Error.js
│   │   ├── Fix.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── errorRoutes.js
│   │   └── fixRoutes.js
│   ├── tests/
│   │   └── fingerprint.test.js
│   ├── utils/
│   │   ├── fingerprint.js
│   │   └── normalizeError.js
│   ├── .env.example
│   ├── mongo-test.js
│   ├── package-lock.json
│   ├── package.json
│   ├── server.js
│   └── tls-test.js
└── .gitignore
```

## Getting started

### Prerequisites

- Node.js and npm.
- A MongoDB Atlas cluster and its connection URI.

### 1. Configure and run the backend

From the project root:

```bash
cd server
npm install
```

Create a `server/.env` file with your own values:

```dotenv
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
```

Replace the placeholders with your own MongoDB Atlas details and a securely generated JWT secret. Do not commit `server/.env`; it is excluded by `.gitignore`. The checked-in `server/.env.example` is currently empty, so use the safe template above when creating your local file.

Start the API:

```bash
node server.js
```

The server connects to MongoDB before listening on port `5000` by default. Keep this terminal running.

### 2. Install and run the frontend

In a second terminal, from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite. The frontend currently sends API requests to `http://localhost:5000/api`; run the backend on that address and port for the default setup.

## API reference

All endpoints are prefixed with `/api`. Protected endpoints require:

```http
Authorization: Bearer <JWT>
```

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | No | Register with `name`, `email`, and `password`. |
| `POST` | `/auth/login` | No | Log in with `email` and `password`; returns a JWT and user profile. |
| `POST` | `/errors/analyze` | Yes | Submit an error using `title` and `originalLog`; optional fields include `category`, `severity`, and `tags`. Returns whether it matched an existing error for that user. |
| `GET` | `/errors` | Yes | List the logged-in user's errors, newest first. |
| `GET` | `/dashboard/stats` | Yes | Return error and solution counts for the logged-in user. |
| `POST` | `/fixes/:errorId` | Yes | Add a solution using `solution` and optional `steps` (an array of strings). |
| `GET` | `/fixes/:errorId` | Yes | List solutions for an error. |
| `POST` | `/fixes/helpful/:fixId` | Yes | Increment and return the solution's helpful count. |

The API is mounted in `server/server.js`; route definitions are in `server/routes/`. Protected error and solution operations check that the requested records belong to the authenticated user. Helpful feedback currently increments on each request; it does not prevent repeat votes.

## Testing and quality checks

From `client/`, run the available frontend checks:

```bash
npm run build
npm run lint
```

The backend currently has no implemented automated test suite: `server/tests/fingerprint.test.js` is empty, and the `test` script in `server/package.json` is a placeholder that exits with an error. For a basic manual check, start both applications, register and log in, submit an error, open its details, add a solution with steps, and mark the solution helpful.

## Future improvements

- Add meaningful automated tests for fingerprinting and authenticated API routes.
- Make the frontend API base URL configurable for development and deployment.
- Prevent duplicate helpful votes per user.
- Add error status management and a dedicated API endpoint for fetching one error's details.
- Improve session handling for expired JWTs and add production deployment guidance.
