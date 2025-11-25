# Quick Setup Guide

## Step-by-Step Setup

### 1. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 2. Configure Backend

Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecoloop
JWT_SECRET=your_secret_key_here
OPENAI_API_KEY=optional_openai_key
NODE_ENV=development
```

**Important Notes:**
- If you don't have MongoDB installed locally, you can:
  - Install MongoDB locally, OR
  - Use MongoDB Atlas (free tier available)
  - The app will still work without MongoDB (uses mock data)

### 3. Start MongoDB (if using local)

**Windows:**
```bash
# MongoDB should start automatically as a service
# Or start manually:
mongod
```

**Mac/Linux:**
```bash
# Using Homebrew (Mac):
brew services start mongodb-community

# Or manually:
mongod
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The browser should automatically open to `http://localhost:3000`

### 5. First Use

1. Click "Login" in the navbar
2. Click "Register" to create an account
3. Fill in username, email, and password
4. Start using the app!

## Troubleshooting

### Backend Issues

**Port 5000 already in use:**
- Change `PORT` in `backend/.env` to another port (e.g., 5001)
- Update frontend proxy in `frontend/package.json` if needed

**MongoDB connection error:**
- The app will still work with mock data
- To use real database: Ensure MongoDB is running or connection string is correct

### Frontend Issues

**Port 3000 already in use:**
- React will ask to use another port (usually 3001)
- Accept or change in terminal

**Cannot connect to backend:**
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled in backend

## Testing Without Database

The application is designed to work even without MongoDB:
- All endpoints have fallback mock data
- You can test all features
- Data won't persist between restarts

## Next Steps

1. Explore all pages in the app
2. Try the AI chat (bottom right corner)
3. Schedule a return
4. Check your dashboard
5. View the leaderboard

Enjoy using EcoLoop! 🌱


