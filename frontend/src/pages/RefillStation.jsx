import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, QrCode, Search } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import axios from 'axios';

const fallbackStations = [
  {
    _id: '1',
    name: 'Walmart Supercenter',
    address: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    refillTypes: ['Detergent', 'Shampoo', 'Soap'],
    hours: '9:00 AM - 9:00 PM'
  },
  {
    _id: '2',
    name: 'Walmart Neighborhood Market',
    address: '456 Oak Ave',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    refillTypes: ['Detergent', 'Conditioner', 'Lotion'],
    hours: '8:00 AM - 10:00 PM'
  },
  {
    _id: '3',
    name: 'Walmart Supercenter - Uptown',
    address: '789 Pine Blvd',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
    refillTypes: ['Dish Soap', 'Laundry Pods', 'Body Wash'],
    hours: '7:00 AM - 11:00 PM'
  }
];

const RefillStation = () => {
  const [stations, setStations] = useState([]);
  const [selectedStation, setSelectedStation] = useState(null);
  const [selectedRefillType, setSelectedRefillType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const { data } = await axios.get('/api/stations');
        setStations(data?.length ? data : fallbackStations);
      } catch (error) {
        console.error('Error fetching stations, using fallback:', error);
        setStations(fallbackStations);
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, []);

  const filteredStations = stations.filter((station) =>
    `${station.name} ${station.city}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const generateQRData = () => {
    if (!selectedStation || !selectedRefillType) return '';
    return JSON.stringify({
      stationId: selectedStation._id,
      stationName: selectedStation.name,
      refillType: selectedRefillType,
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Refill Station</h1>
          <p className="text-xl text-gray-600">Locate nearby refill stations and generate QR codes for your products</p>
        </motion.div>

        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search by station name or city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-12">Loading stations...</div>
            ) : filteredStations.length === 0 ? (
              <div className="text-center py-12 text-gray-500">No stations found</div>
            ) : (
              filteredStations.map((station) => (
                <motion.div
                  key={station._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => setSelectedStation(station)}
                  className={`bg-white p-6 rounded-xl shadow-md cursor-pointer transition-all ${
                    selectedStation?._id === station._id ? 'ring-2 ring-primary-500' : 'hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{station.name}</h3>
                      <p className="text-gray-600 mb-2">
                        {station.address}, {station.city}, {station.state} {station.zipCode}
                      </p>
                      <p className="text-sm text-gray-500 mb-3">Hours: {station.hours}</p>
                      <div className="flex flex-wrap gap-2">
                        {station.refillTypes?.map((type) => (
                          <span key={type} className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <QrCode className="h-6 w-6 mr-2 text-primary-600" />
              Generate QR Code
            </h2>

            {selectedStation ? (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Refill Type</label>
                  <select
                    value={selectedRefillType}
                    onChange={(e) => setSelectedRefillType(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Choose a refill type...</option>
                    {selectedStation.refillTypes?.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedRefillType && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center p-6 bg-gray-50 rounded-lg"
                  >
                    <QRCodeSVG value={generateQRData()} size={200} level="H" includeMargin />
                    <p className="mt-4 text-sm text-gray-600 text-center">
                      Show this QR code at {selectedStation.name} for {selectedRefillType} refill
                    </p>
                  </motion.div>
                )}
              </>
            ) : (
              <div className="text-center py-12 text-gray-500">Select a station to generate QR code</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefillStation;


