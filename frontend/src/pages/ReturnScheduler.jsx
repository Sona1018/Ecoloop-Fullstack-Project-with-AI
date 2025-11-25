import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Package, Gift } from 'lucide-react';
import CalendarComponent from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ReturnScheduler = () => {
  const { user } = useAuth();
  const [packagingId, setPackagingId] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isSunday, setIsSunday] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    const day = selectedDate.getDay();
    setIsSunday(day === 0);
  }, [selectedDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!packagingId.trim() || !user) {
      alert('Please enter a packaging ID and make sure you are logged in');
      return;
    }

    try {
      await axios.post('/api/returns', {
        userId: user.id,
        packagingId,
        scheduledDate: selectedDate.toISOString()
      });
      setSubmitted(true);
      setPackagingId('');
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error scheduling return:', error);
      alert('Failed to schedule return. Please try again.');
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Schedule a Return
          </h1>
          <p className="text-xl text-gray-600">
            Return your packaging and earn LoopPoints. Sunday pickups earn bonus points!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-xl shadow-md"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Package className="h-5 w-5 mr-2 text-primary-600" />
                  Packaging ID or Barcode
                </label>
                <input
                  type="text"
                  value={packagingId}
                  onChange={(e) => setPackagingId(e.target.value)}
                  placeholder="Enter packaging ID..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary-600" />
                  Select Pickup Date
                </label>
                <div className="border border-gray-300 rounded-lg p-2">
                  <CalendarComponent
                    onChange={setSelectedDate}
                    value={selectedDate}
                    minDate={new Date()}
                    className="w-full"
                  />
                </div>
                {isSunday && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center"
                  >
                    <Gift className="h-5 w-5 text-yellow-600 mr-2" />
                    <span className="text-yellow-800 font-medium">
                      Sunday Bonus! You'll earn 5 extra LoopPoints!
                    </span>
                  </motion.div>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Schedule Return
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800 text-center"
                >
                  Return scheduled successfully! You'll earn {isSunday ? '15' : '10'} LoopPoints.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-primary-50 to-emerald-50 p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">How It Works</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                    1
                  </span>
                  Enter your packaging ID or scan the barcode
                </li>
                <li className="flex items-start">
                  <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                    2
                  </span>
                  Select your preferred pickup date
                </li>
                <li className="flex items-start">
                  <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                    3
                  </span>
                  Earn 10 LoopPoints per return (15 on Sundays!)
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Points Breakdown</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Points</span>
                  <span className="font-semibold">10 points</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday Bonus</span>
                  <span className="font-semibold text-yellow-600">+5 points</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-bold text-gray-900">Total (Sunday)</span>
                    <span className="font-bold text-primary-600">15 points</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ReturnScheduler;


