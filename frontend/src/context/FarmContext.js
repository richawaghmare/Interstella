import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const FarmContext = createContext();

// Initial state
const initialState = {
  farms: [],
  selectedFarm: null,
  recommendations: [],
  weatherData: null,
  satelliteData: null,
  loading: false,
  error: null,
};

// Action types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_FARMS: 'SET_FARMS',
  SET_SELECTED_FARM: 'SET_SELECTED_FARM',
  SET_RECOMMENDATIONS: 'SET_RECOMMENDATIONS',
  SET_WEATHER_DATA: 'SET_WEATHER_DATA',
  SET_SATELLITE_DATA: 'SET_SATELLITE_DATA',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
function farmReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    case ACTIONS.SET_FARMS:
      return { ...state, farms: action.payload, loading: false };
    case ACTIONS.SET_SELECTED_FARM:
      return { ...state, selectedFarm: action.payload };
    case ACTIONS.SET_RECOMMENDATIONS:
      return { ...state, recommendations: action.payload, loading: false };
    case ACTIONS.SET_WEATHER_DATA:
      return { ...state, weatherData: action.payload, loading: false };
    case ACTIONS.SET_SATELLITE_DATA:
      return { ...state, satelliteData: action.payload, loading: false };
    case ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
}

// API base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export function FarmProvider({ children }) {
  const [state, dispatch] = useReducer(farmReducer, initialState);

  // API functions
  const api = {
    // Farm management
    getFarms: async () => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const response = await axios.get(`${API_BASE_URL}/farm/location`);
        if (response.data.success) {
          dispatch({ type: ACTIONS.SET_FARMS, payload: response.data.farms });
        } else {
          throw new Error(response.data.error || 'Failed to fetch farms');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to fetch farms');
      }
    },

    createFarm: async (farmData) => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const response = await axios.post(`${API_BASE_URL}/farm/location`, farmData);
        if (response.data.success) {
          dispatch({ type: ACTIONS.SET_FARMS, payload: [...state.farms, response.data.farm] });
          toast.success('Farm created successfully');
          return response.data.farm;
        } else {
          throw new Error(response.data.error || 'Failed to create farm');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to create farm');
        throw error;
      }
    },

    uploadFarmBoundary: async (farmId, geojsonData) => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const response = await axios.post(`${API_BASE_URL}/farm/boundary`, {
          farm_id: farmId,
          geojson: geojsonData
        });
        if (response.data.success) {
          // Update the farm in the state
          const updatedFarms = state.farms.map(farm => 
            farm.id === farmId ? response.data.farm : farm
          );
          dispatch({ type: ACTIONS.SET_FARMS, payload: updatedFarms });
          toast.success('Farm boundary uploaded successfully');
          return response.data.farm;
        } else {
          throw new Error(response.data.error || 'Failed to upload boundary');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to upload farm boundary');
        throw error;
      }
    },

    // Data fetching
    getWeatherData: async (latitude, longitude, startDate, endDate) => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const params = new URLSearchParams({
          latitude: latitude.toString(),
          longitude: longitude.toString(),
          start_date: startDate,
          ...(endDate && { end_date: endDate })
        });
        
        const response = await axios.get(`${API_BASE_URL}/data/weather?${params}`);
        if (response.data.success) {
          dispatch({ type: ACTIONS.SET_WEATHER_DATA, payload: response.data.data });
          return response.data.data;
        } else {
          throw new Error(response.data.error || 'Failed to fetch weather data');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to fetch weather data');
        throw error;
      }
    },

    getSatelliteData: async (latitude, longitude, startDate, endDate, dataType = 'all') => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const params = new URLSearchParams({
          latitude: latitude.toString(),
          longitude: longitude.toString(),
          start_date: startDate,
          type: dataType,
          ...(endDate && { end_date: endDate })
        });
        
        const response = await axios.get(`${API_BASE_URL}/data/satellite?${params}`);
        if (response.data.success) {
          dispatch({ type: ACTIONS.SET_SATELLITE_DATA, payload: response.data });
          return response.data;
        } else {
          throw new Error(response.data.error || 'Failed to fetch satellite data');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to fetch satellite data');
        throw error;
      }
    },

    getIrrigationAnalysis: async (latitude, longitude, soilMoisture) => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const params = new URLSearchParams({
          latitude: latitude.toString(),
          longitude: longitude.toString(),
          ...(soilMoisture && { soil_moisture: soilMoisture.toString() })
        });
        
        const response = await axios.get(`${API_BASE_URL}/data/irrigation-analysis?${params}`);
        if (response.data.success) {
          return response.data.analysis;
        } else {
          throw new Error(response.data.error || 'Failed to get irrigation analysis');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to get irrigation analysis');
        throw error;
      }
    },

    // Recommendations
    getRecommendations: async (farmId) => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const response = await axios.get(`${API_BASE_URL}/recommendations?farm_id=${farmId}`);
        if (response.data.success) {
          dispatch({ type: ACTIONS.SET_RECOMMENDATIONS, payload: response.data.recommendations });
          return response.data.recommendations;
        } else {
          throw new Error(response.data.error || 'Failed to fetch recommendations');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to fetch recommendations');
        throw error;
      }
    },

    generateRecommendations: async (farmId) => {
      try {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        const response = await axios.post(`${API_BASE_URL}/recommendations/generate`, {
          farm_id: farmId
        });
        if (response.data.success) {
          dispatch({ type: ACTIONS.SET_RECOMMENDATIONS, payload: response.data.recommendations });
          toast.success('Recommendations generated successfully');
          return response.data.recommendations;
        } else {
          throw new Error(response.data.error || 'Failed to generate recommendations');
        }
      } catch (error) {
        dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        toast.error('Failed to generate recommendations');
        throw error;
      }
    },

    // Notifications
    sendSMS: async (farmId, phoneNumber, message, recommendationId = null) => {
      try {
        const response = await axios.post(`${API_BASE_URL}/notifications/sms`, {
          farm_id: farmId,
          phone_number: phoneNumber,
          message: message,
          recommendation_id: recommendationId
        });
        if (response.data.success) {
          toast.success('SMS sent successfully');
          return response.data.notification;
        } else {
          throw new Error(response.data.error || 'Failed to send SMS');
        }
      } catch (error) {
        toast.error('Failed to send SMS');
        throw error;
      }
    },

    sendVoiceNotification: async (farmId, phoneNumber, message, recommendationId = null) => {
      try {
        const response = await axios.post(`${API_BASE_URL}/notifications/voice`, {
          farm_id: farmId,
          phone_number: phoneNumber,
          message: message,
          recommendation_id: recommendationId
        });
        if (response.data.success) {
          toast.success('Voice notification sent successfully');
          return response.data.notification;
        } else {
          throw new Error(response.data.error || 'Failed to send voice notification');
        }
      } catch (error) {
        toast.error('Failed to send voice notification');
        throw error;
      }
    }
  };

  // Context value
  const value = {
    ...state,
    api,
    selectFarm: (farm) => dispatch({ type: ACTIONS.SET_SELECTED_FARM, payload: farm }),
    clearError: () => dispatch({ type: ACTIONS.CLEAR_ERROR }),
  };

  // Load farms on mount
  useEffect(() => {
    api.getFarms();
  }, []);

  return (
    <FarmContext.Provider value={value}>
      {children}
    </FarmContext.Provider>
  );
}

export function useFarm() {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
}
