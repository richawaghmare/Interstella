import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Phone, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { useFarm } from '../context/FarmContext';
import toast from 'react-hot-toast';

const NotificationModal = ({ recommendation, farm, onClose }) => {
  const { api } = useFarm();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [notificationType, setNotificationType] = useState('sms');
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    if (!phoneNumber.trim()) {
      toast.error('Please enter a phone number');
      return;
    }

    setIsSending(true);
    try {
      const message = notificationType === 'sms' 
        ? recommendation.message_hindi 
        : `कृषि सलाह: ${recommendation.message_hindi}`;

      if (notificationType === 'sms') {
        await api.sendSMS(farm.id, phoneNumber, message, recommendation.id);
      } else {
        await api.sendVoiceNotification(farm.id, phoneNumber, message, recommendation.id);
      }

      setSent(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error sending notification:', error);
    } finally {
      setIsSending(false);
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Send Notification</h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {!sent ? (
              <>
                {/* Recommendation Preview */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(recommendation.urgency_level)}`}>
                      {recommendation.urgency_level.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500 capitalize">
                      {recommendation.recommendation_type.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-gray-900 mb-2">{recommendation.message_english}</p>
                  <p className="text-sm text-gray-700 hindi-text">{recommendation.message_hindi}</p>
                </div>

                {/* Farm Info */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{farm.name}</h3>
                  <p className="text-sm text-gray-600">{farm.district}, {farm.village}</p>
                </div>

                {/* Notification Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Notification Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setNotificationType('sms')}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                        notificationType === 'sms'
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <MessageSquare className="w-6 h-6 mx-auto mb-2" />
                      <div className="text-sm font-medium">SMS</div>
                      <div className="text-xs text-gray-500">Text message</div>
                    </button>
                    <button
                      onClick={() => setNotificationType('voice')}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                        notificationType === 'voice'
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <Phone className="w-6 h-6 mx-auto mb-2" />
                      <div className="text-sm font-medium">Voice Call</div>
                      <div className="text-xs text-gray-500">Audio message</div>
                    </button>
                  </div>
                </div>

                {/* Phone Number Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <Smartphone className="w-5 h-5 text-gray-400 absolute right-3 top-3.5" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Enter the farmer's phone number with country code
                  </p>
                </div>

                {/* Preview */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-medium text-yellow-800 mb-2">Preview</h4>
                  <div className="text-sm text-yellow-700">
                    <p className="mb-1">
                      <strong>Type:</strong> {notificationType === 'sms' ? 'SMS' : 'Voice Call'}
                    </p>
                    <p className="mb-1">
                      <strong>Recipient:</strong> {phoneNumber || 'Phone number not entered'}
                    </p>
                    <p className="mb-1">
                      <strong>Message:</strong> {recommendation.message_hindi}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              /* Success State */
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Notification Sent!
                </h3>
                <p className="text-gray-600 mb-4">
                  The {notificationType === 'sms' ? 'SMS' : 'voice notification'} has been sent successfully.
                </p>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-green-700">
                    <strong>Sent to:</strong> {phoneNumber}
                  </p>
                  <p className="text-sm text-green-700">
                    <strong>Type:</strong> {notificationType === 'sms' ? 'SMS' : 'Voice Call'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          {!sent && (
            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSend}
                disabled={isSending || !phoneNumber.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isSending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send {notificationType === 'sms' ? 'SMS' : 'Voice Call'}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default NotificationModal;
