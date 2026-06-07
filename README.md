# Customer Support Ticket System

A full-stack ticket management system built with Node.js, Express, MongoDB, and React.

## Features

- **Customer Features:**
  - Create support tickets with title, description, and priority
  - Track ticket status (Open, In Progress, Closed)
  - View all personal tickets
  - See ticket details and notes

- **Admin Features:**
  - View all customer tickets
  - Update ticket status
  - Assign tickets to staff
  - Add notes to tickets
  - Delete tickets
  - View system reports and metrics

- **Reporting:**
  - Summary of tickets by status
  - Tickets breakdown by priority
  - System metrics and statistics

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or connection string available)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/customer-support
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Register/Login:**
   - Navigate to http://localhost:3000
   - Register a new account (choose customer or admin role)
   - Login with your credentials

2. **Customer:**
   - Click "Create New Ticket" to report an issue
   - Fill in the subject, description, and priority level
   - View all your tickets and their status

3. **Admin:**
   - View all customer tickets
   - Filter tickets by status
   - Update ticket status (Open → In Progress → Closed)
   - Add notes to tickets
   - Delete tickets if needed
   - View system reports and metrics

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tickets
- `POST /api/tickets` - Create a new ticket
- `GET /api/tickets` - List all tickets (filtered by role)
- `GET /api/tickets/:id` - Get ticket details
- `PATCH /api/tickets/:id` - Update ticket status/notes
- `DELETE /api/tickets/:id` - Delete a ticket

### Reports
- `GET /api/reports/summary` - Get ticket summary by status
- `GET /api/reports/by-priority` - Get tickets by priority
- `GET /api/reports/metrics` - Get system metrics

## Project Structure

```
customer-support-system/
├── backend/
│   ├── config/           # Database configuration
│   ├── controllers/      # Business logic
│   ├── middleware/       # Auth and error handling
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── server.js         # Express server
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API client
│   │   ├── styles/       # CSS styles
│   │   ├── utils/        # Helper functions
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Test Data

To quickly test the system:

1. Register as a customer:
   - Name: John Doe
   - Email: customer@example.com
   - Password: password123
   - Role: Customer

2. Register as an admin:
   - Name: Admin User
   - Email: admin@example.com
   - Password: password123
   - Role: Admin

## Technology Stack

- **Backend:**
  - Express.js - Web framework
  - MongoDB - NoSQL database
  - Mongoose - ODM
  - JWT - Authentication
  - bcryptjs - Password hashing

- **Frontend:**
  - React - UI library
  - React Router - Routing
  - Fetch API - HTTP client

## Notes

- The JWT secret in `.env` should be changed in production
- MongoDB connection string can be updated to a remote MongoDB Atlas instance
- CORS is enabled to allow frontend to communicate with backend
- Passwords are hashed with bcryptjs for security
