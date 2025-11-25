import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, TrendingUp } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`/api/dashboard/${user.id}`);
      setDashboardData(response.data);
    } catch (error) {
      // Fallback data
      setDashboardData({
        loopPoints: user?.loopPoints || 0,
        plasticSaved: user?.plasticSaved || 0,
        co2Saved: user?.co2Saved || 0,
        badges: ['First Return', 'Eco Warrior'],
        milestones: ['100 Points', '1kg Plastic Saved'],
        totalReturns: 0,
        recentReturns: []
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your dashboard</h2>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading dashboard...</div>
      </div>
    );
  }

  const chartData = {
    labels: ['Plastic Saved (kg)', 'CO₂ Saved (kg)', 'LoopPoints'],
    datasets: [
      {
        label: 'Your Impact',
        data: [
          dashboardData.plasticSaved || 0,
          dashboardData.co2Saved || 0,
          (dashboardData.loopPoints || 0) / 10 // Scale points for visualization
        ],
        backgroundColor: [
          'rgba(34, 197, 94, 0.6)',
          'rgba(16, 185, 129, 0.6)',
          'rgba(251, 191, 36, 0.6)'
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(16, 185, 129, 1)',
          'rgba(251, 191, 36, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            My Loop Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Track your sustainability impact and achievements
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl shadow-md"
          >
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {dashboardData.plasticSaved || 0} kg
            </div>
            <div className="text-gray-600 font-medium">Plastic Saved</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl shadow-md"
          >
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {dashboardData.co2Saved || 0} kg
            </div>
            <div className="text-gray-600 font-medium">CO₂ Saved</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-xl shadow-md"
          >
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {dashboardData.loopPoints || 0}
            </div>
            <div className="text-gray-600 font-medium">LoopPoints</div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-primary-600" />
              Your Impact
            </h2>
            <Bar
              data={chartData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    display: false
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true
                  }
                }
              }}
            />
          </motion.div>

          {/* Badges and Milestones */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="h-6 w-6 mr-2 text-primary-600" />
                Badges
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {(dashboardData.badges || []).map((badge, idx) => (
                  <div
                    key={idx}
                    className="bg-primary-50 border border-primary-200 rounded-lg p-4 text-center"
                  >
                    <Trophy className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="font-semibold text-gray-900">{badge}</div>
                  </div>
                ))}
                {(!dashboardData.badges || dashboardData.badges.length === 0) && (
                  <div className="col-span-2 text-center text-gray-500 py-4">
                    No badges yet. Keep making returns to earn badges!
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Trophy className="h-6 w-6 mr-2 text-primary-600" />
                Milestones
              </h2>
              <div className="space-y-3">
                {(dashboardData.milestones || []).map((milestone, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-r from-primary-50 to-emerald-50 border border-primary-200 rounded-lg p-4"
                  >
                    <div className="font-semibold text-gray-900">{milestone}</div>
                  </div>
                ))}
                {(!dashboardData.milestones || dashboardData.milestones.length === 0) && (
                  <div className="text-center text-gray-500 py-4">
                    No milestones yet. Start your journey!
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


