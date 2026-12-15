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


## Application Architecture

FixTrail follows a client-server architecture using the MERN stack.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Login / Register]
    B --> D[Dashboard]
    D --> E[Express REST API]
    E --> F[Authentication Middleware]
    F --> G[Controllers]
    G --> H[Error Normalization]
    H --> I[SHA-256 Fingerprinting]
    G --> J[MongoDB Database]
    J --> K[Users Collection]
    J --> L[Errors Collection]
    J --> M[Fixes Collection]
    G --> B
```

**Architecture workflow:**
1. Users interact with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. Authentication middleware verifies protected requests using JWT.
4. Controllers process error logs, solutions and feedback.
5. Error logs are normalized and fingerprinted using SHA-256 to identify duplicates.
6. MongoDB stores user accounts, errors and solutions.
7. The backend returns results to the frontend for display.



## Application Screenshots

The following screenshots demonstrate the main features and user interface of FixTrail.

### 1. Login Page
![FixTrail Login](screenshots/Login.png)

### 2. Dashboard
![FixTrail Dashboard](screenshots/dashboard.png)

### 3. Error History and Search Filters
![Error History](<screenshots/error history.png>)

### 4. Error Details
![Error Details](<screenshots/error details1.png>)

### 5. Solutions and Helpful Feedback
![Solutions and Helpful Feedback](<screenshots/error details2.png>)


## AI Development Experience – CodeZero

CodeZero AI IDE by Frigga Labs was used during the development of FixTrail to assist with code understanding, feature planning, implementation, and project documentation.

I used CodeZero to review the existing project structure, plan improvements, and implement selected features. I reviewed and approved the proposed changes before applying them and tested the implemented features in the application.

### Specific Development Tasks Completed Using CodeZero

1. **Error Details View:** Used CodeZero to implement a dedicated error details page that displays error information, saved solutions, resolution steps, and helpful feedback.

2. **Dashboard Search and Filters:** Used CodeZero to add case-insensitive error title search and combined filters for status, severity, and category.

3. **Project README Documentation:** Used CodeZero to create project documentation covering the overview, features, technologies, project structure, setup instructions, and API endpoints.

### Experience with AI-Assisted Development

Using CodeZero helped me understand how AI-assisted development can support feature planning, code implementation, and documentation. I reviewed the generated changes, tested the functionality, and verified the results as part of the development process.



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
        auth.test.js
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

### Backend automated tests

The backend uses Jest and Supertest for automated testing.

Run the backend tests from the `server/` directory:

```bash
npm test
```

The current automated test suite includes:

**Authentication tests (`auth.test.js`):**
- Verify the API welcome endpoint.
- Reject requests without an authentication token.
- Reject invalid authentication tokens.

**Fingerprint tests (`fingerprint.test.js`):**
- Verify SHA-256 fingerprint generation.
- Verify consistent fingerprints for identical errors.
- Verify different fingerprints for different errors.
- Verify timestamp normalization.
- Verify whitespace normalization.
- Reject empty error logs.

**Latest test result:** 9 tests passed across 2 test suites.

### Frontend quality checks

From `client/`, run:

```bash
npm run build
npm run lint
```

### Manual application testing

The application was also manually checked for registration, login, error submission, duplicate detection, dashboard statistics, solution submission, helpful feedback, and data persistence.


## Future improvements

- Add meaningful automated tests for fingerprinting and authenticated API routes.
- Make the frontend API base URL configurable for development and deployment.
- Prevent duplicate helpful votes per user.
- Add error status management and a dedicated API endpoint for fetching one error's details.
- Improve session handling for expired JWTs and add production deployment guidance.
