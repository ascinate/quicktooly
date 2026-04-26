import React, { useEffect } from 'react';

const AdSensePlaceholder = ({ format = 'horizontal', className = '' }) => {
  // Setup dimensions based on ad format
  let width = '100%';
  let height = '90px'; // standard leaderboard height
  let text = 'Advertisement (Leaderboard)';
  let minHeight = '90px';

  if (format === 'rectangle') {
    width = '300px';
    height = '250px';
    text = 'Advertisement (Medium Rectangle)';
    minHeight = '250px';
  } else if (format === 'vertical') {
    width = '160px';
    height = '600px';
    text = 'Advertisement (Skyscraper)';
    minHeight = '600px';
  }

  // In a real scenario, you would initialize Google AdSense here
  // useEffect(() => {
  //   try {
  //     (window.adsbygoogle = window.adsbygoogle || []).push({});
  //   } catch (e) {
  //     console.error("AdSense Error: ", e);
  //   }
  // }, []);

  return (
    <div 
      className={`ad-container ${className}`} 
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        margin: '2rem 0',
      }}
    >
      <div 
        className="glass-card"
        style={{
          width: width,
          height: height,
          minHeight: minHeight,
          maxWidth: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-card)',
          border: '1px dashed var(--border-color)',
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          boxShadow: 'none', // Flat look for placeholder
        }}
      >
        {text}
        
        {/* Real AdSense code would go here instead of the text above:
        <ins className="adsbygoogle"
             style={{ display: 'block', width: '100%', height: '100%' }}
             data-ad-client="ca-pub-XXXXXXXXX"
             data-ad-slot="XXXXXXX"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
        */}
      </div>
    </div>
  );
};

export default AdSensePlaceholder;
