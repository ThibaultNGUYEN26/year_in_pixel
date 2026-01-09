# Year in Pixel - Plank Tracker 🏋️

A full-stack web application to track your daily plank challenge progress throughout the year. Starting with 10 seconds on January 1st, the goal increases by 10 seconds each day.

## 🏗️ Project Structure

```
year_in_pixel/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/      # Login & Register components
│   │   │   └── YearPixels/ # Main tracker component
│   │   ├── services/      # API service layer
│   │   └── App.jsx
│   └── package.json
│
└── backend/           # Node.js + Express backend
    ├── routes/        # API routes (auth, plank)
    ├── middleware/    # Authentication middleware
    ├── database.js    # SQLite database setup
    └── server.js
```

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- CSS3

### Backend
- Node.js + Express
- SQLite (better-sqlite3)
- JWT authentication
- bcrypt for password hashing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Configure environment variables:
- Edit `.env` file and set a secure `JWT_SECRET` for production

4. Start the backend server:
```bash
node server.js
```

Backend will run on **http://localhost:3001** ✅

### Frontend Setup

1. Open a new terminal and navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on **http://localhost:5173** (or next available port)

## 📝 Features

✅ **User authentication** - Secure register/login with JWT  
✅ **SQL database** - All data persisted in SQLite  
✅ **Daily plank tracking** - Progressive challenge (10s → +10s per day)  
✅ **Visual calendar** - Interactive grid showing completion status  
✅ **Progress statistics** - Track completed days and goals  
✅ **Responsive design** - Works on desktop and mobile  
✅ **Auto-save** - All progress automatically saved to database  

## 🎯 How to Use

1. **Register** an account with username, email, and password
2. **Login** to access your tracker
3. **Click any day** to mark your plank as complete
4. Track your progress throughout the year!

## 📊 Challenge Details

- **Day 1 (Jan 1)**: 10 seconds
- **Day 2 (Jan 2)**: 20 seconds
- **Day 3 (Jan 3)**: 30 seconds
- ...and so on!
- **Day 365**: 1 hour 30 seconds

## 🔐 API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/plank/records` - Get user's plank records (protected)
- `POST /api/plank/toggle` - Toggle day completion (protected)

## 📦 Database Schema

**users**: id, username, email, password_hash, created_at  
**plank_records**: id, user_id, day_of_year, year, completed, completed_at

## 🌐 Deployment

Ready for deployment to:
- **Frontend**: Vercel, Netlify
- **Backend**: Railway, Render, Fly.io

See deployment guides in respective folders.

## 📄 License

ISC
