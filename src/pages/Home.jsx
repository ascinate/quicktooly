import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import ToolCard from '../components/ToolCard';
import AdSensePlaceholder from '../components/AdSensePlaceholder';
import { getAllTools } from '../services/toolService';

const Home = () => {
  const [tools, setTools] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const fetchTools = async () => {
      const data = await getAllTools();
      setTools(data);
      setLoading(false);
    };
    fetchTools();
  }, []);

  const categories = ['All', ...new Set(tools.map(tool => tool.category))];

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const faqs = [
    {
      question: "Are these tools really free to use?",
      answer: "Yes! All tools on QuickyTool are completely free to use with no hidden charges or subscriptions required."
    },
    {
      question: "Do I need to create an account?",
      answer: "No, you can use all our tools instantly without signing up or providing any personal information."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. All processing for tools like the Image Compressor and calculators happens directly in your browser. We don't store your files or data on our servers."
    }
  ];

  return (
    <div className="animate-fade-in">
      <Helmet>
        <title>QuickyTool | Free Online Utilities & Calculators</title>
        <meta name="description" content="Discover QuickyTool, a premium collection of free online tools including Age Calculator, EMI Calculator, Image Compressor, and QR Code Generator." />
        <meta name="keywords" content="online tools, free utilities, age calculator, emi calculator, image compressor, qr code generator, percentage calculator, quickytool, online calculators" />
      </Helmet>

      {/* Hero Section */}
      <section className="container text-center" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
          Simplify Your Tasks with <br />
          <span className="text-gradient">QuickyTool</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 3rem' }}>
          Access our premium collection of fast, reliable, and free online tools designed to boost your productivity.
        </p>

        <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
          <div className="flex items-center" style={{ 
            background: 'var(--bg-card)', 
            border: '1px solid var(--border-color)', 
            borderRadius: 'var(--radius-full)',
            padding: '0.5rem 1rem',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <Search color="var(--text-muted)" size={20} className="mr-2" />
            <input 
              type="text" 
              placeholder="Search for tools..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ 
                flex: 1, 
                background: 'transparent', 
                border: 'none', 
                color: 'var(--text-primary)',
                padding: '0.5rem',
                outline: 'none',
                fontSize: '1.05rem'
              }}
            />
          </div>
        </div>
      </section>

      {/* Ad Placement: Top Banner */}
      <div className="container px-4">
        <AdSensePlaceholder format="horizontal" />
      </div>

      {/* Categories & Tools Section */}
      <section id="tools" className="container" style={{ padding: '4rem 1.5rem' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontSize: '2rem' }}>Popular Tools</h2>
          <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  background: selectedCategory === cat ? 'var(--accent-primary)' : 'var(--bg-card)',
                  color: selectedCategory === cat ? 'white' : 'var(--text-secondary)',
                  border: `1px solid ${selectedCategory === cat ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center p-6" style={{ color: 'var(--text-muted)' }}>Loading tools...</div>
        ) : filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 grid-cols-md-2 grid-cols-lg-3">
            {filteredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center p-6" style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
            <p style={{ color: 'var(--text-muted)' }}>No tools found matching your search.</p>
          </div>
        )}
      </section>

      {/* SEO Content Section */}
      <section className="container" style={{ padding: '4rem 1.5rem' }}>
        <div className="glass-card" style={{ padding: '3rem', borderRadius: 'var(--radius-xl)' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Your All-in-One Utility Toolkit</h2>
          <div style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
            <p className="mb-2">
              Welcome to QuickyTool, the ultimate destination for everyday utilities and calculators. In today's fast-paced digital world, efficiency is key. We have curated a suite of premium tools designed to save you time and effort, whether you're a student, professional, or just someone looking to simplify daily tasks.
            </p>
            <p className="mb-2">
              Our platform features everything from essential financial tools like the EMI Calculator, which helps you plan your loans with precision, to utility tools like the Age Calculator for exact date tracking. For web developers and digital creators, our Image Compressor ensures your media is optimized without losing quality, while the QR Code Generator makes sharing links seamless and interactive.
            </p>
            <p>
              Why choose QuickyTool? We believe in providing high-quality, completely free tools with zero friction. There are no sign-ups required, and all processing is highly secure. Our tools are built with a focus on a premium user experience, ensuring that complex calculations and conversions are presented in an easy-to-understand, beautifully designed interface.
            </p>
          </div>
        </div>
      </section>

      {/* Ad Placement: Bottom Banner */}
      <div className="container px-4">
        <AdSensePlaceholder format="horizontal" />
      </div>

      {/* FAQ Section */}
      <section id="faq" className="container" style={{ padding: '4rem 1.5rem 6rem' }}>
        <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Frequently Asked Questions</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              style={{ 
                marginBottom: '1rem', 
                background: 'var(--bg-card)', 
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden'
              }}
            >
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="flex items-center justify-between"
                style={{ 
                  width: '100%', 
                  padding: '1.5rem', 
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  textAlign: 'left'
                }}
              >
                {faq.question}
                {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              <div 
                style={{ 
                  maxHeight: openFaq === index ? '500px' : '0', 
                  overflow: 'hidden', 
                  transition: 'max-height 0.3s ease-in-out',
                  padding: openFaq === index ? '0 1.5rem 1.5rem' : '0 1.5rem',
                  color: 'var(--text-secondary)'
                }}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
