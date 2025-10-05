import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFarm } from '../context/FarmContext';
import { 
  MapPin, 
  Upload, 
  Search, 
  Plus,
  ArrowRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const FarmSelection = () => {
  const navigate = useNavigate();
  const { api, farms, loading, selectFarm } = useFarm();
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [newFarm, setNewFarm] = useState({
    name: '',
    district: '',
    village: '',
    latitude: '',
    longitude: '',
    crop_type: ''
  });
  const [isCreating, setIsCreating] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      // This would typically search for existing farms or locations
      toast.success(`Searching for farms in "${searchQuery}"`);
    } catch (error) {
      toast.error('Search failed');
    }
  };

  const handleCreateFarm = async (e) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      const farmData = {
        ...newFarm,
        latitude: parseFloat(newFarm.latitude),
        longitude: parseFloat(newFarm.longitude)
      };

      const createdFarm = await api.createFarm(farmData);
      selectFarm(createdFarm);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating farm:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleSelectFarm = (farm) => {
    selectFarm(farm);
    navigate('/dashboard');
  };

  const tabs = [
    { id: 'search', label: 'Search by Location', icon: Search },
    { id: 'create', label: 'Create New Farm', icon: Plus },
    { id: 'upload', label: 'Upload Boundary', icon: Upload }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Select Your Farm
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose your farm location to get personalized irrigation recommendations and crop monitoring
          </p>
          <p className="text-lg text-blue-600 mt-2 hindi-text">
            अपना खेत चुनें और स्मार्ट कृषि सलाह पाएं
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 mx-2 mb-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          {activeTab === 'search' && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Search for Existing Farm
                </h2>
                <p className="text-gray-600">
                  Search by district or village name to find your farm
                </p>
              </div>

              <div className="max-w-md mx-auto">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter district or village name..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  <button
                    onClick={handleSearch}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Existing Farms List */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Farms
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {farms.slice(0, 4).map((farm) => (
                    <div
                      key={farm.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-300 cursor-pointer"
                      onClick={() => handleSelectFarm(farm)}
                    >
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        <div>
                          <h4 className="font-semibold text-gray-900">{farm.name}</h4>
                          <p className="text-sm text-gray-600">{farm.district}, {farm.village}</p>
                          {farm.crop_type && (
                            <p className="text-xs text-green-600 mt-1">Crop: {farm.crop_type}</p>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'create' && (
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Create New Farm
                </h2>
                <p className="text-gray-600">
                  Add your farm details to start receiving smart recommendations
                </p>
              </div>

              <form onSubmit={handleCreateFarm} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Farm Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newFarm.name}
                      onChange={(e) => setNewFarm({...newFarm, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter farm name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      District *
                    </label>
                    <input
                      type="text"
                      required
                      value={newFarm.district}
                      onChange={(e) => setNewFarm({...newFarm, district: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter district"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Village
                    </label>
                    <input
                      type="text"
                      value={newFarm.village}
                      onChange={(e) => setNewFarm({...newFarm, village: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter village"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Crop Type
                    </label>
                    <select
                      value={newFarm.crop_type}
                      onChange={(e) => setNewFarm({...newFarm, crop_type: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select crop type</option>
                      <option value="wheat">Wheat (गेहूं)</option>
                      <option value="rice">Rice (चावल)</option>
                      <option value="cotton">Cotton (कपास)</option>
                      <option value="sugarcane">Sugarcane (गन्ना)</option>
                      <option value="maize">Maize (मक्का)</option>
                      <option value="vegetables">Vegetables (सब्जियां)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Latitude *
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={newFarm.latitude}
                      onChange={(e) => setNewFarm({...newFarm, latitude: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., 28.6139"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Longitude *
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={newFarm.longitude}
                      onChange={(e) => setNewFarm({...newFarm, longitude: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., 77.2090"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={isCreating}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {isCreating ? (
                      <>
                        <div className="spinner"></div>
                        <span>Creating...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        <span>Create Farm & Continue</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="text-center">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Upload Farm Boundary
                </h2>
                <p className="text-gray-600">
                  Upload a GeoJSON file or draw your farm boundary on the map for precise analysis
                </p>
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 hover:border-blue-400 transition-colors duration-300">
                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Upload GeoJSON File
                </h3>
                <p className="text-gray-600 mb-4">
                  Drag and drop your farm boundary file here, or click to browse
                </p>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  Choose File
                </button>
              </div>

              <div className="mt-8 p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center space-x-2 text-yellow-800">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">Coming Soon</span>
                </div>
                <p className="text-yellow-700 mt-1">
                  Interactive map drawing and GeoJSON upload will be available in the next update.
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">
            Need help? Check out our guide on how to get started
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-300">
              How to Find Coordinates
            </button>
            <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-300">
              Video Tutorial
            </button>
            <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-300">
              Contact Support
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FarmSelection;
