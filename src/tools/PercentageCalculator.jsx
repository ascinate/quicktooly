import React, { useState } from 'react';

const PercentageCalculator = () => {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [result1, setResult1] = useState(null);

  const [val3, setVal3] = useState('');
  const [val4, setVal4] = useState('');
  const [result2, setResult2] = useState(null);

  const calcWhatIsXPercentOfY = () => {
    const x = parseFloat(val1);
    const y = parseFloat(val2);
    if (!isNaN(x) && !isNaN(y)) {
      setResult1((x / 100) * y);
    } else {
      setResult1(null);
    }
  };

  const calcXIsWhatPercentOfY = () => {
    const x = parseFloat(val3);
    const y = parseFloat(val4);
    if (!isNaN(x) && !isNaN(y) && y !== 0) {
      setResult2((x / y) * 100);
    } else {
      setResult2(null);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Calculator 1 */}
      <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
        <h3 className="mb-4">What is X% of Y?</h3>
        <div className="flex items-center gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 500 }}>What is</span>
          <input 
            type="number" 
            className="form-input" 
            style={{ width: '100px', margin: 0 }} 
            value={val1}
            onChange={(e) => setVal1(e.target.value)}
          />
          <span style={{ fontWeight: 500 }}>% of</span>
          <input 
            type="number" 
            className="form-input" 
            style={{ width: '120px', margin: 0 }} 
            value={val2}
            onChange={(e) => setVal2(e.target.value)}
          />
          <span style={{ fontWeight: 500 }}>?</span>
        </div>
        <button className="btn btn-primary mb-4" onClick={calcWhatIsXPercentOfY}>Calculate</button>
        {result1 !== null && (
          <div style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', fontWeight: 'bold' }}>
            Result: {result1}
          </div>
        )}
      </div>

      {/* Calculator 2 */}
      <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
        <h3 className="mb-4">X is what percent of Y?</h3>
        <div className="flex items-center gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
          <input 
            type="number" 
            className="form-input" 
            style={{ width: '120px', margin: 0 }} 
            value={val3}
            onChange={(e) => setVal3(e.target.value)}
          />
          <span style={{ fontWeight: 500 }}>is what % of</span>
          <input 
            type="number" 
            className="form-input" 
            style={{ width: '120px', margin: 0 }} 
            value={val4}
            onChange={(e) => setVal4(e.target.value)}
          />
          <span style={{ fontWeight: 500 }}>?</span>
        </div>
        <button className="btn btn-primary mb-4" onClick={calcXIsWhatPercentOfY}>Calculate</button>
        {result2 !== null && (
          <div style={{ fontSize: '1.5rem', color: 'var(--accent-secondary)', fontWeight: 'bold' }}>
            Result: {result2.toFixed(2)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default PercentageCalculator;
