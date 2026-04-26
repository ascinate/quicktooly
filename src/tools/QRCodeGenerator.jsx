import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download } from 'lucide-react';

const QRCodeGenerator = () => {
  const [text, setText] = useState('');
  const [color, setColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const qrRef = useRef();

  const downloadQR = () => {
    const svg = qrRef.current.querySelector('svg');
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      
      const downloadLink = document.createElement('a');
      downloadLink.download = `qrcode_${Date.now()}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="grid grid-cols-1 grid-cols-md-2 gap-6">
      <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
        <h3 className="mb-4">QR Code Details</h3>
        <div className="form-group">
          <label className="form-label">Enter Text or URL</label>
          <textarea 
            className="form-input" 
            rows="4" 
            placeholder="e.g. https://example.com" 
            value={text} 
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="form-group mb-0">
            <label className="form-label">QR Color</label>
            <div className="flex items-center gap-2">
              <input 
                type="color" 
                value={color} 
                onChange={(e) => setColor(e.target.value)}
                style={{ width: '40px', height: '40px', padding: '0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              />
              <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{color}</span>
            </div>
          </div>
          <div className="form-group mb-0">
            <label className="form-label">Background</label>
            <div className="flex items-center gap-2">
              <input 
                type="color" 
                value={bgColor} 
                onChange={(e) => setBgColor(e.target.value)}
                style={{ width: '40px', height: '40px', padding: '0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              />
              <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{bgColor}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div 
          ref={qrRef} 
          style={{ 
            background: 'white', 
            padding: '1rem', 
            borderRadius: 'var(--radius-md)', 
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          <QRCodeSVG 
            value={text || 'https://quickytool.com'} 
            size={200}
            fgColor={color}
            bgColor={bgColor}
            level="H"
          />
        </div>
        
        <button 
          className="btn btn-primary" 
          onClick={downloadQR} 
          disabled={!text}
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          <Download size={18} /> Download PNG
        </button>
      </div>
    </div>
  );
};

export default QRCodeGenerator;
