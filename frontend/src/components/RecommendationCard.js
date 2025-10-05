import React from 'react';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Leaf, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Smartphone,
  Clock,
  Target,
  Zap
} from 'lucide-react';

const RecommendationCard = ({ recommendation, onSendNotification }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'irrigation':
        return <Droplets className="w-6 h-6 text-blue-600" />;
      case 'sowing':
        return <Leaf className="w-6 h-6 text-green-600" />;
      case 'harvest':
        return <TrendingUp className="w-6 h-6 text-orange-600" />;
      case 'monitoring':
        return <AlertTriangle className="w-6 h-6 text-yellow-600" />;
      default:
        return <CheckCircle className="w-6 h-6 text-gray-600" />;
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low':
        return 'bg-green-50 border-green-200 text-green-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getUrgencyIcon = (urgency) => {
    switch (urgency) {
      case 'high':
        return <Zap className="w-4 h-4 text-red-600" />;
      case 'medium':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'low':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getConfidenceColor = (score) => {
    if (score >= 0.8) return 'text-green-600';
    if (score >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceLabel = (score) => {
    if (score >= 0.8) return 'High Confidence';
    if (score >= 0.6) return 'Medium Confidence';
    return 'Low Confidence';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              {getIcon(recommendation.recommendation_type)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 capitalize">
                {recommendation.recommendation_type.replace('_', ' ')}
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(recommendation.urgency_level)}`}>
                  {getUrgencyIcon(recommendation.urgency_level)}
                  <span className="ml-1">{recommendation.urgency_level.toUpperCase()}</span>
                </span>
                <span className={`text-xs font-medium ${getConfidenceColor(recommendation.confidence_score)}`}>
                  {getConfidenceLabel(recommendation.confidence_score)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onSendNotification}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-300"
              title="Send notification"
            >
              <Smartphone className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="mb-4">
          <p className="text-gray-900 mb-2">{recommendation.message_english}</p>
          <p className="text-gray-700 hindi-text text-sm">{recommendation.message_hindi}</p>
        </div>

        {/* Data Points */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {recommendation.irrigation_amount_mm && (
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="text-xs text-blue-600 font-medium">Irrigation Amount</p>
                  <p className="text-sm font-semibold text-gray-900">{recommendation.irrigation_amount_mm}mm</p>
                </div>
              </div>
            </div>
          )}
          
          {recommendation.soil_moisture && (
            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Droplets className="w-4 h-4 text-green-600" />
                <div>
                  <p className="text-xs text-green-600 font-medium">Soil Moisture</p>
                  <p className="text-sm font-semibold text-gray-900">{(recommendation.soil_moisture * 100).toFixed(1)}%</p>
                </div>
              </div>
            </div>
          )}
          
          {recommendation.ndvi_value && (
            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Leaf className="w-4 h-4 text-green-600" />
                <div>
                  <p className="text-xs text-green-600 font-medium">NDVI</p>
                  <p className="text-sm font-semibold text-gray-900">{recommendation.ndvi_value.toFixed(2)}</p>
                </div>
              </div>
            </div>
          )}
          
          {recommendation.temperature && (
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-orange-600" />
                <div>
                  <p className="text-xs text-orange-600 font-medium">Temperature</p>
                  <p className="text-sm font-semibold text-gray-900">{recommendation.temperature}°C</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>Created: {formatDate(recommendation.created_at)}</span>
            </div>
            {recommendation.expires_at && (
              <div className="flex items-center space-x-1">
                <AlertTriangle className="w-4 h-4" />
                <span>Expires: {formatDate(recommendation.expires_at)}</span>
              </div>
            )}
          </div>
          
          <div className="text-right">
            <p className="text-xs text-gray-500">Confidence Score</p>
            <div className="flex items-center space-x-2">
              <div className="w-16 bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    recommendation.confidence_score >= 0.8 ? 'bg-green-500' :
                    recommendation.confidence_score >= 0.6 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${recommendation.confidence_score * 100}%` }}
                ></div>
              </div>
              <span className={`text-sm font-medium ${getConfidenceColor(recommendation.confidence_score)}`}>
                {(recommendation.confidence_score * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RecommendationCard;
