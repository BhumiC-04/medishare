import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { HeartPulse, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { currentUser, userData } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
      setMenuOpen(false);
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const navLink = {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 600,
    fontSize: '0.9rem',
    color: 'var(--color-brand-text-muted)',
    textDecoration: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
    transition: 'color 0.15s, background 0.15s',
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0][0].toUpperCase();
  };

  const userName = userData?.name || currentUser?.displayName || 'User';

  return (
    <nav className="ui-nav">
      <div style={{ mpadding: '12px 20px 20px', marginTop: 'auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '60px' }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <div
              style={{
                width: '32px', height: '32px',
                background: 'var(--color-brand-accent)',
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <HeartPulse className="h-4 w-4" style={{ color: 'white' }} />
            </div>
            <span style={{ fontWeight: 800, color: 'var(--color-brand-text)', fontSize: '1.2rem', fontFamily: 'Bricolage Grotesque, sans-serif' }}>MediShare</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex" style={{ alignItems: 'center', gap: '4px' }}>
            <Link to="/browse" style={navLink}
              onMouseEnter={e => { e.target.style.color = 'var(--color-brand-text)'; e.target.style.background = 'rgba(0,0,0,0.03)'; }}
              onMouseLeave={e => { e.target.style.color = 'var(--color-brand-text-muted)'; e.target.style.background = 'transparent'; }}
            >
              Browse
            </Link>
            {currentUser ? (
              <>
                <Link to="/dashboard" style={navLink}
                  onMouseEnter={e => { e.target.style.color = 'var(--color-brand-text)'; e.target.style.background = 'rgba(0,0,0,0.03)'; }}
                  onMouseLeave={e => { e.target.style.color = 'var(--color-brand-text-muted)'; e.target.style.background = 'transparent'; }}
                >
                  Dashboard
                </Link>
                <div style={{ width: '1px', height: '20px', background: 'var(--color-brand-border-dark)', margin: '0 6px' }} />
                <Link
                  to="/add"
                  className="ui-btn-terracotta"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  + List medicine
                </Link>
                <Link to="/ngos" style={navLink}
                  onMouseEnter={e => { e.target.style.color = 'var(--color-brand-text)'; e.target.style.background = 'rgba(0,0,0,0.03)'; }}
                  onMouseLeave={e => { e.target.style.color = 'var(--color-brand-text-muted)'; e.target.style.background = 'transparent'; }}
                >
                  NGOs
                </Link>
              </>
            ) : (
              <>
                <div style={{ width: '1px', height: '20px', background: 'var(--color-brand-border-dark)', margin: '0 6px' }} />
                <Link to="/login" className="ui-btn-ghost" style={{ padding: '8px 14px', fontSize: '0.85rem', textDecoration: 'none' }}>
                  Log in
                </Link>
                <Link to="/signup" className="ui-btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger & avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {currentUser && (
              <Link to="/profile" style={{ textDecoration: 'none' }}>
                <div
                  style={{
                    width: '100%', padding: '8px 12px',
                       background: 'var(--color-brand-accent-light)', color: 'var(--color-brand-accent)',
                       border: '1px solid rgba(61,90,61,0.1)', borderRadius: '6px',
                       cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px'
                  }}
                  title={`Profile: ${userName}`}
                >
                  {getInitials(userName)}
                </div>
              </Link>
            )}
            <button
              className="sm:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: 'transparent', border: '1px solid var(--color-brand-border-dark)', borderRadius: '8px',
                padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center',
              }}
            >
              {menuOpen
                ? <X className="h-5 w-5" style={{ color: 'var(--color-brand-text)' }} />
                : <Menu className="h-5 w-5" style={{ color: 'var(--color-brand-text)' }} />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            borderTop: '1px solid var(--color-brand-border)',
            padding: '12px 24px 16px',
            display: 'flex', flexDirection: 'column', gap: '4px',
            background: 'white',
          }}
        >
          <Link to="/browse" onClick={() => setMenuOpen(false)} style={{ ...navLink, display: 'block' }}>Browse</Link>
          {currentUser ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} style={{ ...navLink, display: 'block' }}>Dashboard</Link>
              <div style={{ borderTop: '1px solid var(--color-brand-border)', margin: '8px 0' }} />
              <Link to="/add" onClick={() => setMenuOpen(false)} className="ui-btn-primary" style={{ padding: '10px 16px', fontSize: '0.9rem' }}>
                + List medicine
              </Link>
              <Link to="/ngos" onClick={() => setMenuOpen(false)} style={{ ...navLink, display: 'block', padding: '10px 16px', fontSize: '0.9rem' }}>
                NGOs
              </Link>
            </>
          ) : (
            <>
              <div style={{ borderTop: '1px solid var(--color-brand-border)', margin: '8px 0' }} />
              <Link to="/login" onClick={() => setMenuOpen(false)} className="ui-btn-secondary" style={{ padding: '10px 16px', fontSize: '0.9rem' }}>
                Log in
              </Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)} className="ui-btn-primary" style={{ padding: '10px 16px', fontSize: '0.9rem' }}>
                Sign up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
