# Contact Backend API

This is a RESTful backend API for managing contacts with user authentication. Users can register using name, email and password, log in, and securely create, update, and delete their contacts.

## Features
- User registration and login
- JWT-based authentication & protected routes
- CRUD operations for contacts
- Password hashing using bcrypt
- Centralized error handling middleware

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- JSON Web Tokens (JWT)

## Project Structure
- controllers/ → Route function's logic
- routes/ → API routes
- models/ → MongoDB schemas
- middleware/ → Auth & error handling
- config/ → Database connection

## Authentication
- Uses JWT for secure access
- Protected routes require valid token

## 📌 API Endpoints

### User Routes
- POST /api/users/register
- POST /api/users/login

### Contact Routes (Protected)
- GET /api/contacts
- POST /api/contacts
- PUT /api/contacts/:id
- DELETE /api/contacts/:id

## Setup Instructions

1. Clone the repository
2. Install dependencies:
     `npm install`
3. Add .env file:
   - MONGO_URI=
   - ACCESS_TOKEN_SECRET=
4. Run server:
     `npm start`


## Testing
All API endpoints were tested using Thunder Client.

