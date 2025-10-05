import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const WeatherChart = ({ data }) => {
  // Sample data for demonstration
  const chartData = [
    { date: '2024-01-01', temperature: 25, humidity: 65, precipitation: 0, soilMoisture: 0.45 },
    { date: '2024-01-02', temperature: 27, humidity: 62, precipitation: 5, soilMoisture: 0.48 },
    { date: '2024-01-03', temperature: 26, humidity: 68, precipitation: 0, soilMoisture: 0.46 },
    { date: '2024-01-04', temperature: 24, humidity: 70, precipitation: 12, soilMoisture: 0.52 },
    { date: '2024-01-05', temperature: 23, humidity: 72, precipitation: 8, soilMoisture: 0.55 },
    { date: '2024-01-06', temperature: 25, humidity: 68, precipitation: 0, soilMoisture: 0.51 },
    { date: '2024-01-07', temperature: 28, humidity: 60, precipitation: 0, soilMoisture: 0.47 },
    { date: '2024-01-08', temperature: 30, humidity: 55, precipitation: 0, soilMoisture: 0.43 },
    { date: '2024-01-09', temperature: 29, humidity: 58, precipitation: 0, soilMoisture: 0.41 },
    { date: '2024-01-10', temperature: 26, humidity: 65, precipitation: 3, soilMoisture: 0.44 },
    { date: '2024-01-11', temperature: 24, humidity: 70, precipitation: 0, soilMoisture: 0.42 },
    { date: '2024-01-12', temperature: 22, humidity: 75, precipitation: 15, soilMoisture: 0.49 },
    { date: '2024-01-13', temperature: 21, humidity: 78, precipitation: 0, soilMoisture: 0.47 },
    { date: '2024-01-14', temperature: 23, humidity: 72, precipitation: 0, soilMoisture: 0.45 },
    { date: '2024-01-15', temperature: 25, humidity: 68, precipitation: 0, soilMoisture: 0.43 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value}{entry.name === 'temperature' ? '°C' : entry.name === 'humidity' ? '%' : entry.name === 'precipitation' ? 'mm' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Temperature and Humidity Chart */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Temperature & Humidity Trends</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
            />
            <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="temperature" 
              stroke="#ef4444" 
              strokeWidth={2}
              name="Temperature (°C)"
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="humidity" 
              stroke="#3b82f6" 
              strokeWidth={2}
              name="Humidity (%)"
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Precipitation Chart */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Daily Precipitation</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="precipitation" 
              fill="#06b6d4"
              name="Precipitation (mm)"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Soil Moisture Chart */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Soil Moisture Content</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
            />
            <Tooltip 
              content={<CustomTooltip />}
              formatter={(value) => [`${(value * 100).toFixed(1)}%`, 'Soil Moisture']}
            />
            <Line 
              type="monotone" 
              dataKey="soilMoisture" 
              stroke="#84cc16" 
              strokeWidth={3}
              name="Soil Moisture"
              dot={{ fill: '#84cc16', strokeWidth: 2, r: 4 }}
            />
            {/* Threshold line */}
            <Line 
              type="monotone" 
              dataKey={() => 0.45} 
              stroke="#ef4444" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Optimal Level"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center space-x-6 mt-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            <span className="text-gray-600">Current Level</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-600 rounded-full" style={{ background: 'repeating-linear-gradient(45deg, #ef4444, #ef4444 2px, transparent 2px, transparent 4px)' }}></div>
            <span className="text-gray-600">Optimal Level (45%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherChart;
