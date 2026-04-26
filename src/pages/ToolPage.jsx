import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getToolBySlug } from '../services/toolService';
import { fallbackTools } from '../data/fallbackTools';
import { ArrowLeft } from 'lucide-react';
import AdSensePlaceholder from '../components/AdSensePlaceholder';

// Lazy loading tools (we will implement these next)
import AgeCalculator from '../tools/AgeCalculator';
import EMICalculator from '../tools/EMICalculator';
import PercentageCalculator from '../tools/PercentageCalculator';
import ImageCompressor from '../tools/ImageCompressor';
import QRCodeGenerator from '../tools/QRCodeGenerator';
import GSTCalculator from '../tools/GSTCalculator';
import ImageResizer from '../tools/ImageResizer';
import JpgToPngConverter from '../tools/JpgToPngConverter';
import WordCounter from '../tools/WordCounter';
import PasswordGenerator from '../tools/PasswordGenerator';

const ToolPage = () => {
  const { slug } = useParams();
  const [tool, setTool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTool = async () => {
      const data = await getToolBySlug(slug);
      setTool(data);
      setLoading(false);
    };
    fetchTool();
  }, [slug]);

  const renderToolComponent = () => {
    switch (slug) {
      case 'age-calculator': return <AgeCalculator />;
      case 'emi-calculator': return <EMICalculator />;
      case 'percentage-calculator': return <PercentageCalculator />;
      case 'image-compressor': return <ImageCompressor />;
      case 'qr-code-generator': return <QRCodeGenerator />;
      case 'gst-calculator': return <GSTCalculator />;
      case 'image-resizer': return <ImageResizer />;
      case 'jpg-to-png-converter': return <JpgToPngConverter />;
      case 'word-counter': return <WordCounter />;
      case 'password-generator': return <PasswordGenerator />;
      default: return <div className="text-center p-6 text-muted">Tool interface not found.</div>;
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>Loading tool...</div>;
  }

  if (!tool) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '1rem' }}>Tool Not Found</h1>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    );
  }

  // Internal links to other tools
  const otherTools = fallbackTools.filter(t => t.slug !== slug).slice(0, 3);

  return (
    <div className="animate-fade-in tool-container container">
      <Helmet>
        <title>{tool.name} - Free Online Tool | QuickyTool</title>
        <meta name="description" content={`Use our free online ${tool.name}. ${tool.description} Fast, secure, and easy to use.`} />
        <meta name="keywords" content={`${tool.name.toLowerCase()}, free ${tool.name.toLowerCase()}, online ${tool.name.toLowerCase()}, ${tool.category.toLowerCase()} tools, quickytool, web utility`} />
      </Helmet>

      <div className="mb-4">
        <Link to="/" className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', display: 'inline-flex' }}>
          <ArrowLeft size={16} /> Back to Tools
        </Link>
      </div>

      <div className="text-center mb-4">
        <span style={{ 
          fontSize: '0.75rem', 
          fontWeight: 600, 
          padding: '0.25rem 0.75rem', 
          borderRadius: 'var(--radius-full)', 
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          color: 'var(--accent-primary)',
          textTransform: 'uppercase',
          marginBottom: '1rem',
          display: 'inline-block'
        }}>
          {tool.category}
        </span>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{tool.name}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          {tool.description}
        </p>
      </div>

      <AdSensePlaceholder format="horizontal" />

      {/* Actual Tool UI Component */}
      <div className="glass-card mb-4" style={{ padding: '2rem' }}>
        {renderToolComponent()}
      </div>

      <AdSensePlaceholder format="horizontal" />

      {/* SEO Content & Information */}
      <div className="glass-card mb-4" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>About the {tool.name}</h2>
        <div style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <p className="mb-1">
            Our {tool.name} is a powerful, user-friendly utility designed to help you quickly and accurately perform related tasks directly in your web browser. Built with modern web technologies, it ensures fast execution without compromising your data privacy, as everything is processed locally on your device.
          </p>
          <p>
            Whether you are on a mobile phone, tablet, or desktop, the responsive design guarantees a seamless experience. We continuously update our toolset to provide the best performance and highest accuracy possible for our users.
          </p>
        </div>
      </div>

      {/* Internal Links */}
      <div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Explore Other Tools</h3>
        <div className="grid grid-cols-1 grid-cols-md-3">
          {otherTools.map(t => (
            <Link key={t.id} to={`/tool/${t.slug}`} className="glass-card" style={{ padding: '1rem', textDecoration: 'none', display: 'block' }}>
              <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{t.name}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t.category}</p>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ToolPage;
