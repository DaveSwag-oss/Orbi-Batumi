# ORBI Group — Investment Configurator

Project for real estate investment calculation in Batumi, Georgia. Includes an interactive dashboard with ROI calculator and a lead generation system with admin panel protected by Google OAuth2.

---

## Project Structure

Orbi batumi/
├── client/
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── Admin.html
│   └── asset.html
└── server/
    ├── config/
    │   └── passport.js
    ├── middleware/
    │   └── auth.js
    ├── routes/
    │   ├── auth.js
    │   └── leads.js
    ├── models/
    │   └── Lead.js
    ├── .env
    ├── .env.example
    └── server.js

---

## Features

- Interactive investment amount slider with dynamic ROI calculation
- Goal-based strategy selection
- Lead capture system with email and WhatsApp validation
- MongoDB database for lead storage
- Admin panel protected by Google OAuth2
- Delete leads from admin panel

---

## Installation

### 1. Clone the repository

git clone https://github.com/YOUR_USERNAME/orbi-batumi.git
cd orbi-batumi

### 2. Backend Setup

cd server
npm install

Create .env file in /server:

PORT=5000
MONGO_URI=mongodb://localhost:27017/orbi_db
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
ADMIN_EMAIL=your@gmail.com
SESSION_SECRET=your_secret_string

Start the server:

node server.js

Server runs on http://localhost:5000

---

## API Documentation

### POST /api/invest-plan
Saves user investment preferences and contact details.

Request Body:
{
  "email": "string",
  "whatsapp": "string",
  "amount": "string",
  "goal": "string"
}

Responses:
- 200 OK — Lead saved to database
- 400 Bad Request — Missing required fields

### GET /api/leads/secret-view 🔒
Returns all leads sorted by date. Requires authentication.

### DELETE /api/leads/:id 🔒
Deletes a lead by ID. Requires authentication.

---

## Auth

Admin panel is protected by Google OAuth2 via Passport.js.

- Login: http://localhost:5000/auth/google
- Logout: http://localhost:5000/auth/logout
- Admin panel: http://localhost:5000/admin

Only the email specified in ADMIN_EMAIL has access.

---

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Auth: Passport.js, Google OAuth2
- Other: dotenv, express-session, cors