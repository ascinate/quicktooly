import React, { useState, useEffect, useCallback } from 'react';
import { Copy, RefreshCw, ShieldCheck, ShieldAlert } from 'lucide-react';

const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = useCallback(() => {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let allowedChars = '';
    if (includeUppercase) allowedChars += uppercaseChars;
    if (includeLowercase) allowedChars += lowercaseChars;
    if (includeNumbers) allowedChars += numberChars;
    if (includeSymbols) allowedChars += symbolChars;

    if (allowedChars === '') {
      setPassword('');
      return;
    }

    let newPassword = '';
    // Ensure crypto quality randomness if available
    if (window.crypto && window.crypto.getRandomValues) {
      const array = new Uint32Array(length);
      window.crypto.getRandomValues(array);
      for (let i = 0; i < length; i++) {
        newPassword += allowedChars[array[i] % allowedChars.length];
      }
    } else {
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        newPassword += allowedChars[randomIndex];
      }
    }

    setPassword(newPassword);
    setCopied(false);
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const copyToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const getStrength = () => {
    let score = 0;
    if (length >= 12) score += 1;
    if (length >= 16) score += 1;
    if (includeUppercase) score += 1;
    if (includeLowercase) score += 1;
    if (includeNumbers) score += 1;
    if (includeSymbols) score += 1;

    if (score >= 5) return { label: 'Strong', color: '#10b981', icon: <ShieldCheck size={18} color="#10b981" /> };
    if (score >= 3) return { label: 'Medium', color: '#f59e0b', icon: <ShieldAlert size={18} color="#f59e0b" /> };
    return { label: 'Weak', color: '#ef4444', icon: <ShieldAlert size={18} color="#ef4444" /> };
  };

  const strength = getStrength();

  return (
    <div className="tool-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
      
      {/* Password Display */}
      <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', position: 'relative' }}>
        <div 
          style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: password ? 'var(--text-primary)' : 'var(--text-muted)',
            wordBreak: 'break-all',
            textAlign: 'center',
            marginBottom: '1.5rem',
            minHeight: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'monospace'
          }}
        >
          {password || 'Select options to generate'}
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2" style={{ color: strength.color, fontWeight: 500, fontSize: '0.9rem' }}>
            {password && strength.icon}
            {password && strength.label}
          </div>
          
          <div className="flex gap-2">
            <button 
              className="btn btn-secondary" 
              onClick={generatePassword}
              title="Generate New Password"
              style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)' }}
            >
              <RefreshCw size={20} />
            </button>
            <button 
              className="btn btn-primary flex items-center gap-2" 
              onClick={copyToClipboard}
              disabled={!password}
            >
              <Copy size={18} /> {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
        <h3 className="mb-4">Generator Settings</h3>
        
        <div className="form-group mb-6">
          <div className="flex justify-between mb-2">
            <label className="form-label mb-0">Password Length</label>
            <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{length}</span>
          </div>
          <input 
            type="range" 
            min="6" 
            max="128" 
            value={length} 
            onChange={(e) => setLength(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={includeUppercase} 
              onChange={() => setIncludeUppercase(!includeUppercase)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-primary)' }}
            />
            <span>Uppercase (A-Z)</span>
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={includeLowercase} 
              onChange={() => setIncludeLowercase(!includeLowercase)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-primary)' }}
            />
            <span>Lowercase (a-z)</span>
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={includeNumbers} 
              onChange={() => setIncludeNumbers(!includeNumbers)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-primary)' }}
            />
            <span>Numbers (0-9)</span>
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={includeSymbols} 
              onChange={() => setIncludeSymbols(!includeSymbols)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-primary)' }}
            />
            <span>Symbols (!@#$...)</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default PasswordGenerator;
