import React, { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { Upload, Download, RefreshCw, FileImage } from 'lucide-react';

const ImageCompressor = () => {
  const [originalFile, setOriginalFile] = useState(null);
  const [compressedFile, setCompressedFile] = useState(null);
  const [originalPreview, setOriginalPreview] = useState(null);
  const [compressedPreview, setCompressedPreview] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [quality, setQuality] = useState(0.8);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setOriginalFile(file);
      setOriginalPreview(URL.createObjectURL(file));
      setCompressedFile(null);
      setCompressedPreview(null);
    }
  };

  const handleCompress = async () => {
    if (!originalFile) return;

    setIsCompressing(true);

    const options = {
      maxSizeMB: quality,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      fileType: originalFile.type,
    };

    try {
      const compressed = await imageCompression(originalFile, options);
      setCompressedFile(compressed);
      setCompressedPreview(URL.createObjectURL(compressed));
    } catch (error) {
      console.error("Compression error:", error);
      alert("Failed to compress image.");
    } finally {
      setIsCompressing(false);
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getDownloadName = () => {
    if (!originalFile || !compressedFile) return 'compressed_image.jpeg';
    
    // Determine the correct extension based on the actual MIME type of the compressed file
    let ext = 'jpeg';
    if (compressedFile.type === 'image/png') ext = 'png';
    else if (compressedFile.type === 'image/webp') ext = 'webp';
    else if (compressedFile.type === 'image/gif') ext = 'gif';
    else if (compressedFile.type === 'image/jpeg' || compressedFile.type === 'image/jpg') ext = 'jpg';
    
    // Create new filename with correct extension to prevent OS corruption errors
    const originalName = originalFile.name || 'image';
    const lastDotIndex = originalName.lastIndexOf('.');
    const nameWithoutExt = lastDotIndex !== -1 ? originalName.substring(0, lastDotIndex) : originalName;
    
    return `${nameWithoutExt}_compressed.${ext}`;
  };

  return (
    <div>
      {!originalFile ? (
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
            onChange={handleImageUpload}
            style={{ 
              position: 'absolute', 
              top: 0, left: 0, width: '100%', height: '100%', 
              opacity: 0, cursor: 'pointer' 
            }}
          />
          <div style={{ display: 'inline-flex', background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <Upload size={32} color="var(--accent-primary)" />
          </div>
          <h3 style={{ marginBottom: '0.5rem' }}>Upload Image to Compress</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Click or drag and drop an image file here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 grid-cols-md-2 gap-6">
          {/* Original */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="flex items-center gap-2"><FileImage size={18} /> Original</h4>
              <span style={{ color: 'var(--text-muted)' }}>{formatSize(originalFile.size)}</span>
            </div>
            <img src={originalPreview} alt="Original" style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-md)', maxHeight: '300px', objectFit: 'contain', background: 'black' }} />
          </div>

          {/* Compressed */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="flex items-center gap-2" style={{ color: 'var(--accent-primary)' }}><FileImage size={18} /> Compressed</h4>
              {compressedFile && (
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>
                  {formatSize(compressedFile.size)} 
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
                    (-{Math.round(((originalFile.size - compressedFile.size) / originalFile.size) * 100)}%)
                  </span>
                </span>
              )}
            </div>
            
            {compressedPreview ? (
              <>
                <img src={compressedPreview} alt="Compressed" style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-md)', maxHeight: '300px', objectFit: 'contain', background: 'black', marginBottom: '1.5rem' }} />
                <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem' }}>
                  <a 
                    href={compressedPreview} 
                    download={getDownloadName()}
                    className="btn btn-primary" 
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}
                  >
                    <Download size={18} /> Download
                  </a>
                  <button 
                    onClick={() => { setOriginalFile(null); setOriginalPreview(null); setCompressedFile(null); setCompressedPreview(null); }}
                    className="btn btn-secondary"
                  >
                    New Image
                  </button>
                </div>
              </>
            ) : (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <div className="form-group" style={{ width: '100%' }}>
                  <label className="form-label text-left">Compression Quality (Max File Size in MB)</label>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="5" 
                    step="0.1" 
                    value={quality} 
                    onChange={(e) => setQuality(parseFloat(e.target.value))}
                    style={{ width: '100%' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                    <span>0.1 MB (High Compression)</span>
                    <span>{quality} MB</span>
                    <span>5 MB (Low Compression)</span>
                  </div>
                </div>
                
                <button 
                  className="btn btn-primary mt-4" 
                  onClick={handleCompress} 
                  disabled={isCompressing}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  {isCompressing ? <RefreshCw size={18} className="animate-spin" /> : <RefreshCw size={18} />}
                  {isCompressing ? 'Compressing...' : 'Compress Image'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageCompressor;
