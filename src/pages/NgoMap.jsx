import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import { dbService } from '../services/db';
import { MapPin, Building2, ExternalLink } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet's default marker icon broken by bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom sage-green NGO pin
const ngoIcon = new L.Icon({
  iconUrl: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="40" viewBox="0 0 28 40">
      <path d="M14 0C6.268 0 0 6.268 0 14c0 9.333 14 26 14 26S28 23.333 28 14C28 6.268 21.732 0 14 0z" fill="#7A9B6D"/>
      <circle cx="14" cy="14" r="6" fill="white"/>
    </svg>`),
  iconSize: [28, 40],
  iconAnchor: [14, 40],
  popupAnchor: [0, -42],
});

export default function NgoMap() {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    dbService.getVerifiedNGOs()
      .then(data => setNgos(data))
      .catch(() => setError('Failed to load NGO data.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ background: '#FAFAF7', minHeight: '100vh' }}>

      {/* Page header */}
      <div style={{ background: 'white', borderBottom: '1px solid #E5E5E0', padding: '32px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: '#EEF3EC', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <MapPin className="h-5 w-5" style={{ color: '#7A9B6D' }} />
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#2D2D2D' }}>NGOs Near You</h1>
          </div>
          <p style={{ color: '#6B6B6B', fontSize: '0.9rem', maxWidth: '520px', lineHeight: 1.6, marginLeft: '52px' }}>
            Verified non-profit organisations on MediShare. Click a pin to see their details and browse their available medicines.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>

        {loading && (
          <div style={{ textAlign: 'center', padding: '80px', color: '#6B6B6B', fontSize: '0.9rem' }}>
            Loading NGO locations…
          </div>
        )}

        {error && (
          <div className="ui-card" style={{ padding: '32px', textAlign: 'center', color: '#A32D2D', background: '#FDECEC', border: '1px solid #f5c6c6' }}>
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Stats bar */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '16px',
              marginBottom: '20px', padding: '12px 16px',
              background: 'white', borderRadius: '10px',
              border: '1px solid #E5E5E0',
            }}>
              <Building2 className="h-4 w-4" style={{ color: '#7A9B6D', flexShrink: 0 }} />
              <span style={{ fontSize: '0.88rem', color: '#2D2D2D', fontWeight: 600 }}>
                {ngos.length} verified NGO{ngos.length !== 1 ? 's' : ''} on the platform
              </span>
              {ngos.length === 0 && (
                <span style={{ fontSize: '0.82rem', color: '#6B6B6B' }}>
                  — NGO pins will appear once locations are added in Firestore.
                </span>
              )}
            </div>

            {/* Map */}
            <div style={{
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1px solid #E5E5E0',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            }}>
              <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5}
                style={{ height: '520px', width: '100%' }}
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {ngos.map(ngo => (
                  <Marker
                    key={ngo.id}
                    position={[ngo.lat, ngo.lng]}
                    icon={ngoIcon}
                  >
                    <Popup minWidth={200}>
                      <div style={{ fontFamily: 'Inter, sans-serif', padding: '4px 0' }}>
                        {/* NGO name */}
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#2D2D2D', marginBottom: '4px' }}>
                          {ngo.ngoName || ngo.name || 'Verified NGO'}
                        </div>

                        {/* Badge */}
                        <span style={{
                          display: 'inline-block',
                          background: '#EEF3EC', color: '#7A9B6D',
                          fontSize: '0.72rem', fontWeight: 600,
                          padding: '2px 8px', borderRadius: '99px',
                          marginBottom: '8px',
                        }}>
                          ✓ Verified NGO
                        </span>

                        {/* City */}
                        {ngo.city && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
                            <MapPin style={{ width: '12px', height: '12px', color: '#AAAAAA', flexShrink: 0 }} />
                            <span style={{ fontSize: '0.82rem', color: '#6B6B6B' }}>{ngo.city}</span>
                          </div>
                        )}

                        {/* Browse link */}
                        <Link
                          to={`/browse?ngo=${ngo.id}`}
                          style={{
                            display: 'inline-flex', alignItems: 'center', gap: '5px',
                            padding: '6px 12px',
                            background: '#7A9B6D', color: 'white',
                            borderRadius: '7px', textDecoration: 'none',
                            fontSize: '0.8rem', fontWeight: 600,
                          }}
                        >
                          <ExternalLink style={{ width: '11px', height: '11px' }} />
                          View medicines
                        </Link>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            {/* NGO list cards below map */}
            {ngos.length > 0 && (
              <div style={{ marginTop: '32px' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#2D2D2D', marginBottom: '16px' }}>
                  All verified NGOs
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
                  {ngos.map(ngo => (
                    <div key={ngo.id} className="ui-card" style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{
                          width: '40px', height: '40px', borderRadius: '10px',
                          background: '#EEF3EC', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                        }}>
                          <Building2 className="h-5 w-5" style={{ color: '#7A9B6D' }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, color: '#2D2D2D', fontSize: '0.9rem', marginBottom: '2px' }}>
                            {ngo.ngoName || ngo.name || 'Verified NGO'}
                          </div>
                          {ngo.city && (
                            <div style={{ fontSize: '0.8rem', color: '#6B6B6B', marginBottom: '10px' }}>
                              📍 {ngo.city}
                            </div>
                          )}
                          <Link
                            to={`/browse?ngo=${ngo.id}`}
                            style={{
                              fontSize: '0.8rem', fontWeight: 600,
                              color: '#7A9B6D', textDecoration: 'none',
                            }}
                          >
                            Browse their medicines →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
