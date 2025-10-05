import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const FarmMap = ({ farm, satelliteData }) => {
  const mapRef = useRef();

  if (!farm || !farm.latitude || !farm.longitude) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-gray-600">Farm location not available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <MapContainer
        center={[farm.latitude, farm.longitude]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <Marker position={[farm.latitude, farm.longitude]}>
          <Popup>
            <div className="p-2">
              <h3 className="font-semibold text-gray-900 mb-2">{farm.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{farm.district}, {farm.village}</p>
              {farm.crop_type && (
                <p className="text-sm text-green-600 mb-2">Crop: {farm.crop_type}</p>
              )}
              <div className="text-xs text-gray-500">
                <p>Lat: {farm.latitude.toFixed(4)}</p>
                <p>Lng: {farm.longitude.toFixed(4)}</p>
                {farm.area_hectares && (
                  <p>Area: {farm.area_hectares.toFixed(2)} hectares</p>
                )}
              </div>
            </div>
          </Popup>
        </Marker>

        {/* Satellite data overlay would go here */}
        {satelliteData && (
          <SatelliteDataLayer data={satelliteData} />
        )}
      </MapContainer>
    </div>
  );
};

// Component for satellite data overlay
const SatelliteDataLayer = ({ data }) => {
  const map = useMap();

  useEffect(() => {
    // This is where you would add satellite data overlays
    // For now, we'll just add some sample data visualization
    if (data && data.success) {
      console.log('Satellite data available for overlay:', data);
      
      // You could add NDVI, soil moisture, or precipitation layers here
      // using Leaflet plugins like leaflet-rastercoords or custom tile layers
    }
  }, [data, map]);

  return null;
};

export default FarmMap;
