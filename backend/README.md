# Year in Pixel - Backend

Backend API for the Year in Pixel plank tracking application.

## Tech Stack
- **Node.js + Express** - REST API server
- **SQLite (better-sqlite3)** - SQL database
- **JWT** - Token-based authentication
- **bcrypt** - Password hashing

## Setup

1. Install dependencies (already done if you see `node_modules/`):
```bash
npm install
```

2. Configure environment variables:
- Edit `.env` file and update `JWT_SECRET` with a secure random string in production

3. Start the server:
```bash
npm run dev    # Development mode with auto-reload
npm start      # Production mode
```

Server will run on `http://localhost:3001`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
  - Body: `{ username, email, password }`
  - Returns: `{ token, user: { id, username, email } }`
  
- `POST /api/auth/login` - Login user
  - Body: `{ username, password }`
  - Returns: `{ token, user: { id, username, email } }`

### Plank Records (Protected - requires JWT token)
- `GET /api/plank/records` - Get all records for logged-in user
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ records: [...] }`
  
- `POST /api/plank/toggle` - Toggle completion for a day
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ dayOfYear, year }`
  - Returns: `{ completed, dayOfYear, year }`

### Health Check
- `GET /api/health` - Server status check

## Database Schema

### users
- `id` INTEGER PRIMARY KEY
- `username` TEXT UNIQUE NOT NULL
- `email` TEXT UNIQUE NOT NULL
- `password_hash` TEXT NOT NULL
- `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP

### plank_records
- `id` INTEGER PRIMARY KEY
- `user_id` INTEGER NOT NULL (FK → users.id)
- `day_of_year` INTEGER NOT NULL
- `year` INTEGER NOT NULL
- `completed` BOOLEAN DEFAULT FALSE
- `completed_at` DATETIME
- UNIQUE(user_id, day_of_year, year)

## Database File
- `plank_tracker.db` - SQLite database file (auto-created on first run)
- Located in the backend directory
- Automatically initializes schema if tables don't exist

## Security Features
- JWT tokens expire after 7 days
- Passwords hashed with bcrypt (10 salt rounds)
- Protected routes require valid JWT token
- SQL injection protection via prepared statements
