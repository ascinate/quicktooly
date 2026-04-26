import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar } from 'lucide-react';

const AgeCalculator = () => {
  const [dob, setDob] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculateAge = () => {
    if (!dob) {
      setError('Please select your Date of Birth.');
      setResult(null);
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    if (birthDate > today) {
      setError('Date of Birth cannot be in the future.');
      setResult(null);
      return;
    }

    setError('');
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setResult({ years, months, days });
  };

  return (
    <div className="tool-layout">
      <div>
        <h3 className="mb-4">Enter Date of Birth</h3>
        <div className="form-group">
          <label className="form-label">Date of Birth</label>
          <div style={{ position: 'relative', width: '100%' }}>
            <DatePicker 
              selected={dob}
              onChange={(date) => setDob(date)}
              className="form-input"
              maxDate={new Date()}
              placeholderText="Select your date of birth"
              dateFormat="MMMM d, yyyy"
              portalId="root"
              renderCustomHeader={({
                date,
                changeYear,
                changeMonth,
                decreaseMonth,
                increaseMonth,
                prevMonthButtonDisabled,
                nextMonthButtonDisabled,
              }) => {
                const years = Array.from({ length: 120 }, (_, i) => new Date().getFullYear() - i);
                const months = [
                  "January", "February", "March", "April", "May", "June",
                  "July", "August", "September", "October", "November", "December"
                ];
                return (
                  <div
                    style={{
                      margin: 10,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "0 0.5rem"
                    }}
                  >
                    <button 
                      onClick={decreaseMonth} 
                      disabled={prevMonthButtonDisabled} 
                      type="button" 
                      style={{ color: 'var(--text-primary)', padding: '0.2rem 0.5rem', background: 'var(--bg-primary)', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                    >
                      {"<"}
                    </button>
                    
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <select
                        value={date.getMonth()}
                        onChange={({ target: { value } }) => changeMonth(Number(value))}
                        className="react-datepicker__month-select"
                        style={{ padding: '0.2rem 0.5rem', borderRadius: '4px' }}
                      >
                        {months.map((month, index) => (
                          <option key={month} value={index}>
                            {month}
                          </option>
                        ))}
                      </select>

                      <select
                        value={date.getFullYear()}
                        onChange={({ target: { value } }) => changeYear(Number(value))}
                        className="react-datepicker__year-select"
                        style={{ padding: '0.2rem 0.5rem', borderRadius: '4px' }}
                      >
                        {years.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button 
                      onClick={increaseMonth} 
                      disabled={nextMonthButtonDisabled} 
                      type="button" 
                      style={{ color: 'var(--text-primary)', padding: '0.2rem 0.5rem', background: 'var(--bg-primary)', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                    >
                      {">"}
                    </button>
                  </div>
                );
              }}
            />
            <Calendar size={20} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>
        {error && <p style={{ color: 'var(--accent-tertiary)', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}
        <button className="btn btn-primary" onClick={calculateAge} style={{ width: '100%' }}>
          Calculate Age
        </button>
      </div>

      <div className="flex justify-center items-center">
        {result ? (
          <div className="text-center" style={{ width: '100%' }}>
            <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Your Exact Age is</h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem 1rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{result.years}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Years</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem 1rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{result.months}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Months</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem 1rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-tertiary)' }}>{result.days}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Days</div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', width: '100%', padding: '2rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-color)' }}>
            Enter your date of birth to see the result here.
          </div>
        )}
      </div>
    </div>
  );
};

export default AgeCalculator;
