import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', marginTop: '4rem', padding: '3rem 0' }}>
      <div className="container grid grid-cols-1 grid-cols-md-3" style={{ gap: '2rem' }}>
        <div>
          <Link to="/" className="flex items-center gap-2 mb-2">
            <Zap size={20} color="var(--accent-primary)" />
            <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>QuickyTool</span>
          </Link>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            A comprehensive suite of free online tools designed to make your daily tasks faster and easier.
          </p>
        </div>
        <div>
          <h4 className="mb-2" style={{ color: 'var(--text-primary)' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li className="mb-1"><Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Home</Link></li>
            <li className="mb-1"><a href="#tools" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>All Tools</a></li>
            <li className="mb-1"><a href="#faq" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2" style={{ color: 'var(--text-primary)' }}>Legal</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li className="mb-1"><Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Privacy Policy</Link></li>
            <li className="mb-1"><Link to="/" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mt-4" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        &copy; {new Date().getFullYear()} QuickyTool. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
