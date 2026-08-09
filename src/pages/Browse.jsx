import React, { useState, useEffect, Suspense, lazy } from 'react';
import { dbService } from '../services/db';
import MedicineCard from '../components/MedicineCard';
import Mascot from '../components/Mascot';
import { useAuth } from '../context/AuthContext';
import { Search, List, Map, SlidersHorizontal } from 'lucide-react';
import { toast } from 'react-hot-toast';

const MapView = lazy(() => import('../components/MapView'));

export default function Browse() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('list');

  const [requesting, setRequesting] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [note, setNote] = useState('');

  const { currentUser } = useAuth();

  useEffect(() => { fetchMedicines(); }, []);

  async function fetchMedicines() {
    try {
      const data = await dbService.getAvailableMedicines();
      setMedicines(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const openRequestModal = (medicine) => {
    if (!currentUser) { toast.error('Please log in to request medicines'); return; }
    if (medicine.donorId === currentUser.uid) { toast.error('You cannot request your own listing'); return; }
    setSelectedMedicine(medicine);
    setNote('');
  };

  const handleConfirmRequest = async () => {
    if (!selectedMedicine) return;
    setRequesting(true);
    try {
      await dbService.createRequest({
        medicineId: selectedMedicine.id,
        medicineName: selectedMedicine.medicineName,
        requesterId: currentUser.uid,
        donorId: selectedMedicine.donorId,
        note: note || '',
      });
      toast.success('Request sent!');
      setSelectedMedicine(null);
    } catch (error) {
      console.error(error);
      toast.error('Failed to send request');
    } finally {
      setRequesting(false);
    }
  };

  const filtered = medicines.filter((m) => {
    const matchesSearch = m.medicineName.toLowerCase().includes(search.toLowerCase());
    const matchesCity = m.city.toLowerCase().includes(cityFilter.toLowerCase());
    const isNotExpired = new Date(m.expiryDate) >= new Date();
    return matchesSearch && matchesCity && isNotExpired;
  });

  return (
    <div style={{ background: 'var(--color-brand-bg)', minHeight: '100vh' }}>

      {/* REQUEST MODAL */}
      {selectedMedicine && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.35)',
            padding: '16px',
            backdropFilter: 'blur(4px)',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedMedicine(null); }}
        >
          <div
            className="ui-card"
            style={{ width: '100%', maxWidth: '440px', padding: '28px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '6px' }}>
                Request medicine
              </h2>
              <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                Requesting <strong style={{ color: 'var(--color-brand-text)' }}>{selectedMedicine.medicineName}</strong>. Add an optional note for the donor.
              </p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label className="ui-label">Note to donor (optional)</label>
              <textarea
                rows={3}
                className="ui-input"
                placeholder="e.g. I need this for my elderly parent…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                style={{ resize: 'vertical', lineHeight: 1.6 }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setSelectedMedicine(null)}
                className="ui-btn-secondary"
                style={{ flex: 1, padding: '11px' }}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRequest}
                disabled={requesting}
                className="ui-btn-primary"
                style={{ flex: 1, padding: '11px' }}
              >
                {requesting ? 'Sending…' : 'Send request'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE HEADER */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-brand-border)', padding: '32px 24px', position: 'relative' }}>
        <div className="hidden xl:block" style={{ position: 'absolute', top: '20px', right: 'calc(50% - 600px)', zIndex: 10 }}>
          <Mascot message="Need a specific medicine? Search for it below!" />
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '4px' }}>
            Browse medicines
          </h1>
          <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem' }}>Find and request medicines donated near you.</p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 24px' }}>

        {/* FILTERS */}
        <div
          style={{
            display: 'flex', flexWrap: 'wrap', gap: '10px',
            alignItems: 'center', marginBottom: '24px',
          }}
        >
          {/* Search */}
          <div style={{ position: 'relative', flexGrow: 1, minWidth: '200px' }}>
            <Search
              className="absolute"
              style={{ left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#AAAAAA', width: '16px', height: '16px' }}
            />
            <input
              type="text"
              placeholder="Search medicines…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ui-input"
              style={{ paddingLeft: '38px' }}
            />
          </div>

          {/* City */}
          <input
            type="text"
            placeholder="City / Pincode"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="ui-input"
            style={{ width: '180px' }}
          />

          {/* View toggle */}
          <div
            style={{
              display: 'flex',
              border: '1px solid #E5E5E0',
              borderRadius: '8px',
              overflow: 'hidden',
              flexShrink: 0,
              background: 'white',
            }}
          >
            {[
              { id: 'list', icon: List, label: 'List' },
              { id: 'map', icon: Map, label: 'Map' },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '9px 16px',
                  background: view === id ? 'var(--color-brand-accent)' : 'transparent',
                  color: view === id ? 'white' : 'var(--color-brand-text-muted)',
                  border: 'none',
                  borderRight: id === 'list' ? '1px solid var(--color-brand-border)' : 'none',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  transition: 'background 0.15s, color 0.15s',
                }}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.82rem', marginBottom: '20px', fontWeight: 600 }}>
            {filtered.length} {filtered.length === 1 ? 'listing' : 'listings'} found
          </p>
        )}

        {/* CONTENT */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--color-brand-text-muted)', fontSize: '0.9rem' }}>
            Loading medicines…
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="ui-card"
            style={{ padding: '60px', textAlign: 'center', border: '1px dashed var(--color-brand-border)', boxShadow: 'none' }}
          >
            <p style={{ color: 'var(--color-brand-text)', fontWeight: 700, fontSize: '1rem', marginBottom: '6px' }}>
              No medicines found
            </p>
            <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.85rem' }}>
              Try adjusting your search filters or check back later.
            </p>
          </div>
        ) : view === 'list' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {filtered.map((med) => (
              <MedicineCard
                key={med.id}
                medicine={med}
                onRequest={() => openRequestModal(med)}
                showRequestButton={true}
              />
            ))}
          </div>
        ) : (
          <Suspense fallback={<div style={{ textAlign: 'center', padding: '80px', color: '#6B6B6B' }}>Loading map…</div>}>
            <MapView medicines={filtered} onRequest={openRequestModal} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
