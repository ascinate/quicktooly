import React, { useState } from 'react';

const GSTCalculator = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('18');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);

  const predefinedRates = [5, 12, 18, 28];

  const calculateGST = () => {
    const baseVal = parseFloat(amount);
    const rateVal = parseFloat(rate);

    if (isNaN(baseVal) || isNaN(rateVal) || baseVal <= 0 || rateVal < 0) {
      setResult(null);
      return;
    }

    let gstAmount = 0;
    let netAmount = 0;
    let originalAmount = 0;

    if (operation === 'add') {
      originalAmount = baseVal;
      gstAmount = baseVal * (rateVal / 100);
      netAmount = baseVal + gstAmount;
    } else {
      netAmount = baseVal;
      originalAmount = baseVal / (1 + (rateVal / 100));
      gstAmount = baseVal - originalAmount;
    }

    setResult({
      originalAmount: originalAmount.toFixed(2),
      gstAmount: gstAmount.toFixed(2),
      netAmount: netAmount.toFixed(2)
    });
  };

  return (
    <div className="tool-layout">
      <div>
        <h3 className="mb-4">GST Details</h3>
        
        <div className="form-group">
          <label className="form-label">Operation</label>
          <div className="flex gap-2">
            <button 
              className={`btn ${operation === 'add' ? 'btn-primary' : 'btn-secondary'}`} 
              style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)' }}
              onClick={() => { setOperation('add'); setResult(null); }}
            >
              Add GST
            </button>
            <button 
              className={`btn ${operation === 'remove' ? 'btn-primary' : 'btn-secondary'}`} 
              style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-md)' }}
              onClick={() => { setOperation('remove'); setResult(null); }}
            >
              Remove GST
            </button>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">{operation === 'add' ? 'Base Amount ($)' : 'Net Amount ($)'}</label>
          <input 
            type="number" 
            className="form-input" 
            placeholder="e.g. 1000" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">GST Rate (%)</label>
          <div className="flex gap-2 mb-2">
            {predefinedRates.map(r => (
              <button 
                key={r}
                onClick={() => setRate(r.toString())}
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  borderRadius: 'var(--radius-sm)',
                  background: parseFloat(rate) === r ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                  color: parseFloat(rate) === r ? 'white' : 'var(--text-secondary)',
                  border: `1px solid ${parseFloat(rate) === r ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                  transition: 'all 0.2s ease'
                }}
              >
                {r}%
              </button>
            ))}
          </div>
          <input 
            type="number" 
            className="form-input" 
            placeholder="Custom Rate" 
            value={rate} 
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" onClick={calculateGST} style={{ width: '100%', marginTop: '1rem' }}>
          Calculate
        </button>
      </div>

      <div className="flex justify-center items-center">
        {result ? (
          <div style={{ width: '100%' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Net Amount</div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
                ${result.netAmount}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Original Amount</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>${result.originalAmount}</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Total GST</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--accent-tertiary)' }}>${result.gstAmount}</div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', width: '100%', padding: '2rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-color)' }}>
            Enter amount and rate to calculate GST.
          </div>
        )}
      </div>
    </div>
  );
};

export default GSTCalculator;
