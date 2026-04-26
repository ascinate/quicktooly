import React, { useState, useEffect } from 'react';
import { Type, AlignLeft, Scissors } from 'lucide-react';

const WordCounter = () => {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    words: 0,
    chars: 0,
    charsNoSpaces: 0,
    sentences: 0,
    paragraphs: 0
  });

  useEffect(() => {
    const trimmedText = text.trim();
    
    // Characters
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s+/g, '').length;
    
    // Words
    const words = trimmedText === '' ? 0 : trimmedText.split(/\s+/).length;
    
    // Sentences
    const sentences = trimmedText === '' ? 0 : trimmedText.split(/[.!?]+/).filter(Boolean).length;
    
    // Paragraphs
    const paragraphs = trimmedText === '' ? 0 : trimmedText.split(/\n+/).filter(Boolean).length;

    setStats({ words, chars, charsNoSpaces, sentences, paragraphs });
  }, [text]);

  const handleClear = () => {
    setText('');
  };

  return (
    <div className="tool-layout">
      {/* Input Area */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="flex items-center gap-2"><Type size={20} /> Input Text</h3>
          {text && (
            <button 
              onClick={handleClear}
              style={{ color: 'var(--accent-tertiary)', fontSize: '0.9rem', display: 'flex', itemsCenter: 'center', gap: '0.25rem' }}
            >
              <Scissors size={14} /> Clear
            </button>
          )}
        </div>
        
        <textarea 
          className="form-input" 
          placeholder="Start typing or paste your text here..." 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          style={{ 
            flex: 1, 
            minHeight: '300px', 
            resize: 'vertical',
            fontFamily: 'inherit',
            lineHeight: '1.6'
          }}
        />
      </div>

      {/* Stats Display */}
      <div className="flex flex-col">
        <h3 className="mb-4 flex items-center gap-2"><AlignLeft size={20} /> Real-time Statistics</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Words</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{stats.words}</div>
          </div>
          
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Characters</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{stats.chars}</div>
          </div>
          
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Sentences</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{stats.sentences}</div>
          </div>
          
          <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Paragraphs</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{stats.paragraphs}</div>
          </div>
        </div>

        <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', marginTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Characters (no spaces)</span>
          <span style={{ fontWeight: 600 }}>{stats.charsNoSpaces}</span>
        </div>
      </div>
    </div>
  );
};

export default WordCounter;
