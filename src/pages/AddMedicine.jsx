import React, { useState } from 'react';
import { dbService } from '../services/db';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Mascot from '../components/Mascot';
import toast from 'react-hot-toast';

export default function AddMedicine() {
  const { currentUser, userData } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    medicineName: '',
    quantity: '',
    expiryDate: '',
    condition: 'Sealed Strip',
    description: '',
    city: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser || !userData) return toast.error('Please log in first.');
    const today = new Date().toISOString().split('T')[0];
    if (formData.expiryDate <= today) return toast.error('Expiry date must be in the future.');

    setLoading(true);
    try {
      await dbService.addMedicine({
        ...formData,
        donorId: currentUser.uid,
        donorName: userData.name || 'Anonymous',
        isVerifiedNGO: userData.isVerifiedNGO || false,
      });
      toast.success('Medicine listed successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      toast.error('Failed to add medicine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--color-brand-bg)', minHeight: '100vh', padding: '48px 16px' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>

        {/* Page header */}
        <div style={{ marginBottom: '32px', position: 'relative' }}>
          <div className="hidden xl:block" style={{ position: 'absolute', top: '-10px', right: '-150px', zIndex: 10 }}>
            <Mascot message="I'll make sure your medicine gets to someone who needs it!" />
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '8px' }}>
            List a medicine
          </h1>
          <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Fill in the details below to make your medicine available to people nearby.
          </p>
        </div>

        {/* Form card */}
        <div className="ui-card" style={{ padding: '32px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            <div>
              <label className="ui-label">Medicine name</label>
              <input
                required
                type="text"
                name="medicineName"
                className="ui-input"
                placeholder="e.g. Paracetamol 500mg"
                value={formData.medicineName}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="ui-label">Quantity</label>
                <input
                  required
                  type="text"
                  name="quantity"
                  className="ui-input"
                  placeholder="2 strips, 1 bottle…"
                  value={formData.quantity}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="ui-label">Expiry date</label>
                <input
                  required
                  type="date"
                  name="expiryDate"
                  className="ui-input"
                  value={formData.expiryDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={handleChange}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="ui-label">Condition</label>
                <select
                  name="condition"
                  className="ui-input"
                  value={formData.condition}
                  onChange={handleChange}
                >
                  <option>Sealed Strip</option>
                  <option>Sealed Bottle</option>
                  <option>Sealed Box</option>
                  <option>Opened (Loose Pills)</option>
                </select>
              </div>
              <div>
                <label className="ui-label">City / Pincode</label>
                <input
                  required
                  type="text"
                  name="city"
                  className="ui-input"
                  placeholder="Mumbai, 400001…"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="ui-label">Description <span style={{ fontWeight: 400, textTransform: 'none', color: '#AAAAAA' }}>(optional)</span></label>
              <textarea
                name="description"
                rows="3"
                className="ui-input"
                placeholder="Any extra details about the medicine…"
                value={formData.description}
                onChange={handleChange}
                style={{ resize: 'vertical', lineHeight: 1.6 }}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--color-brand-border)', paddingTop: '20px', display: 'flex', gap: '12px' }}>
              <button
                type="submit"
                disabled={loading}
                className="ui-btn-terracotta"
                style={{ padding: '12px 28px', fontSize: '0.95rem' }}
              >
                {loading ? 'Listing…' : 'List medicine'}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="ui-btn-secondary"
                style={{ padding: '12px 20px', fontSize: '0.95rem' }}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
