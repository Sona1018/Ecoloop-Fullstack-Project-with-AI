# EcoLoop - Execution Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies

**Option A: Install Everything at Once**
```bash
npm run install-all
```

**Option B: Install Separately**
```bash
# Backend
cd backend
npm install
cd ..

# Frontend
cd frontend
npm install
cd ..
```

### Step 2: Configure Backend

Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecoloop
JWT_SECRET=ecoloop_secret_key_2024
OPENAI_API_KEY=
NODE_ENV=development
```

**Note:** 
- MongoDB is optional - app works with mock data if MongoDB isn't available
- OpenAI API key is optional - chat uses smart mock responses if not provided

### Step 3: Run the Application

**Open TWO terminal windows:**

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The frontend will automatically open at `http://localhost:3000`

## ✅ Verification Checklist

After starting both servers, verify:

1. **Backend is running:**
   - Check Terminal 1 for: `🚀 Server running on port 5000`
   - Visit: `http://localhost:5000/api/health`
   - Should see: `{"status":"OK","message":"EcoLoop API is running"}`

2. **Frontend is running:**
   - Browser opens automatically at `http://localhost:3000`
   - You see the EcoLoop homepage
   - No console errors

3. **Test Features:**
   - ✅ Click "Login" → Register a new account
   - ✅ Navigate to "Refill Station" → Select a station → Generate QR code
   - ✅ Go to "Return Scheduler" → Schedule a return
   - ✅ Visit "PackLite Checkout" → Select packaging option
   - ✅ Check "Dashboard" → View your stats
   - ✅ Open "Profile" → View leaderboard
   - ✅ Click chat icon (bottom right) → Test AI chat

## 🔧 Common Issues & Solutions

### Issue: "Cannot find module"
**Solution:** Run `npm install` in the respective folder (backend or frontend)

### Issue: "Port 5000 already in use"
**Solution:** 
- Change `PORT=5001` in `backend/.env`
- Or kill the process using port 5000

### Issue: "MongoDB connection error"
**Solution:** 
- This is OK! The app works without MongoDB
- To use MongoDB: Install and start MongoDB service
- Or use MongoDB Atlas (cloud)

### Issue: "Frontend can't connect to backend"
**Solution:**
- Ensure backend is running on port 5000
- Check `frontend/package.json` has `"proxy": "http://localhost:5000"`
- Clear browser cache and reload

### Issue: "AI Chat not responding"
**Solution:**
- If no OpenAI key: Mock responses work automatically
- If using OpenAI: Verify API key in `backend/.env`

## 📱 Testing the Full Stack

### Test User Flow:
1. **Register** → Create account
2. **Find Station** → Generate QR code
3. **Schedule Return** → Pick a date (try Sunday for bonus!)
4. **Checkout** → Select eco-packaging
5. **Dashboard** → See your impact
6. **Chat** → Ask about refills, returns, points

### Test API Endpoints (using Postman or curl):

```bash
# Health check
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"test123"}'

# Get stations
curl http://localhost:5000/api/stations

# Chat
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Tell me about refills"}'
```

## 🎯 Development Mode

For auto-reload during development:

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm start
# Already has hot-reload enabled
```

## 📊 Database Setup (Optional)

### Local MongoDB:
1. Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and start service
3. Use: `mongodb://localhost:27017/ecoloop`

### MongoDB Atlas (Cloud):
1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in `backend/.env`

## 🌐 Production Deployment

### Backend (Heroku/Railway/Render):
1. Set environment variables
2. Deploy `backend` folder
3. Update `MONGODB_URI` to production database

### Frontend (Netlify/Vercel):
1. Build: `cd frontend && npm run build`
2. Deploy `build` folder
3. Set API URL in environment variables

## ✨ Features to Test

- [x] User authentication (register/login)
- [x] Refill station finder with QR codes
- [x] Return scheduler with Sunday bonus
- [x] PackLite checkout with emissions chart
- [x] Dashboard with charts and badges
- [x] Profile with leaderboard
- [x] AI chatbox (works with or without OpenAI)

## 🎉 You're All Set!

The full-stack EcoLoop application is ready to use. All features are connected:
- ✅ Frontend ↔️ Backend API
- ✅ Backend ↔️ MongoDB (optional)
- ✅ Frontend ↔️ AI Chat ↔️ Backend

Enjoy building a sustainable future! 🌱


