import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dbService } from '../services/db';
import { toast } from 'react-hot-toast';
import MedicineCard from '../components/MedicineCard';
import Mascot from '../components/Mascot';
import { Link } from 'react-router-dom';
import { Plus, Inbox } from 'lucide-react';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('listings');
  const [listings, setListings] = useState([]);
  const [requestsReceived, setRequestsReceived] = useState([]);
  const [requestsMade, setRequestsMade] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) fetchData();
  }, [currentUser]);

  async function fetchData() {
    try {
      const [userListings, received, made] = await Promise.all([
        dbService.getUserListings(currentUser.uid),
        dbService.getRequestsForDonor(currentUser.uid),
        dbService.getUserRequests(currentUser.uid),
      ]);
      setListings(userListings);
      setRequestsReceived(received);
      setRequestsMade(made);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await dbService.updateRequestStatus(requestId, newStatus);
      fetchData();
      toast.success(`Request ${newStatus}`);
    } catch (error) {
      console.error(error);
      toast.error('Failed to update request');
    }
  };

  const StatusBadge = ({ status }) => {
    const map = {
      pending:   { bg: '#FEF3C7', color: '#D97706', label: 'Pending' },
      approved:  { bg: '#DBEAFE', color: '#1D4ED8', label: 'Approved' },
      fulfilled: { bg: '#EEF3EC', color: '#7A9B6D', label: 'Fulfilled' },
      rejected:  { bg: '#FDECEC', color: '#A32D2D', label: 'Rejected' },
    };
    const s = map[status] || { bg: '#F5F5F5', color: '#6B6B6B', label: status };
    return (
      <span className="ui-badge" style={{ background: s.bg, color: s.color }}>
        {s.label}
      </span>
    );
  };

  if (!currentUser) return (
    <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--color-brand-text-muted)' }}>
      Please log in to view your dashboard.
    </div>
  );

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '80px', color: 'var(--color-brand-text-muted)', fontSize: '0.9rem' }}>
      Loading…
    </div>
  );

  const tabs = [
    { id: 'listings', label: 'My listings' },
    { id: 'requests', label: 'My requests' },
  ];

  return (
    <div style={{ background: 'var(--color-brand-bg)', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--color-brand-border)', padding: '28px 24px', position: 'relative' }}>
        <div className="hidden xl:block" style={{ position: 'absolute', top: '10px', right: 'calc(50% - 580px)', zIndex: 10 }}>
          <Mascot message="Welcome back! Here's how your medicines are doing." />
        </div>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '4px' }}>Dashboard</h1>
            <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem' }}>Manage your listings and medicine requests.</p>
          </div>
          <Link to="/add" className="ui-btn-primary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
            <Plus className="h-4 w-4" /> List a medicine
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '28px 24px' }}>

        {/* Summary Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
          <div className="ui-card" style={{ padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-brand-accent)', lineHeight: 1 }}>{listings.length}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', marginTop: '8px', fontWeight: 500 }}>Medicines listed</div>
          </div>
          <div className="ui-card" style={{ padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-brand-accent)', lineHeight: 1 }}>{requestsMade.length}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', marginTop: '8px', fontWeight: 500 }}>Requests sent</div>
          </div>
          <div className="ui-card" style={{ padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-brand-terracotta)', lineHeight: 1 }}>{requestsReceived.filter(r => r.status === 'fulfilled').length}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-brand-text-muted)', marginTop: '8px', fontWeight: 500 }}>Requests fulfilled</div>
          </div>
        </div>

        {/* Tab bar */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '2px solid var(--color-brand-border)', marginBottom: '24px' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '10px 20px',
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid var(--color-brand-accent)' : '2px solid transparent',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                fontWeight: activeTab === tab.id ? 700 : 500,
                fontSize: '0.95rem',
                color: activeTab === tab.id ? 'var(--color-brand-accent)' : 'var(--color-brand-text-muted)',
                transition: 'color 0.15s, border-color 0.15s',
                marginBottom: '-2px',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* LISTINGS TAB */}
        {activeTab === 'listings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>

            {/* My medicines */}
            <section>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-brand-text)', marginBottom: '16px' }}>
                Medicines you listed
              </h2>
              {listings.length === 0 ? (
                <div className="ui-card" style={{ padding: '40px', textAlign: 'center', border: '1px dashed var(--color-brand-border)', boxShadow: 'none' }}>
                  <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
                    You haven't listed any medicines yet.
                  </p>
                  <Link to="/add" className="ui-btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
                    List your first medicine
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                  {listings.map((item) => (
                    <MedicineCard key={item.id} medicine={item} onRequest={() => {}} showRequestButton={false} />
                  ))}
                </div>
              )}
            </section>

            {/* Requests received */}
            <section>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-brand-text)', marginBottom: '16px' }}>
                Requests received
              </h2>
              {requestsReceived.length === 0 ? (
                <div className="ui-card" style={{ padding: '40px', textAlign: 'center', border: '1px dashed var(--color-brand-border)', boxShadow: 'none' }}>
                  <Inbox className="mx-auto mb-3 h-8 w-8" style={{ color: 'var(--color-brand-border-dark)' }} />
                  <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem' }}>No requests received yet.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {requestsReceived.map((req) => (
                    <div key={req.id} className="ui-card"
                      style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}
                    >
                      <div style={{ flex: 1, minWidth: '180px' }}>
                        <div style={{ fontWeight: 700, color: 'var(--color-brand-text)', fontSize: '0.95rem', marginBottom: '3px' }}>
                          {req.medicineName}
                        </div>
                        {req.note && (
                          <div style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.82rem', fontStyle: 'italic' }}>
                            "{req.note}"
                          </div>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <StatusBadge status={req.status} />
                        {req.status === 'pending' && (
                          <>
                            <button onClick={() => handleStatusUpdate(req.id, 'approved')} className="ui-btn-primary" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>Approve</button>
                            <button onClick={() => handleStatusUpdate(req.id, 'rejected')} className="ui-btn-ghost" style={{ padding: '7px 14px', fontSize: '0.82rem', color: '#DC2626' }}>Reject</button>
                          </>
                        )}
                        {req.status === 'approved' && (
                          <button onClick={() => handleStatusUpdate(req.id, 'fulfilled')} className="ui-btn-secondary" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>Mark fulfilled</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* REQUESTS TAB */}
        {activeTab === 'requests' && (
          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-brand-text)', marginBottom: '16px' }}>
              Medicines you requested
            </h2>
            {requestsMade.length === 0 ? (
              <div className="ui-card" style={{ padding: '40px', textAlign: 'center', border: '1px dashed var(--color-brand-border)', boxShadow: 'none' }}>
                <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
                  You haven't requested any medicines yet.
                </p>
                <Link to="/browse" className="ui-btn-secondary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
                  Browse medicines
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {requestsMade.map((req) => (
                  <div key={req.id} className="ui-card"
                    style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
                  >
                    <span style={{ fontWeight: 600, color: 'var(--color-brand-text)', fontSize: '0.95rem' }}>{req.medicineName}</span>
                    <StatusBadge status={req.status} />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

      </div>
    </div>
  );
}
