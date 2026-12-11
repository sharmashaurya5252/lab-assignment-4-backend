# Secure Connect and Communication Platform

A secure backend application built using Node.js, Express.js, MongoDB and Socket.IO. It provides user authentication, JWT-protected routes, secure notes management and real-time chat functionality.

## Features

- User Signup and Login
- Password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- Role-Based Access Control (RBAC)
- Secure Notes CRUD operations
- Real-time chat using Socket.IO
- Chat rooms
- Event-driven architecture using Node.js EventEmitter
- MongoDB database integration

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Socket.IO
- dotenv

## Project Structure

```text
Lab-4 Backend/
│
├── events/
│   └── appEvents.js
│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── auth.js
│   └── notes.js
│
├── socket/
│   └── chat.js
│
├── utils/
│   └── token.js
│
├── public/
│   └── chat.html
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Installation

1. Clone the repository or download the project.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory.

## Environment Variables

Add the following configuration to your `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
ADMIN_EMAIL=your_admin_email
```

Replace the placeholder values with your actual configuration.

## Run the Project

Start the server using:

```bash
node server.js
```

Server runs at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/auth/me` | Get authenticated user |
| GET | `/api/auth/users` | Get all users (Admin only) |

### Notes API

All notes routes require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Get all user's notes |
| GET | `/api/notes/:id` | Get a specific note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

### Authentication Header

For protected HTTP requests, provide:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Real-Time Chat

The application uses Socket.IO for real-time communication.

- Users connect using JWT authentication.
- Users automatically join the `general` room.
- Users can join other chat rooms.
- Messages are broadcast to users in the selected room.

### Socket Events

| Event | Description |
|---|---|
| `joinRoom` | Join a chat room |
| `chatMessage` | Send and receive messages |
| `systemMessage` | Receive join/leave notifications |

### Chat Message Example

```json
{
  "room": "general",
  "message": "Hello everyone!"
}
```

Open the chat interface in your browser:

```text
http://localhost:5000/chat.html
```

## Event-Driven Architecture

Node.js EventEmitter is used to handle application events.

Implemented events:

- `userRegistered`
- `userLoggedIn`
- `noteCreated`
- `noteDeleted`
- `chatMessage`

These events help track important activities in the application.

## Security Features

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Protected routes prevent unauthorized access.
- RBAC restricts admin-only operations.
- Users can access only their own notes.
- Environment variables are used to store sensitive configuration.

## Testing

API endpoints can be tested using Postman.

The real-time chat functionality can be tested through the browser using the provided `chat.html` interface.

## Author

**Name:** Aarush Tyagi 
**Course:** Backend Development
**Assignment:** Lab 4 – Secure Connect and Communication Platform

---