import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Leaf, 
  MapPin, 
  Smartphone, 
  BarChart3, 
  CloudRain,
  ArrowRight,
  Play
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Droplets className="w-8 h-8 text-blue-600" />,
      title: "Smart Irrigation",
      titleHindi: "स्मार्ट सिंचाई",
      description: "AI-powered irrigation recommendations based on soil moisture and weather data"
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      title: "Crop Health Monitoring",
      titleHindi: "फसल स्वास्थ्य निगरानी",
      description: "Monitor crop health using satellite NDVI data and get timely alerts"
    },
    {
      icon: <MapPin className="w-8 h-8 text-purple-600" />,
      title: "Precise Farm Mapping",
      titleHindi: "सटीक खेत मैपिंग",
      description: "Upload farm boundaries or drop pins for accurate location-based insights"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-orange-600" />,
      title: "Local Language Support",
      titleHindi: "स्थानीय भाषा समर्थन",
      description: "Get notifications in Hindi and regional languages via SMS and voice calls"
    }
  ];

  const stats = [
    { number: "500+", label: "Active Farmers", labelHindi: "सक्रिय किसान" },
    { number: "95%", label: "Water Saved", labelHindi: "पानी बचाया" },
    { number: "30%", label: "Yield Increase", labelHindi: "उत्पादन वृद्धि" },
    { number: "24/7", label: "Monitoring", labelHindi: "निगरानी" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="block">Antariksh-data se</span>
              <span className="block text-yellow-300">smart faisle</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 hindi-text">
              पानी बचाइए, पैदावार बढ़ाइए
            </p>
            <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Make data-driven irrigation decisions using satellite imagery, weather data, 
              and AI-powered recommendations to optimize water usage and maximize crop yield.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/farm-selection')}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 rounded-full text-lg transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Go to Dashboard
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white hover:bg-white hover:text-blue-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                Watch Demo
              </motion.button>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 left-10 opacity-30"
        >
          <CloudRain className="w-16 h-16 text-white" />
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-20 right-10 opacity-30"
        >
          <BarChart3 className="w-16 h-16 text-white" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose KhetSetGo?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Harness the power of satellite data and AI to make informed farming decisions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8 rounded-2xl text-center card-hover"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-blue-600 mb-3 hindi-text">
                  {feature.titleHindi}
                </p>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Proven Results
            </h2>
            <p className="text-xl text-blue-100">
              Join thousands of farmers who have transformed their farming practices
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-blue-100 hindi-text">
                  {stat.labelHindi}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Farming?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Start making data-driven decisions today and see the difference in your crop yield and water usage.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/farm-selection')}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-12 rounded-full text-xl transition-colors duration-300"
            >
              Get Started Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
