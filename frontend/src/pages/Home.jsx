import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, MapPin, RotateCcw, TrendingUp } from 'lucide-react';

const Home = () => {
  const stats = [
    { label: 'Plastic Saved', value: '2.5M', unit: 'kg', icon: Leaf },
    { label: 'CO₂ Reduced', value: '1.8M', unit: 'kg', icon: TrendingUp },
    { label: 'Active Users', value: '50K+', unit: '', icon: Leaf },
    { label: 'Refill Stations', value: '500+', unit: '', icon: MapPin }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Refill. Return. <span className="text-primary-600">Reduce.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join EcoLoop and make sustainable shopping easy. Reduce plastic waste and CO₂ emissions
            through refillable packaging, scheduled returns, and gamified rewards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/refill-station"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center"
            >
              <MapPin className="h-5 w-5 mr-2" />
              Find Refill Station
            </Link>
            <Link
              to="/return-scheduler"
              className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors flex items-center justify-center"
            >
              <RotateCcw className="h-5 w-5 mr-2" />
              Start Return
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-primary-50 to-emerald-50 p-6 rounded-xl text-center shadow-md"
              >
                <stat.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                  {stat.unit && <span className="text-2xl text-gray-600"> {stat.unit}</span>}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <MapPin className="h-12 w-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Find Refill Stations</h3>
            <p className="text-gray-600">
              Locate nearby refill stations and generate QR codes for your refillable products.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <RotateCcw className="h-12 w-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Schedule Returns</h3>
            <p className="text-gray-600">
              Schedule packaging returns and earn LoopPoints. Sunday pickups earn bonus points!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <TrendingUp className="h-12 w-12 text-primary-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Track Your Impact</h3>
            <p className="text-gray-600">
              Monitor your plastic saved, CO₂ reduced, and earn badges for milestones.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;


