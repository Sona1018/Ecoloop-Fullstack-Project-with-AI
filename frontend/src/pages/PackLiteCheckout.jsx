import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, TrendingDown, Leaf } from 'lucide-react';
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

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const PackLiteCheckout = () => {
  const [selectedOption, setSelectedOption] = useState('');
  const [emissionsData, setEmissionsData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEmissionsData();
  }, []);

  const fetchEmissionsData = async () => {
    try {
      const response = await axios.get('/api/checkout/emissions');
      setEmissionsData(response.data);
    } catch (error) {
      // Fallback data
      setEmissionsData({
        traditional: { co2: 2.5, plastic: 1.5 },
        minimal: { co2: 0.5, plastic: 0.3 },
        reusable: { co2: 1.2, plastic: 0.8 },
        grouped: { co2: 0.8, plastic: 0.5 }
      });
    }
  };

  const handleCheckout = async () => {
    if (!selectedOption) {
      alert('Please select a packaging option');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/checkout', {
        packagingType: selectedOption,
        userId: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).id : null
      });
      alert('Checkout successful! ' + response.data.message);
      setSelectedOption('');
    } catch (error) {
      alert('Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const packagingOptions = [
    {
      id: 'minimal',
      name: 'Minimal Packaging',
      description: 'Reduced packaging materials',
      savings: emissionsData ? emissionsData.minimal : { co2: 0.5, plastic: 0.3 }
    },
    {
      id: 'reusable',
      name: 'Reusable Packaging',
      description: 'Packaging you can return and reuse',
      savings: emissionsData ? emissionsData.reusable : { co2: 1.2, plastic: 0.8 }
    },
    {
      id: 'grouped',
      name: 'Grouped Packaging',
      description: 'Multiple items in one package',
      savings: emissionsData ? emissionsData.grouped : { co2: 0.8, plastic: 0.5 }
    }
  ];

  const chartData = emissionsData ? {
    labels: ['Traditional', 'Minimal', 'Reusable', 'Grouped'],
    datasets: [
      {
        label: 'CO₂ (kg)',
        data: [
          emissionsData.traditional.co2,
          emissionsData.minimal.co2,
          emissionsData.reusable.co2,
          emissionsData.grouped.co2
        ],
        backgroundColor: 'rgba(34, 197, 94, 0.6)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1
      },
      {
        label: 'Plastic (kg)',
        data: [
          emissionsData.traditional.plastic,
          emissionsData.minimal.plastic,
          emissionsData.reusable.plastic,
          emissionsData.grouped.plastic
        ],
        backgroundColor: 'rgba(16, 185, 129, 0.6)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 1
      }
    ]
  } : null;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            PackLite Checkout
          </h1>
          <p className="text-xl text-gray-600">
            Choose eco-friendly packaging options and see your environmental impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Packaging Options */}
          <div className="space-y-4">
            {packagingOptions.map((option) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setSelectedOption(option.id)}
                className={`bg-white p-6 rounded-xl shadow-md cursor-pointer transition-all ${
                  selectedOption === option.id
                    ? 'ring-2 ring-primary-500'
                    : 'hover:shadow-lg'
                }`}
              >
                <div className="flex items-start">
                  <Package className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {option.name}
                    </h3>
                    <p className="text-gray-600 mb-3">{option.description}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center text-green-600">
                        <TrendingDown className="h-4 w-4 mr-1" />
                        <span>CO₂: -{option.savings.co2}kg</span>
                      </div>
                      <div className="flex items-center text-green-600">
                        <Leaf className="h-4 w-4 mr-1" />
                        <span>Plastic: -{option.savings.plastic}kg</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <button
              onClick={handleCheckout}
              disabled={!selectedOption || loading}
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Complete Checkout'}
            </button>
          </div>

          {/* Emissions Chart */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Emissions Comparison
            </h2>
            {chartData ? (
              <Bar
                data={chartData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: 'top'
                    },
                    title: {
                      display: true,
                      text: 'CO₂ and Plastic Comparison (kg)'
                    }
                  },
                  scales: {
                    y: {
                      beginAtZero: true
                    }
                  }
                }}
              />
            ) : (
              <div className="text-center py-12 text-gray-500">
                Loading chart data...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackLiteCheckout;


