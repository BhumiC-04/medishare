import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartPulse, MapPin, ShieldCheck, ArrowRight, Package } from 'lucide-react';
import { dbService } from '../services/db';
import Mascot from '../components/Mascot';

export default function Home() {
  const [totalMedicines, setTotalMedicines] = useState(0);
  const [fulfilledRequests, setFulfilledRequests] = useState(0);
  const navigate = useNavigate();
  const howItWorksRef = useRef(null);

  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: 'smooth' });
  };



  useEffect(() => {
    async function loadStats() {
      try {
        const meds = await dbService.getTotalMedicinesCount();
        const fulfilled = await dbService.getFulfilledRequestsCount();
        setTotalMedicines(meds || 0);
        setFulfilledRequests(fulfilled || 0);
      } catch (err) {
        console.error("Failed to load stats", err);
      }
    }
    loadStats();
  }, []);




  return (
    <div style={{ background: 'var(--color-brand-bg)', minHeight: '100vh', overflow: 'hidden' }}>

      {/* ===== HERO ===== */}
      <section style={{ background: 'var(--color-brand-bg)', padding: '60px 24px 70px', borderBottom: '1px solid var(--color-brand-border)', position: 'relative' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>

          {/* Mascot 1: Hero bottom left */}
          <div className="hidden lg:block" style={{ position: 'absolute', bottom: '20px', left: '0', zIndex: 40, textAlign: 'left' }}>
            <Mascot variant="wave" message="Hey! I'm Medi 👋 Got medicines you don't need? Someone nearby might!" buttonText="Show me how →" buttonAction={scrollToHowItWorks} />
          </div>

          {/* Mascot 1.5: Hero top right */}
          <div className="hidden lg:block" style={{ position: 'absolute', top: '0px', right: '0', zIndex: 40, textAlign: 'right' }}>
            <Mascot variant="thumbsUp" message="Join thousands of others making a real impact in your city!" />
          </div>

          {/* Decorative Sparkle SVG */}
          <div style={{ position: 'absolute', top: '-20px', left: '10%', opacity: 0.6, pointerEvents: 'none' }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 0C16 8.83656 23.1634 16 32 16C23.1634 16 16 23.1634 16 32C16 23.1634 8.83656 16 0 16C8.83656 16 16 8.83656 16 0Z" fill="var(--color-brand-terracotta)" opacity="0.3"/>
            </svg>
          </div>
          <div style={{ position: 'absolute', bottom: '40px', right: '5%', opacity: 0.6, pointerEvents: 'none' }}>
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 0C16 8.83656 23.1634 16 32 16C23.1634 16 16 23.1634 16 32C16 23.1634 8.83656 16 0 16C8.83656 16 16 8.83656 16 0Z" fill="var(--color-brand-accent)" opacity="0.2"/>
            </svg>
          </div>

          {/* Pill label */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--color-brand-accent-light)',
              color: 'var(--color-brand-accent)',
              fontSize: '0.85rem',
              fontWeight: 600,
              padding: '6px 16px',
              borderRadius: '9999px',
              marginBottom: '32px',
              letterSpacing: '0.02em',
              border: '1px solid rgba(61,90,61,0.1)'
            }}
          >
            <HeartPulse className="h-4 w-4" />
            Free community medicine sharing
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 800,
              color: 'var(--color-brand-text)',
              lineHeight: 1.05,
              marginBottom: '24px',
              letterSpacing: '-0.03em',
              maxWidth: '800px'
            }}
          >
            Share medicine.
            <br />
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <span style={{ position: 'relative', zIndex: 1, color: 'var(--color-brand-text)' }}>Save lives.</span>
              <svg style={{ position: 'absolute', bottom: '-4px', left: '-5%', width: '110%', height: '14px', zIndex: 0, pointerEvents: 'none' }} viewBox="0 0 200 20" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 14.5C45.5 -2.5 131.5 5 198 12.5" stroke="var(--color-brand-terracotta)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </h1>

          <p
            style={{
              fontSize: '1.2rem',
              color: 'var(--color-brand-text-muted)',
              maxWidth: '600px',
              margin: '0 auto 48px',
              lineHeight: 1.6,
              fontWeight: 400,
            }}
          >
            Millions of medicines go to waste every year while people struggle to afford them.
            MediShare connects donors with those in need — locally and safely.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '80px', position: 'relative' }}>
            <Link to="/signup" className="ui-btn-primary" style={{ padding: '16px 36px', fontSize: '1rem' }}>
              Get started <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/browse" className="ui-btn-secondary" style={{ padding: '16px 36px', fontSize: '1rem' }}>
              Browse medicines
            </Link>
          </div>

          {/* ===== IMPACT COUNTER ===== */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap', position: 'relative', zIndex: 10 }}>
            <div className="ui-card" style={{ padding: '32px 40px', minWidth: '260px', background: 'white' }}>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--color-brand-accent)', lineHeight: 1.1, marginBottom: '8px' }}>
                {totalMedicines}
              </div>
              <div style={{ fontSize: '1rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>
                medicines listed
              </div>
            </div>
            <div className="ui-card" style={{ padding: '32px 40px', minWidth: '260px', background: 'white' }}>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--color-brand-terracotta)', lineHeight: 1.1, marginBottom: '8px' }}>
                {fulfilledRequests}
              </div>
              <div style={{ fontSize: '1rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>
                requests fulfilled
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES / HOW IT WORKS ===== */}
      <section ref={howItWorksRef} style={{ padding: '100px 24px', background: 'var(--color-brand-bg)', position: 'relative' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          
          {/* Mascot 2: Pointing at Step 1 (top left corner of section) */}
          <div className="hidden lg:block" style={{ position: 'absolute', top: '-130px', left: '-40px', zIndex: 40, textAlign: 'left' }}>
            <Mascot variant="point" message="Start here — listing a medicine takes less than 2 minutes!" />
          </div>

          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '16px' }}>
              How it works
            </h2>
            <p style={{ color: 'var(--color-brand-text-muted)', fontSize: '1.1rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.6 }}>
              A simple three-step process to connect medicine donors with people who need them.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {[
              {
                step: '1',
                title: 'List a medicine',
                desc: 'Donor lists unused, unexpired medicine safely',
                color: 'var(--color-brand-accent-light)',
                iconColor: 'var(--color-brand-accent)',
              },
              {
                step: '2',
                title: 'Get discovered',
                desc: 'Nearby requesters browse and request it',
                color: '#E8EFF5',
                iconColor: '#366180',
              },
              {
                step: '3',
                title: 'Hand it over',
                desc: 'Donor approves, hands it over, marks fulfilled',
                color: '#FAEDE1',
                iconColor: 'var(--color-brand-terracotta)',
              },
            ].map(({ step, title, desc, color, iconColor }) => (
              <div
                key={step}
                className="ui-card"
                style={{ padding: '40px 32px', display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: color,
                      color: iconColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      fontFamily: 'Bricolage Grotesque, sans-serif'
                    }}
                  >
                    {step}
                  </div>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-brand-text)', lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-brand-text-muted)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* Testimonials */}
<section style={{ background: 'white', padding: '100px 24px', borderTop: '1px solid var(--color-brand-border)', position: 'relative' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
    
    {/* Mascot 3: Feature Highlight / Stand (top right corner of section) */}
    <div className="hidden lg:block" style={{ position: 'absolute', top: '-40px', right: '-240px', zIndex: 40, textAlign: 'right' }}>
      <Mascot variant="stand" message="Every request is tracked — you're always in control 🛡️" />
    </div>

    <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '48px' }}>What people are saying</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
      <div className="ui-card" style={{ padding: '32px' }}>
        <p style={{ fontSize: '1.05rem', color: 'var(--color-brand-text)', lineHeight: 1.6, fontStyle: 'italic' }}>
          “MediShare helped us get insulin to a family who couldn't afford it. Something this simple shouldn't be this rare.”
        </p>
        <p style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>Priya, NGO volunteer</p>
      </div>
      <div className="ui-card" style={{ padding: '32px' }}>
        <p style={{ fontSize: '1.05rem', color: 'var(--color-brand-text)', lineHeight: 1.6, fontStyle: 'italic' }}>
          “I had a full bottle of antibiotics just sitting in my cabinet. Someone nearby actually needed them.”
        </p>
        <p style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>Rohan, Donor</p>
      </div>
      <div className="ui-card" style={{ padding: '32px' }}>
        <p style={{ fontSize: '1.05rem', color: 'var(--color-brand-text)', lineHeight: 1.6, fontStyle: 'italic' }}>
          “Finding affordable medicine used to mean calling a dozen pharmacies. Now I just check MediShare.”
        </p>
        <p style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--color-brand-text-muted)', fontWeight: 600 }}>Anita, Requester</p>
      </div>
    </div>
  </div>
</section>

      {/* ===== CTA STRIP ===== */}
      <section style={{ background: 'var(--color-brand-bg)', borderTop: '1px solid var(--color-brand-border)', padding: '60px 24px', textAlign: 'center', position: 'relative', overflow: 'visible' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          
          {/* Mascot 4: Thumbs Up */}
          <div className="hidden lg:block" style={{ position: 'absolute', top: '-40px', right: '0', zIndex: 40, textAlign: 'right' }}>
            <Mascot variant="thumbsUp" message="Ready to make a difference? It's completely free!" buttonText="Get started" buttonAction={() => navigate('/signup')} />
          </div>
          
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-brand-text)', marginBottom: '16px' }}>
            Ready to make a difference?
          </h2>
          <p style={{ color: 'var(--color-brand-text-muted)', marginBottom: '40px', fontSize: '1.1rem' }}>
            Join hundreds of donors helping their local communities.
          </p>
        <Link to="/signup" className="ui-btn-terracotta" style={{ padding: '16px 36px', fontSize: '1.05rem' }}>
          Create a free account
        </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
        <footer style={{ background: 'white', borderTop: '1px solid var(--color-brand-border)', padding: '40px 24px', textAlign: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HeartPulse className="h-5 w-5" style={{ color: 'var(--color-brand-accent)' }} />
              <span style={{ fontWeight: 800, color: 'var(--color-brand-text)', fontSize: '1.1rem', fontFamily: 'Bricolage Grotesque, sans-serif' }}>MediShare</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-brand-text-muted)', margin: 0 }}>Share medicine. Save lives.</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-brand-border-dark)', margin: 0 }}>Made for Hack Devengers 1.0</p>
            <div style={{ display: 'flex', gap: '24px', marginTop: '16px' }}>
              <Link to="/browse" style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>Browse</Link>
              <Link to="/dashboard" style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>Dashboard</Link>
              <Link to="/profile" style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>Profile</Link>
              <a href="mailto:contact@medishare.app" style={{ color: 'var(--color-brand-text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>contact@medishare.app</a>
            </div>
          </div>
        </footer>

    </div>
  );
}
