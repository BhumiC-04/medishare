// src/components/MedicineCard.jsx
import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Package, Clock, Pill, FlaskConical } from 'lucide-react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function MedicineCard({ medicine, onRequest, showRequestButton = true }) {
  const [isExpired, setIsExpired] = useState(false);
  const [daysLeft, setDaysLeft] = useState(null);
  const [donorInfo, setDonorInfo] = useState(null);

  // Determine category icon based on medicine name
  const lowerName = medicine.medicineName?.toLowerCase() || '';
  let CategoryIcon = Pill;
  if (lowerName.includes('syrup')) {
    CategoryIcon = FlaskConical; // bottle icon
  } else if (lowerName.includes('tablet') || lowerName.includes('mg')) {
    CategoryIcon = Pill; // pill/tablet icon
  } else if (lowerName.includes('vaporub') || lowerName.includes('ointment') || lowerName.includes('cream')) {
    CategoryIcon = FlaskConical; // jar icon
  }

  useEffect(() => {
    const expDate = new Date(medicine.expiryDate);
    const today = new Date();
    const diff = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
    setDaysLeft(diff);
    setIsExpired(diff < 0);
  }, [medicine.expiryDate]);

  useEffect(() => {
    async function fetchDonor() {
      try {
        const docSnap = await getDoc(doc(db, 'users', medicine.donorId));
        if (docSnap.exists()) setDonorInfo(docSnap.data());
      } catch (e) {
        console.error('Failed to fetch donor info', e);
      }
    }
    fetchDonor();
  }, [medicine.donorId]);

  // Soft muted badge colors — no bold outlines
  const expiryBadge = () => {
    if (isExpired) return { bg: '#FDECEC', color: '#A32D2D', label: 'Expired' };
    if (daysLeft <= 7) return { bg: '#FDECEC', color: 'var(--color-brand-error)', label: `${daysLeft}d left` };
    if (daysLeft <= 30) return { bg: '#FEF3C7', color: '#D97706', label: `${daysLeft}d left` };
    return { bg: 'var(--color-brand-accent-light)', color: 'var(--color-brand-accent)', label: `${daysLeft}d left` };
  };

  const badge = daysLeft !== null ? expiryBadge() : null;

  const getPostedAgo = (createdAt) => {
    if (!createdAt) return 'Recently';
    const date = createdAt.toDate ? createdAt.toDate() : (createdAt.seconds ? new Date(createdAt.seconds * 1000) : new Date(createdAt));
    const diff = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
    if (isNaN(diff) || diff < 0) return 'Recently';
    if (diff === 0) return 'Listed today';
    if (diff === 1) return 'Listed 1 day ago';
    return `Listed ${diff} days ago`;
  };

  return (
    <div
      className="ui-card flex flex-col"
      style={{ opacity: isExpired ? 0.65 : 1 }}
    >
      {/* Icon banner */}
      <div style={{ background: 'var(--color-brand-accent-light)', borderRadius: '12px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
        <CategoryIcon className="h-12 w-12" style={{ color: 'var(--color-brand-accent)' }} />
      </div>
      {/* Card header */}
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '12px' }}>
          <h3
            style={{
              fontSize: '1rem',
              fontWeight: 800,
              color: 'var(--color-brand-text)',
              lineHeight: 1.3,
            }}
          >
            {medicine.medicineName}
          </h3>
          <div style={{ display: 'flex', gap: '6px', flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {badge && (
              <span
                className="ui-badge"
                style={{ background: badge.bg, color: badge.color }}
              >
                {badge.label}
              </span>
            )}
            {donorInfo?.isVerifiedNGO && (
              <span className="ui-badge" style={{ background: 'var(--color-brand-accent-light)', color: 'var(--color-brand-accent)' }}>
                ✓ NGO
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Package className="h-4 w-4 shrink-0" style={{ color: 'var(--color-brand-text-muted)' }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>
              {medicine.quantity} · {medicine.condition}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar className="h-4 w-4 shrink-0" style={{ color: 'var(--color-brand-text-muted)' }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>
              Expires {new Date(medicine.expiryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--color-brand-text-muted)' }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>{medicine.city}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--color-brand-text-muted)' }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>{getPostedAgo(medicine.createdAt)}</span>
          </div>
        </div>

        {medicine.description && (
          <p
            style={{
              fontSize: '0.82rem',
              color: 'var(--color-brand-text-muted)',
              lineHeight: 1.55,
              fontStyle: 'italic',
              borderLeft: '2px solid var(--color-brand-border)',
              paddingLeft: '10px',
              marginBottom: '16px',
            }}
          >
            {medicine.description}
          </p>
        )}
      </div>

      {/* Footer */}
      {showRequestButton && (
        <div style={{ padding: '12px 20px 20px', marginTop: 'auto' }}>
          <div style={{ borderTop: '1px solid var(--color-brand-border)', paddingTop: '16px' }}>
            <button
              onClick={() => onRequest(medicine.id)}
              disabled={isExpired}
              className={isExpired ? '' : 'ui-btn-primary'}
              style={
                isExpired
                  ? {
                      width: '100%', padding: '8px 12px',
                      background: 'var(--color-brand-bg)', color: 'var(--color-brand-text-muted)',
                      border: '1px solid var(--color-brand-border-dark)',
                      borderRadius: '6px',
                      cursor: 'not-allowed', fontSize: '0.85rem', fontWeight: 600,
                    }
                  : { width: '100%', padding: '10px', fontSize: '0.85rem' }
              }
            >
              {isExpired ? 'Unavailable' : 'Request medicine'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
