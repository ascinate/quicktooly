import React, { useState } from 'react';

const EMICalculator = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [result, setResult] = useState(null);

  const calculateEMI = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 12 / 100;
    const n = parseFloat(tenure) * 12;

    if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || r <= 0 || n <= 0) {
      setResult(null);
      return;
    }

    const emi = p * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
    const totalAmount = emi * n;
    const totalInterest = totalAmount - p;

    setResult({
      emi: emi.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      totalInterest: totalInterest.toFixed(2)
    });
  };

  return (
    <div className="tool-layout">
      <div>
        <h3 className="mb-4">Loan Details</h3>
        <div className="form-group">
          <label className="form-label">Principal Amount ($)</label>
          <input 
            type="number" 
            className="form-input" 
            placeholder="e.g. 50000" 
            value={principal} 
            onChange={(e) => setPrincipal(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Annual Interest Rate (%)</label>
          <input 
            type="number" 
            className="form-input" 
            placeholder="e.g. 7.5" 
            value={rate} 
            onChange={(e) => setRate(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Loan Tenure (Years)</label>
          <input 
            type="number" 
            className="form-input" 
            placeholder="e.g. 5" 
            value={tenure} 
            onChange={(e) => setTenure(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={calculateEMI} style={{ width: '100%' }}>
          Calculate EMI
        </button>
      </div>

      <div className="flex justify-center items-center">
        {result ? (
          <div style={{ width: '100%' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Monthly EMI</div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
                ${result.emi}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Total Interest</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--accent-tertiary)' }}>${result.totalInterest}</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Total Payment</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>${result.totalAmount}</div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', width: '100%', padding: '2rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-color)' }}>
            Enter loan details to see your EMI breakdown.
          </div>
        )}
      </div>
    </div>
  );
};

export default EMICalculator;
