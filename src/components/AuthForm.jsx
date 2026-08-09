import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { HeartPulse, MapPin } from 'lucide-react';

export default function AuthForm() {
  const [step, setStep] = useState('auth');
  const [userAuth, setUserAuth] = useState(null);
  const [city, setCity] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      setUserAuth(result.user);
      const docRef = doc(db, 'users', result.user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        toast.success('Welcome back!');
        navigate('/dashboard');
      } else {
        setStep('city');
      }
    } catch (err) {
      setError('Sign-in failed. Please try again.');
    }
    setLoading(false);
  };

  const handleCitySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await setDoc(doc(db, 'users', userAuth.uid), {
        uid: userAuth.uid,
        name: userAuth.displayName || 'User',
        email: userAuth.email || '',
        city,
        isVerifiedNGO: false,
        createdAt: new Date().toISOString(),
      });
      toast.success('Profile created!');
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to save profile. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--color-brand-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
      }}
    >
      <div style={{ width: '100%', maxWidth: '420px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div
            style={{
              width: '48px', height: '48px',
              background: 'var(--color-brand-accent)',
              borderRadius: '12px',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <HeartPulse className="h-6 w-6" style={{ color: 'white' }} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '6px' }}>
            {step === 'city' ? 'One more step' : 'Welcome to MediShare'}
          </h1>
          <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
            {step === 'city'
              ? 'Tell us your city so we can show you local medicines.'
              : 'Sign in to donate or request medicines in your community.'}
          </p>
        </div>

        {/* Card */}
        <div className="ui-card" style={{ padding: '32px' }}>
          {error && (
            <div
              style={{
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                borderRadius: '8px',
                padding: '10px 14px',
                marginBottom: '20px',
                color: 'var(--color-brand-error)',
                fontSize: '0.85rem',
                fontWeight: 500,
              }}
            >
              {error}
            </div>
          )}

          {step === 'auth' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                style={{
                  width: '100%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  padding: '12px 16px',
                  border: '1px solid var(--color-brand-border)',
                  borderRadius: '8px',
                  background: 'white',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-brand-text)',
                  transition: 'background 0.15s, box-shadow 0.15s',
                  opacity: loading ? 0.6 : 1,
                }}
                onMouseEnter={e => { if (!loading) e.currentTarget.style.background = 'var(--color-brand-bg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'white'; }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                {loading ? 'Signing in…' : 'Continue with Google'}
              </button>
            </div>
          )}

          {step === 'city' && (
            <form onSubmit={handleCitySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="ui-label">
                  <MapPin className="inline h-3 w-3 mr-1" /> Your city or pincode
                </label>
                <input
                  type="text"
                  required
                  className="ui-input"
                  placeholder="e.g. Mumbai or 400001"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="ui-btn-primary"
                style={{ padding: '12px', fontSize: '0.95rem', width: '100%' }}
              >
                {loading ? 'Saving…' : 'Complete setup'}
              </button>
            </form>
          )}
        </div>

        {step === 'auth' && (
          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.8rem', color: '#AAAAAA' }}>
            By continuing, you agree to our terms and privacy policy.
          </p>
        )}
      </div>
    </div>
  );
}
