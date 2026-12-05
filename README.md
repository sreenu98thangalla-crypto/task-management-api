# Task Management REST API

A backend REST API application that allows users to register, log in, and manage their personal tasks securely.

## Technologies Used

- Node.js
- Express.js
- SQLite
- JavaScript
- JWT Authentication
- bcrypt
- REST APIs
- Postman

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Create a task
- Get all tasks belonging to the logged-in user
- Get a task by ID
- Update a task
- Delete a task
- Input validation and error handling
- SQLite database integration

## API Endpoints

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register/` | Register a new user |
| POST | `/login/` | Login and generate JWT |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks/` | Create a task |
| GET | `/tasks/` | Get all tasks |
| GET | `/tasks/:taskId/` | Get a specific task |
| PUT | `/tasks/:taskId/` | Update a task |
| DELETE | `/tasks/:taskId/` | Delete a task |

All task APIs require JWT authentication.

## Installation and Setup

1. Clone the repository.
2. Install dependencies:

   `npm install`

3. Create a `.env` file in the project root:

   `JWT_SECRET=your_secret_key`

4. Start the server:

   `node server.js`

5. Open:

   `http://localhost:3000`

## Testing

APIs were tested using Postman, including registration, login, JWT authentication, and task CRUD operations.

## Author

Software Developer Fresher