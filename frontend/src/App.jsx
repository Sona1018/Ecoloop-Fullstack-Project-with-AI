import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RefillStation from './pages/RefillStation';
import ReturnScheduler from './pages/ReturnScheduler';
import PackLiteCheckout from './pages/PackLiteCheckout';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import ChatBox from './components/ChatBox';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/refill-station" element={<RefillStation />} />
            <Route path="/return-scheduler" element={<ReturnScheduler />} />
            <Route path="/packlite-checkout" element={<PackLiteCheckout />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ChatBox />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;


