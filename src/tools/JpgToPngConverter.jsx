import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, FileImage } from 'lucide-react';

const JpgToPngConverter = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [pngDataUrl, setPngDataUrl] = useState(null);
  const [isConverting, setIsConverting] = useState(false);
  const canvasRef = useRef(null);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      if (uploadedFile.type !== 'image/jpeg' && uploadedFile.type !== 'image/jpg') {
        alert('Please upload a JPG or JPEG image.');
        return;
      }
      setFile(uploadedFile);
      setPreviewUrl(URL.createObjectURL(uploadedFile));
      setPngDataUrl(null);
    }
  };

  const handleConvert = () => {
    if (!file || !previewUrl) return;
    
    setIsConverting(true);
    
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = canvasRef.current;
      canvas.width = img.width;
      canvas.height = img.height;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      try {
        const dataUrl = canvas.toDataURL('image/png');
        setPngDataUrl(dataUrl);
      } catch (err) {
        console.error("Conversion error", err);
        alert("Failed to convert image.");
      } finally {
        setIsConverting(false);
      }
    };
    img.src = previewUrl;
  };

  const resetTool = () => {
    setFile(null);
    setPreviewUrl(null);
    setPngDataUrl(null);
  };

  const getOriginalNameWithoutExt = () => {
    if (!file) return 'image';
    const lastDot = file.name.lastIndexOf('.');
    return lastDot !== -1 ? file.name.substring(0, lastDot) : file.name;
  };

  return (
    <div>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      
      {!file ? (
        <div style={{ 
          border: '2px dashed var(--border-color)', 
          borderRadius: 'var(--radius-lg)', 
          padding: '4rem 2rem', 
          textAlign: 'center',
          background: 'var(--bg-secondary)',
          cursor: 'pointer',
          position: 'relative'
        }}>
          <input 
            type="file" 
            accept="image/jpeg, image/jpg" 
            onChange={handleFileUpload}
            style={{ 
              position: 'absolute', 
              top: 0, left: 0, width: '100%', height: '100%', 
              opacity: 0, cursor: 'pointer' 
            }}
          />
          <div style={{ display: 'inline-flex', background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <Upload size={32} color="var(--accent-primary)" />
          </div>
          <h3 style={{ marginBottom: '0.5rem' }}>Upload JPG Image</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Click or drag and drop a .jpg file here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 grid-cols-md-2 gap-6">
          {/* Original */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="flex items-center gap-2"><FileImage size={18} /> Original JPG</h4>
            </div>
            <div style={{ background: 'black', borderRadius: 'var(--radius-md)', padding: '0.5rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
              <img src={previewUrl} alt="Original" style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }} />
            </div>
            
            {!pngDataUrl && (
              <button 
                className="btn btn-primary" 
                onClick={handleConvert} 
                disabled={isConverting}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                {isConverting ? <RefreshCw size={18} className="animate-spin" /> : <RefreshCw size={18} />}
                {isConverting ? 'Converting...' : 'Convert to PNG'}
              </button>
            )}
            
            <button 
              className="btn btn-secondary mt-2" 
              onClick={resetTool} 
              style={{ width: '100%', marginTop: pngDataUrl ? 0 : '1rem' }}
            >
              Upload New Image
            </button>
          </div>

          {/* Converted */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="flex items-center gap-2" style={{ color: pngDataUrl ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                <FileImage size={18} /> Converted PNG
              </h4>
            </div>
            
            {pngDataUrl ? (
              <>
                <div style={{ flex: 1, background: 'black', borderRadius: 'var(--radius-md)', padding: '0.5rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
                  <img src={pngDataUrl} alt="Converted PNG" style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }} />
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <a 
                    href={pngDataUrl} 
                    download={`${getOriginalNameWithoutExt()}.png`}
                    className="btn btn-primary" 
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}
                  >
                    <Download size={18} /> Download PNG
                  </a>
                </div>
              </>
            ) : (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                <p style={{ color: 'var(--text-muted)' }}>Click Convert to see the result here.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default JpgToPngConverter;
