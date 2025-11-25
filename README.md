# EcoLoop – Refill. Return. Reduce.

A full-stack React-based Single Page Application (SPA) designed to promote sustainable shopping. EcoLoop empowers users to reduce plastic waste and CO₂ emissions through refillable packaging, scheduled returns, and gamified rewards.

## 🚀 Features

### Frontend Features
- 🏠 **Home Page** - Eco mission statement and stats with CTA buttons
- 📍 **Refill Station Finder** - Find nearby stations and generate QR codes
- 🔁 **Return Scheduler** - Schedule packaging returns with Sunday bonus points
- 📦 **PackLite Checkout** - Choose eco-packaging options with emissions comparison
- 📊 **My Loop Dashboard** - Track plastic saved, CO₂ saved, and LoopPoints with charts
- 👤 **Profile Page** - User preferences and leaderboard
- 💬 **AI Chatbox** - Interactive AI assistant for eco-friendly guidance

### Backend Features
- 🔐 **Authentication** - User registration and login with JWT
- 📡 **RESTful API** - Complete API for all frontend features
- 🗄️ **MongoDB Integration** - Data persistence with Mongoose
- 🤖 **AI Chat Integration** - OpenAI API integration (with fallback)
- 📊 **Dashboard Analytics** - User stats and leaderboard
- 🔄 **Return Management** - Schedule and track returns

## 💻 Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Chart.js** - Data visualization
- **qrcode.react** - QR code generation
- **react-calendar** - Date picker
- **Axios** - HTTP client
- **lucide-react** - Icons

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **OpenAI API** - AI chat (optional)
- **CORS** - Cross-origin support

## 📁 Project Structure

```
ecoloop/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── RefillStation.js
│   │   └── Return.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── stations.js
│   │   ├── returns.js
│   │   ├── checkout.js
│   │   ├── dashboard.js
│   │   └── chat.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ChatBox.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── RefillStation.jsx
│   │   │   ├── ReturnScheduler.jsx
│   │   │   ├── PackLiteCheckout.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Profile.jsx
│   │   ├── styles/
│   │   │   ├── tailwind.css
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 📦 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Project
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecoloop
JWT_SECRET=your_jwt_secret_key_here_change_this
OPENAI_API_KEY=your_openai_api_key_here_optional
NODE_ENV=development
```

**Note:** 
- For local MongoDB: Use `mongodb://localhost:27017/ecoloop`
- For MongoDB Atlas: Use your connection string
- `OPENAI_API_KEY` is optional - the chat will use mock responses if not provided

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. Start the Application

#### Terminal 1 - Backend Server
```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

#### Terminal 2 - Frontend Development Server
```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## 🎯 Usage

### First Time Setup
1. Start both backend and frontend servers
2. Navigate to `http://localhost:3000`
3. Click "Login" in the navbar
4. Register a new account or use existing credentials
5. Start exploring the features!

### Features Walkthrough

1. **Home Page** - View mission statement and stats
2. **Refill Station** - Find stations and generate QR codes
3. **Return Scheduler** - Schedule returns and earn points
4. **PackLite Checkout** - Choose eco-packaging
5. **Dashboard** - View your impact and achievements
6. **Profile** - Manage preferences and view leaderboard
7. **AI Chat** - Click the chat icon (bottom right) for help

## 🔧 Configuration

### MongoDB Setup

#### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use `mongodb://localhost:27017/ecoloop` in `.env`

#### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env`

### OpenAI API (Optional)
1. Get API key from [OpenAI](https://platform.openai.com/)
2. Add to `.env` as `OPENAI_API_KEY`
3. If not provided, the chat uses intelligent mock responses

## 🚀 Deployment

### Backend Deployment (Heroku, Railway, etc.)
1. Set environment variables in your hosting platform
2. Update `MONGODB_URI` to your production database
3. Deploy the backend folder

### Frontend Deployment (Netlify, Vercel, etc.)
1. Build the frontend: `cd frontend && npm run build`
2. Update API endpoints if needed (currently uses proxy)
3. Deploy the `build` folder or connect to Git

### Environment Variables for Production
- `PORT` - Server port (usually set by hosting)
- `MONGODB_URI` - Production database URL
- `JWT_SECRET` - Strong secret key
- `OPENAI_API_KEY` - Optional AI chat key
- `NODE_ENV` - Set to `production`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id/preferences` - Update preferences
- `GET /api/users/leaderboard/top` - Get leaderboard

### Stations
- `GET /api/stations` - Get all refill stations
- `GET /api/stations/:id` - Get station by ID
- `POST /api/stations` - Create station (admin)

### Returns
- `GET /api/returns/user/:userId` - Get user returns
- `POST /api/returns` - Schedule return
- `PUT /api/returns/:id/complete` - Complete return

### Checkout
- `POST /api/checkout` - Process checkout
- `GET /api/checkout/emissions` - Get emissions data

### Dashboard
- `GET /api/dashboard/:userId` - Get dashboard data
- `PUT /api/dashboard/:userId/stats` - Update stats

### Chat
- `POST /api/chat` - AI chat endpoint

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists and has correct values
- Check if port 5000 is available

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify proxy setting in `frontend/package.json`

### Database connection issues
- Verify MongoDB is running (local) or connection string is correct (Atlas)
- Check network/firewall settings
- Ensure database name is correct

### AI Chat not working
- If using OpenAI: Check API key is valid
- If not using OpenAI: Mock responses will be used automatically

## ✅ Future Improvements

- [ ] Leaflet map integration for refill stations
- [ ] Real-time leaderboard updates
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Payment integration
- [ ] Advanced analytics dashboard
- [ ] Social sharing features
- [ ] Multi-language support

## 📝 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ for a sustainable future**


