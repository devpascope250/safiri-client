'use client'; // Required for Next.js since we use client-side features

import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';

// Fix for default marker icons in Next.js
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapPreviewProps {
  lat: number;
  lng: number;
  height?: string;
  width?: string;
  zoom?: number;
  showMarker?: boolean;
  showPopup?: boolean;
  className?: string;
  onMapClick?: (latlng: { lat: number; lng: number }) => void;
}

const MapPreview = ({
  lat,
  lng,
  height = '400px',
  width = '100%',
  zoom = 13,
  showMarker = true,
  showPopup = true,
  className = '',
  onMapClick
}: MapPreviewProps) => {
  const [mapReady, setMapReady] = useState(false);

  // Fix for Next.js SSR - Leaflet needs window object
  useEffect(() => {
    setMapReady(true);
  }, []);

  if (!mapReady) {
    return (
      <div 
        style={{ height, width }} 
        className={`flex items-center justify-center bg-gray-100 ${className}`}
      >
        <p>Loading map...</p>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} style={{ height, width }}>
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        style={{ height: '100%', width: '100%', borderRadius: '8px' }}
        scrollWheelZoom={true}
        zoomControl={false}
        doubleClickZoom={false}
        {...(onMapClick && { 
          onclick: (e: L.LeafletMouseEvent) => onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng }) 
        } as { onclick: (e: L.LeafletMouseEvent) => void })}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {showMarker && (
          <Marker position={[lat, lng]}>
            {showPopup && <Popup>Lat: {lat.toFixed(6)}, Lng: {lng.toFixed(6)}</Popup>}
          </Marker>
        )}
        <ZoomControl position="topright" />
      </MapContainer>
    </div>
  );
};

export default MapPreview;