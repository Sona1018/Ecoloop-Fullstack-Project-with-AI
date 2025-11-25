import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Leaf, User, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-primary-600" />
              <span className="text-2xl font-bold text-primary-600">EcoLoop</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
              Home
            </Link>
            <Link to="/refill-station" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
              Refill Station
            </Link>
            <Link to="/return-scheduler" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
              Return Scheduler
            </Link>
            <Link to="/packlite-checkout" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
              PackLite
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
                  Dashboard
                </Link>
                <Link to="/profile" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {user.username}
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 flex items-center"
                >
                  <LogOut className="h-4 w-4 mr-1" />
                  Logout
                </button>
              </>
            ) : (
              <Link to="/profile" className="px-3 py-2 rounded-md text-sm font-medium text-primary-600 border border-primary-600 hover:bg-primary-50">
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/refill-station" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Refill Station
            </Link>
            <Link to="/return-scheduler" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Return Scheduler
            </Link>
            <Link to="/packlite-checkout" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              PackLite
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
                  Dashboard
                </Link>
                <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-primary-600" onClick={() => setIsOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;


