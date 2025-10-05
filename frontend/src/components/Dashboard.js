import React, { useState, useEffect } from 'react';
import { useFarm } from '../context/FarmContext';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Leaf, 
  CloudRain, 
  TrendingUp, 
  MapPin,
  Smartphone,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  BarChart3
} from 'lucide-react';
import FarmMap from './FarmMap';
import WeatherChart from './WeatherChart';
import RecommendationCard from './RecommendationCard';
import NotificationModal from './NotificationModal';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { selectedFarm, api, recommendations, loading } = useFarm();
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [satelliteData, setSatelliteData] = useState(null);

  useEffect(() => {
    if (selectedFarm) {
      loadFarmData();
    }
  }, [selectedFarm]);

  const loadFarmData = async () => {
    if (!selectedFarm) return;

    try {
      // Load recommendations
      await api.getRecommendations(selectedFarm.id);
      
      // Load weather data
      const weather = await api.getWeatherData(
        selectedFarm.latitude,
        selectedFarm.longitude,
        '2024-01-01',
        '2024-01-15'
      );
      setWeatherData(weather);

      // Load satellite data
      const satellite = await api.getSatelliteData(
        selectedFarm.latitude,
        selectedFarm.longitude,
        '2024-01-01',
        '2024-01-15'
      );
      setSatelliteData(satellite);

    } catch (error) {
      console.error('Error loading farm data:', error);
      toast.error('Failed to load farm data');
    }
  };

  const handleGenerateRecommendations = async () => {
    if (!selectedFarm) return;

    try {
      await api.generateRecommendations(selectedFarm.id);
      toast.success('New recommendations generated!');
    } catch (error) {
      console.error('Error generating recommendations:', error);
    }
  };

  const handleSendNotification = (recommendation) => {
    setSelectedRecommendation(recommendation);
    setShowNotificationModal(true);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'map', label: 'Farm Map', icon: MapPin },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'recommendations', label: 'Recommendations', icon: CheckCircle }
  ];

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'irrigation': return <Droplets className="w-5 h-5 text-blue-600" />;
      case 'sowing': return <Leaf className="w-5 h-5 text-green-600" />;
      case 'harvest': return <TrendingUp className="w-5 h-5 text-orange-600" />;
      case 'monitoring': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      default: return <CheckCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  if (!selectedFarm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Farm Selected</h2>
          <p className="text-gray-600 mb-6">Please select a farm to view the dashboard</p>
          <button
            onClick={() => window.location.href = '/farm-selection'}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Select Farm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{selectedFarm.name}</h1>
              <p className="text-gray-600 mt-1">
                {selectedFarm.district}, {selectedFarm.village}
              </p>
              {selectedFarm.crop_type && (
                <p className="text-sm text-green-600 mt-1 hindi-text">
                  फसल: {selectedFarm.crop_type}
                </p>
              )}
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <button
                onClick={handleGenerateRecommendations}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50 flex items-center space-x-2"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh Data</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap border-b border-gray-200 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 border-b-2 font-medium transition-colors duration-300 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-blue-600 hover:border-gray-300'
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Soil Moisture</p>
                      <p className="text-2xl font-bold text-gray-900">45%</p>
                      <p className="text-sm text-green-600">Good</p>
                    </div>
                    <Droplets className="w-8 h-8 text-blue-600" />
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Crop Health (NDVI)</p>
                      <p className="text-2xl font-bold text-gray-900">0.72</p>
                      <p className="text-sm text-green-600">Healthy</p>
                    </div>
                    <Leaf className="w-8 h-8 text-green-600" />
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Rainfall (7 days)</p>
                      <p className="text-2xl font-bold text-gray-900">12mm</p>
                      <p className="text-sm text-yellow-600">Low</p>
                    </div>
                    <CloudRain className="w-8 h-8 text-blue-600" />
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Recommendations</p>
                      <p className="text-2xl font-bold text-gray-900">{recommendations.length}</p>
                      <p className="text-sm text-blue-600">Pending</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-orange-600" />
                  </div>
                </div>
              </div>

              {/* Recent Recommendations */}
              <div className="bg-white rounded-xl shadow-sm border">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Recommendations</h3>
                </div>
                <div className="p-6">
                  {recommendations.length > 0 ? (
                    <div className="space-y-4">
                      {recommendations.slice(0, 3).map((rec) => (
                        <div
                          key={rec.id}
                          className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-300"
                        >
                          <div className="flex-shrink-0">
                            {getRecommendationIcon(rec.recommendation_type)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(rec.urgency_level)}`}>
                                {rec.urgency_level.toUpperCase()}
                              </span>
                              <span className="text-xs text-gray-500">
                                {new Date(rec.created_at).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-gray-900 mb-2">{rec.message_english}</p>
                            <p className="text-sm text-gray-600 hindi-text">{rec.message_hindi}</p>
                          </div>
                          <div className="flex-shrink-0">
                            <button
                              onClick={() => handleSendNotification(rec)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-300"
                            >
                              <Smartphone className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No recommendations available</p>
                      <p className="text-sm text-gray-500 mt-1">Generate recommendations to get started</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'map' && (
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Farm Location & Data Visualization</h3>
                <p className="text-gray-600 mt-1">Interactive map showing your farm location and satellite data layers</p>
              </div>
              <div className="h-96">
                <FarmMap farm={selectedFarm} satelliteData={satelliteData} />
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-8">
              <div className="bg-white rounded-xl shadow-sm border">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Weather Trends</h3>
                  <p className="text-gray-600 mt-1">Temperature, precipitation, and soil moisture over time</p>
                </div>
                <div className="p-6">
                  <WeatherChart data={weatherData} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl shadow-sm border">
                  <div className="p-6 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Crop Health (NDVI)</h3>
                  </div>
                  <div className="p-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600 mb-2">0.72</div>
                      <p className="text-gray-600">Current NDVI Value</p>
                      <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                      </div>
                      <p className="text-sm text-green-600 mt-2">Healthy vegetation</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border">
                  <div className="p-6 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Irrigation Need</h3>
                  </div>
                  <div className="p-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600 mb-2">15mm</div>
                      <p className="text-gray-600">Recommended Irrigation</p>
                      <div className="mt-4 flex items-center justify-center space-x-2">
                        <AlertTriangle className="w-5 h-5 text-yellow-600" />
                        <p className="text-sm text-yellow-600">Moderate need</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'recommendations' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">All Recommendations</h3>
                <button
                  onClick={handleGenerateRecommendations}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50 flex items-center space-x-2"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  <span>Generate New</span>
                </button>
              </div>

              <div className="space-y-4">
                {recommendations.map((rec) => (
                  <RecommendationCard
                    key={rec.id}
                    recommendation={rec}
                    onSendNotification={() => handleSendNotification(rec)}
                  />
                ))}
              </div>

              {recommendations.length === 0 && (
                <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
                  <CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Recommendations Yet</h3>
                  <p className="text-gray-600 mb-6">Generate recommendations based on your farm data and current conditions</p>
                  <button
                    onClick={handleGenerateRecommendations}
                    disabled={loading}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50"
                  >
                    Generate Recommendations
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Notification Modal */}
      {showNotificationModal && selectedRecommendation && (
        <NotificationModal
          recommendation={selectedRecommendation}
          farm={selectedFarm}
          onClose={() => {
            setShowNotificationModal(false);
            setSelectedRecommendation(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
