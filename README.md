# Simple Node.js Express Project

A simple development server with User and Task management using Express, Sequelize ORM, and MySQL.

## Features

- ✅ Express.js server with JSON responses
- ✅ User Management: Registration, Login, CRUD operations
- ✅ Task Management: Create, Read, Update, Delete tasks
- ✅ MySQL integration with Sequelize ORM
- ✅ CORS enabled
- ✅ Simple and clean code (no JWT, no complex auth)

## Prerequisites

- **Node.js**: v24.16.0 (or compatible)
- **MySQL**: v8+
- **npm**: v10+

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/jwno1/nodejs_day1.git
cd nodejs_day1
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create MySQL database
```bash
mysql -u root -p
CREATE DATABASE nodejs_day1;
EXIT;
```

### 4. Configure environment
```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=nodejs_day1
DB_USER=root
DB_PASSWORD=your_mysql_password
PORT=3000
```

### 5. Start the server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server runs on: **http://localhost:3000**

## API Endpoints

### Root Endpoint
```
GET /
```
Returns welcome message with all available endpoints.

### User Management

#### Register User
```bash
POST /api/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "john_doe",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

#### Login User
```bash
POST /api/users/login

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get All Users
```bash
GET /api/users
```

#### Get User by ID
```bash
GET /api/users/:id
```

#### Update User
```bash
PUT /api/users/:id

{
  "firstName": "Jane",
  "lastName": "Smith",
  "phone": "+0987654321"
}
```

#### Delete User
```bash
DELETE /api/users/:id
```

### Task Management

#### Create Task
```bash
POST /api/tasks

{
  "userId": 1,
  "title": "Complete project",
  "description": "Finish the Node.js project",
  "status": "pending",
  "priority": "high",
  "dueDate": "2025-12-31T23:59:59Z"
}
```

#### Get All Tasks
```bash
GET /api/tasks

# Optional filters
GET /api/tasks?status=pending&priority=high&userId=1
```

#### Get Task by ID
```bash
GET /api/tasks/:id
```

#### Update Task
```bash
PUT /api/tasks/:id

{
  "title": "Updated task title",
  "status": "in_progress",
  "priority": "medium"
}
```

#### Delete Task
```bash
DELETE /api/tasks/:id
```

## Task Status & Priority

**Status Options:**
- `pending` (default)
- `in_progress`
- `completed`

**Priority Options:**
- `low`
- `medium` (default)
- `high`

## Project Structure

```
node-express-api/
├── src/
│   ├── config/
│   │   └── database.js           # Database configuration
│   ├── controllers/
│   │   ├── userController.js     # User CRUD operations
│   │   └── taskController.js     # Task CRUD operations
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── Task.js               # Task model
│   │   └── index.js              # Model associations
│   ├── routes/
│   │   ├── userRoutes.js         # User API routes
│   │   └── taskRoutes.js         # Task API routes
│   └── server.js                 # Main server file
├── .env.example                  # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Testing with cURL

### Register a user
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get all users
```bash
curl http://localhost:3000/api/users
```

### Create a task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "title": "My first task",
    "description": "Complete this task",
    "priority": "high"
  }'
```

### Get all tasks
```bash
curl http://localhost:3000/api/tasks
```

## Troubleshooting

### Database connection error
- Ensure MySQL is running
- Check database credentials in `.env`
- Verify the database exists: `SHOW DATABASES;`

### Port already in use
- Change the PORT in `.env`
- Or kill the process: `lsof -ti:3000 | xargs kill -9`

### Module not found
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then run `npm install`

## License

MIT
