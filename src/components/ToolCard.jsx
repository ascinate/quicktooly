import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Image as ImageIcon, QrCode, Percent, CreditCard, ArrowRight } from 'lucide-react';

const getIcon = (slug) => {
  switch (slug) {
    case 'age-calculator': return <Calculator size={24} className="text-accent-primary" />;
    case 'emi-calculator': return <CreditCard size={24} className="text-accent-secondary" />;
    case 'percentage-calculator': return <Percent size={24} className="text-accent-tertiary" />;
    case 'image-compressor': return <ImageIcon size={24} className="text-accent-primary" />;
    case 'qr-code-generator': return <QrCode size={24} className="text-accent-secondary" />;
    default: return <Calculator size={24} className="text-accent-primary" />;
  }
};

const ToolCard = ({ tool }) => {
  return (
    <Link to={`/tool/${tool.slug}`} className="glass-card flex" style={{ flexDirection: 'column', padding: '1.5rem', textDecoration: 'none' }}>
      <div className="flex items-center justify-between mb-4">
        <div style={{ 
          background: 'var(--glass-bg)', 
          padding: '0.75rem', 
          borderRadius: 'var(--radius-md)',
          display: 'inline-flex'
        }}>
          {getIcon(tool.slug)}
        </div>
        <span style={{ 
          fontSize: '0.75rem', 
          fontWeight: 600, 
          padding: '0.25rem 0.75rem', 
          borderRadius: 'var(--radius-full)', 
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          color: 'var(--accent-primary)',
          textTransform: 'uppercase'
        }}>
          {tool.category}
        </span>
      </div>
      
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{tool.name}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>
        {tool.description || `Use our free ${tool.name} online tool.`}
      </p>
      
      <div className="flex items-center gap-2" style={{ color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 600 }}>
        Open Tool <ArrowRight size={16} />
      </div>
    </Link>
  );
};

export default ToolCard;
