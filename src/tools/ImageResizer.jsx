import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Maximize2, FileImage } from 'lucide-react';

const ImageResizer = () => {
  const [file, setFile] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [keepAspectRatio, setKeepAspectRatio] = useState(true);
  
  const [resizedDataUrl, setResizedDataUrl] = useState(null);
  
  const canvasRef = useRef(null);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      const url = URL.createObjectURL(uploadedFile);
      setPreviewUrl(url);
      setResizedDataUrl(null);
      
      const img = new Image();
      img.onload = () => {
        setOriginalImage(img);
        setWidth(img.width.toString());
        setHeight(img.height.toString());
      };
      img.src = url;
    }
  };

  const handleWidthChange = (e) => {
    const newWidth = e.target.value;
    setWidth(newWidth);
    
    if (keepAspectRatio && originalImage && newWidth) {
      const ratio = originalImage.height / originalImage.width;
      setHeight(Math.round(parseInt(newWidth) * ratio).toString());
    }
  };

  const handleHeightChange = (e) => {
    const newHeight = e.target.value;
    setHeight(newHeight);
    
    if (keepAspectRatio && originalImage && newHeight) {
      const ratio = originalImage.width / originalImage.height;
      setWidth(Math.round(parseInt(newHeight) * ratio).toString());
    }
  };

  const handleResize = () => {
    if (!originalImage || !width || !height) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const targetWidth = parseInt(width);
    const targetHeight = parseInt(height);
    
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    
    ctx.drawImage(originalImage, 0, 0, targetWidth, targetHeight);
    
    // Preserve format (jpg vs png)
    const mimeType = file?.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const dataUrl = canvas.toDataURL(mimeType, 0.9);
    
    setResizedDataUrl(dataUrl);
  };

  const resetTool = () => {
    setFile(null);
    setOriginalImage(null);
    setPreviewUrl(null);
    setResizedDataUrl(null);
    setWidth('');
    setHeight('');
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
            accept="image/*" 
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
          <h3 style={{ marginBottom: '0.5rem' }}>Upload Image to Resize</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Click or drag and drop an image file here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 grid-cols-md-2 gap-6">
          {/* Controls */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="flex items-center gap-2"><Maximize2 size={18} /> Resize Settings</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="form-group mb-0">
                <label className="form-label">Width (px)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={width} 
                  onChange={handleWidthChange}
                />
              </div>
              <div className="form-group mb-0">
                <label className="form-label">Height (px)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={height} 
                  onChange={handleHeightChange}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-2 mb-6" style={{ cursor: 'pointer' }} onClick={() => setKeepAspectRatio(!keepAspectRatio)}>
              <div style={{ 
                width: '18px', height: '18px', 
                border: `2px solid ${keepAspectRatio ? 'var(--accent-primary)' : 'var(--text-muted)'}`, 
                borderRadius: '4px',
                background: keepAspectRatio ? 'var(--accent-primary)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {keepAspectRatio && <div style={{ width: '8px', height: '8px', background: 'white', borderRadius: '2px' }} />}
              </div>
              <span style={{ color: 'var(--text-secondary)' }}>Keep Aspect Ratio</span>
            </div>

            <button 
              className="btn btn-primary" 
              onClick={handleResize} 
              style={{ width: '100%', marginBottom: '1rem' }}
            >
              Apply Resize
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={resetTool} 
              style={{ width: '100%' }}
            >
              Upload New Image
            </button>
          </div>

          {/* Preview */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="flex items-center gap-2" style={{ color: resizedDataUrl ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                <FileImage size={18} /> {resizedDataUrl ? 'Resized Preview' : 'Original Preview'}
              </h4>
              {originalImage && (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {resizedDataUrl ? `${width} × ${height}` : `${originalImage.width} × ${originalImage.height}`}
                </span>
              )}
            </div>
            
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'black', borderRadius: 'var(--radius-md)', padding: '0.5rem', marginBottom: '1.5rem', overflow: 'hidden', minHeight: '200px' }}>
              <img 
                src={resizedDataUrl || previewUrl} 
                alt="Preview" 
                style={{ maxWidth: '100%', maxHeight: '300px', objectFit: 'contain' }} 
              />
            </div>
            
            {resizedDataUrl && (
              <a 
                href={resizedDataUrl} 
                download={`resized_${file.name}`}
                className="btn btn-primary" 
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}
              >
                <Download size={18} /> Download Resized Image
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageResizer;
