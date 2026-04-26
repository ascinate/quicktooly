import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const Navbar = () => {
  return (
    <header style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container flex items-center justify-between" style={{ height: '70px' }}>
        <Link to="/" className="flex items-center gap-2">
          <div style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
            <Zap size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'Outfit, sans-serif' }}>QuickyTool</span>
        </Link>
        <nav className="flex gap-4">
          <Link to="/" style={{ fontWeight: 500 }} className="text-secondary hover:text-primary">Home</Link>
          <a href="#tools" style={{ fontWeight: 500 }} className="text-secondary hover:text-primary">Tools</a>
          <a href="#faq" style={{ fontWeight: 500 }} className="text-secondary hover:text-primary">FAQ</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
