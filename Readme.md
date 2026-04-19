ORBI Group Investment Configurator
Project for real estate investment calculation in Batumi, Georgia. Includes an interactive dashboard with ROI calculator and a lead generation system.

Project Structure
/client: React application (Investment dashboard, slider, modal forms).

/server: Node.js Express server (API for handling lead data).

Features
Interactive investment amount slider with dynamic ROI calculation.

Goal-based strategy selection.

Lead capture system with email and phone validation.

Responsive lead handling API.

Installation
Backend Setup
Navigate to the server directory:

Bash
cd server
Install dependencies:

Bash
npm install
Start the server:

Bash
node server.js
The server will run on http://localhost:5000.

Frontend Setup
Navigate to the root/client directory:

Bash
npm install
Start the development server:

Bash
npm start
API Documentation
POST /api/invest-plan
Submits user investment preferences and contact details.

Request Body:

JSON
{
  "email": "string",
  "whatsapp": "string",
  "amount": "string",
  "goal": "string"
}
Responses:

200 OK: Data received and logged.

400 Bad Request: Missing required fields (email).

Data Logging
All incoming leads are automatically appended to leads.log in the server directory for persistence without the need for a heavy database setup during the initial phase.

Environment Variables
Create a .env file in the server directory if you need to customize the port:

Plaintext
PORT=5000