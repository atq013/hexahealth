import React, { useState } from 'react';
import './App.css';
import NotesDemo from './components/NotesDemo';

const features = [
  {
    title: 'Blockchain Verification',
    description:
      'Medical records are hashed and verified on-chain so providers can trust document integrity.',
  },
  {
    title: 'Role-Based Access',
    description:
      'Patients, providers, and admins each see only the data they are authorized to access.',
  },
  {
    title: 'Secure Audit Trail',
    description:
      'Every verification event is logged with timestamps for compliance and transparency.',
  },
  {
    title: 'Fast Provider Workflows',
    description:
      'Simple dashboards help care teams review records without slowing down daily operations.',
  },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="app">
      <header className="site-header">
        <div className="container site-header__inner">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">
              <img src="/images/download.webp" alt="" />
            </span>
            <div>
              <p className="brand__name">HexaHealth Verify</p>
              <p className="brand__tagline">Trusted healthcare record verification</p>
            </div>
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav
            id="primary-navigation"
            className={`site-nav${isMenuOpen ? ' site-nav--open' : ''}`}
            aria-label="Primary"
          >
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a href="#features" onClick={closeMenu}>
              Features
            </a>
            <a href="#demo" onClick={closeMenu}>
              API Demo
            </a>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__content">
              <p className="eyebrow">Healthcare platform product</p>
              <h1>Verify medical records with confidence</h1>
              <p className="hero__text">
                HexaHealth Verify helps hospitals, clinics, and patients confirm
                that medical documents are authentic, tamper-free, and ready for
                secure sharing across the care journey.
              </p>
              <div className="hero__actions">
                <a className="btn btn-primary" href="#demo">
                  Try Notes API
                </a>
                <a className="btn btn-secondary" href="#features">
                  View Features
                </a>
              </div>
            </div>

            <figure className="hero__image">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80"
                alt="Healthcare professional reviewing digital medical records"
              />
              <figcaption>Built for modern patient and provider teams</figcaption>
            </figure>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container about__grid">
            <div>
              <p className="eyebrow">Product overview</p>
              <h2>A simpler way to trust healthcare data</h2>
            </div>
            <p>
              Healthcare organizations handle sensitive records every day. HexaHealth
              Verify combines clean web experiences with secure backend APIs so teams
              can validate records, track access, and reduce manual verification work.
              This landing page demonstrates the product vision, while the Notes API
              section shows a lightweight backend pattern used across the platform.
            </p>
          </div>
        </section>

        <section id="features" className="features">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Key features</p>
              <h2>What makes HexaHealth Verify different</h2>
            </div>

            <div className="features__grid">
              {features.map((feature) => (
                <article key={feature.title} className="feature-card">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="demo-section">
          <div className="container">
            <NotesDemo />
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <p className="brand__name">HexaHealth Verify</p>
            <p className="site-footer__text">
              Secure healthcare record verification for growing care networks.
            </p>
          </div>

          <div>
            <h3>Contact</h3>
            <ul className="contact-list">
              <li>
                <span>Email</span>
                <a href="mailto:hello@hexahealth.com">hello@hexahealth.com</a>
              </li>
              <li>
                <span>Phone</span>
                <a href="tel:+15550102030">+1 (555) 010-2030</a>
              </li>
              <li>
                <span>Office</span>
                <p>1200 Market Street, San Francisco, CA</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="container site-footer__bottom">
          <p>© 2026 HexaHealth Verify. Assignment demo project.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
