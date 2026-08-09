import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix default Leaflet icon broken by webpack/vite bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Hardcoded city → [lat, lng] lookup
const CITY_COORDS = {
  // India
  'Mumbai': [19.0760, 72.8777],
  'Thane': [19.2183, 72.9781],
  'Pune': [18.5204, 73.8567],
  'Delhi': [28.7041, 77.1025],
  'New Delhi': [28.6139, 77.2090],
  'Bangalore': [12.9716, 77.5946],
  'Bengaluru': [12.9716, 77.5946],
  'Chennai': [13.0827, 80.2707],
  'Hyderabad': [17.3850, 78.4867],
  'Kolkata': [22.5726, 88.3639],
  'Ahmedabad': [23.0225, 72.5714],
  'Surat': [21.1702, 72.8311],
  'Jaipur': [26.9124, 75.7873],
  'Lucknow': [26.8467, 80.9462],
  'Kanpur': [26.4499, 80.3319],
  'Nagpur': [21.1458, 79.0882],
  'Indore': [22.7196, 75.8577],
  'Bhopal': [23.2599, 77.4126],
  'Patna': [25.5941, 85.1376],
  'Vadodara': [22.3072, 73.1812],
  'Goa': [15.2993, 74.1240],
  'Chandigarh': [30.7333, 76.7794],
  'Coimbatore': [11.0168, 76.9558],
  'Visakhapatnam': [17.6868, 83.2185],
  'Kochi': [9.9312, 76.2673],
  // Common test cities (pincodes)
  '400001': [18.9387, 72.8353],
  '110001': [28.6448, 77.2167],
  '560001': [12.9719, 77.5937],
  // International
  'New York': [40.7128, -74.0060],
  'London': [51.5074, -0.1278],
  'Paris': [48.8566, 2.3522],
  'Tokyo': [35.6762, 139.6503],
  'Sydney': [-33.8688, 151.2093],
  'Dubai': [25.2048, 55.2708],
  'Singapore': [1.3521, 103.8198],
};

// Expiry badge color helper
function getExpiryBadge(expiryDate) {
  const today = new Date();
  const expDate = new Date(expiryDate);
  const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return { label: 'Expired', color: '#dc2626' };
  if (diffDays <= 7) return { label: `Expires in ${diffDays}d`, color: '#dc2626' };
  if (diffDays <= 30) return { label: `Expires in ${diffDays}d`, color: '#d97706' };
  return { label: `Expires in ${diffDays}d`, color: '#16a34a' };
}

export default function MapView({ medicines, onRequest }) {
  // Build list of medicines that have known city coordinates
  const mappable = medicines
    .map(m => {
      const cityKey = Object.keys(CITY_COORDS).find(
        k => k.toLowerCase() === (m.city || '').trim().toLowerCase()
      );
      if (!cityKey) return null;
      return { ...m, coords: CITY_COORDS[cityKey] };
    })
    .filter(Boolean);

  const unmappedCities = [
    ...new Set(
      medicines
        .filter(m => !Object.keys(CITY_COORDS).find(
          k => k.toLowerCase() === (m.city || '').trim().toLowerCase()
        ))
        .map(m => m.city)
    )
  ];

  return (
    <div>
      {unmappedCities.length > 0 && (
        <div className="mb-3 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
          ⚠️ The following cities are not on the map (still visible in List View):{' '}
          <strong>{unmappedCities.join(', ')}</strong>
        </div>
      )}

      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm" style={{ height: '520px' }}>
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {mappable.map(med => {
            const badge = getExpiryBadge(med.expiryDate);
            return (
              <Marker key={med.id} position={med.coords}>
                <Popup minWidth={220}>
                  <div style={{ fontFamily: 'system-ui, sans-serif' }}>
                    <p style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>
                      {med.medicineName}
                    </p>
                    <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '4px' }}>
                      {med.quantity} · {med.condition}
                    </p>
                    <span style={{
                      display: 'inline-block',
                      backgroundColor: badge.color + '22',
                      color: badge.color,
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '2px 8px',
                      borderRadius: '99px',
                      marginBottom: '10px'
                    }}>
                      {badge.label}
                    </span>
                    <br />
                    <button
                      onClick={() => onRequest(med)}
                      style={{
                        marginTop: '6px',
                        backgroundColor: '#16a34a',
                        color: '#fff',
                        border: 'none',
                        padding: '6px 14px',
                        borderRadius: '8px',
                        fontWeight: 600,
                        fontSize: '13px',
                        cursor: 'pointer',
                        width: '100%'
                      }}
                    >
                      Request Medicine
                    </button>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {mappable.length === 0 && (
        <p className="text-center text-slate-500 mt-4 text-sm">
          No listings with recognizable city names to display on the map.
        </p>
      )}
    </div>
  );
}

// Export the lookup so Browse.jsx can report unmapped cities in console
export { CITY_COORDS };
