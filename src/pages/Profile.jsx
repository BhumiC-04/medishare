import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dbService } from '../services/db';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { User, MapPin, Mail, Package, CheckCircle, LogOut } from 'lucide-react';
import Mascot from '../components/Mascot';

export default function Profile() {
  const { currentUser, userData } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    city: ''
  });
  
  const [stats, setStats] = useState({
    listed: 0,
    fulfilled: 0
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: userData?.name || currentUser.displayName || '',
        city: userData?.city || ''
      });
      fetchStats();
    } else {
      setLoading(false);
    }
  }, [currentUser, userData]);

  async function fetchStats() {
    try {
      const [listedCount, fulfilledCount] = await Promise.all([
        dbService.getUserMedicinesCount(currentUser.uid),
        dbService.getUserFulfilledRequestsCount(currentUser.uid)
      ]);
      setStats({
        listed: listedCount || 0,
        fulfilled: fulfilledCount || 0
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    setSaving(true);
    
    try {
      await dbService.updateUserProfile(currentUser.uid, {
        name: formData.name,
        city: formData.city
      });
      toast.success('Profile updated successfully!');
      // Reload to update navbar context immediately
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      console.error(error);
      toast.error('Failed to update profile');
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Failed to log out', error);
      toast.error('Failed to log out');
    }
  };

  if (!currentUser) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--color-brand-text-muted)' }}>
        Please log in to view your profile.
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '80px', color: 'var(--color-brand-text-muted)', fontSize: '0.9rem' }}>
        Loading profile…
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-brand-bg)', minHeight: '100vh', padding: '48px 16px' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>

        {/* Page header */}
        <div style={{ marginBottom: '32px', position: 'relative' }}>
          <div className="hidden xl:block" style={{ position: 'absolute', top: '0', left: '-200px', zIndex: 10 }}>
            <Mascot message="Looking good! Thanks for making a difference." />
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '8px' }}>
            Your Profile
          </h1>
          <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Manage your personal information and view your impact.
          </p>
        </div>

        {/* Profile form card */}
        <div className="ui-card" style={{ padding: '32px', marginBottom: '32px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            <div>
              <label className="ui-label">
                <User className="inline h-3 w-3 mr-1" /> Full Name
              </label>
              <input
                required
                type="text"
                name="name"
                className="ui-input"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="ui-label">
                <Mail className="inline h-3 w-3 mr-1" /> Email Address
              </label>
              <input
                type="email"
                className="ui-input"
                value={currentUser.email || userData?.email || ''}
                disabled
                style={{ background: 'var(--color-brand-border)', cursor: 'not-allowed', color: 'var(--color-brand-text-muted)' }}
              />
              <p style={{ fontSize: '0.75rem', color: '#AAAAAA', marginTop: '6px' }}>
                Email cannot be changed as it is linked to your Google account.
              </p>
            </div>

            <div>
              <label className="ui-label">
                <MapPin className="inline h-3 w-3 mr-1" /> City / Pincode
              </label>
              <input
                required
                type="text"
                name="city"
                className="ui-input"
                placeholder="e.g. Mumbai, 400001"
                value={formData.city}
                onChange={handleChange}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--color-brand-border)', paddingTop: '20px', marginTop: '4px' }}>
              <button
                type="submit"
                disabled={saving}
                className="ui-btn-primary"
                style={{ padding: '12px 28px', fontSize: '0.95rem' }}
              >
                {saving ? 'Saving…' : 'Save changes'}
              </button>
            </div>
          </form>
        </div>

        {/* Impact Stats */}
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-brand-text)', marginBottom: '16px' }}>
          Your Impact
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div className="ui-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-brand-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Package className="h-6 w-6" style={{ color: 'var(--color-brand-accent)' }} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-brand-text)', lineHeight: 1.1 }}>
                {stats.listed}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', fontWeight: 500, marginTop: '2px' }}>
                Medicines listed
              </div>
            </div>
          </div>

          <div className="ui-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#FAEDE1', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <CheckCircle className="h-6 w-6" style={{ color: 'var(--color-brand-terracotta)' }} />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-brand-text)', lineHeight: 1.1 }}>
                {stats.fulfilled}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', fontWeight: 500, marginTop: '2px' }}>
                Requests fulfilled
              </div>
            </div>
          </div>
        </div>

        {/* Log out */}
        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--color-brand-border)' }}>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '10px 20px',
              background: 'transparent',
              border: '1px solid var(--color-brand-border-dark)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: 'var(--color-brand-error)',
              transition: 'background 0.15s, border-color 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FDECEC'; e.currentTarget.style.borderColor = 'var(--color-brand-error)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--color-brand-border-dark)'; }}
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>

      </div>
    </div>
  );
}
