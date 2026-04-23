import React, { useState } from 'react';
import { CreditCard, ShieldCheck } from 'lucide-react';
import '../button.css';

const OnlinePayment = () => {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    method: 'credit-card',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Payment processed securely. Thank you!');
    setFormData({
      name: '',
      amount: '',
      method: 'credit-card',
      cardNumber: '',
      expiry: '',
      cvv: ''
    });
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-light)', minHeight: '100vh', padding: '4rem 0' }}>
      <div className="container">
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-blue)', marginBottom: '1rem', fontWeight: 'bold' }}>
              Online Payment
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Securely pay your hospital bills or advance deposits online.
            </p>
          </div>

          <div className="card" style={{ padding: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', marginBottom: '2.5rem', color: 'var(--success)' }}>
              <ShieldCheck size={28} />
              <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>100% Secure Payment Gateway</span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Patient / Payer Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="amount">Payment Amount (USD)</label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  className="form-control"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  placeholder="$ 0.00"
                  min="1"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="method"
                      value="credit-card"
                      checked={formData.method === 'credit-card'}
                      onChange={handleChange}
                    />
                    Credit/Debit Card
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="method"
                      value="net-banking"
                      checked={formData.method === 'net-banking'}
                      onChange={handleChange}
                    />
                    Net Banking
                  </label>
                </div>
              </div>

              {formData.method === 'credit-card' && (
                <div style={{ backgroundColor: 'var(--bg-light)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="cardNumber">Card Number</label>
                    <div style={{ position: 'relative' }}>
                      <CreditCard size={20} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem', color: 'var(--text-muted)' }} />
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        className="form-control"
                        style={{ paddingLeft: '3rem' }}
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required
                        placeholder="XXXX XXXX XXXX XXXX"
                      />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="expiry">Expiry Date</label>
                      <input
                        type="text"
                        id="expiry"
                        name="expiry"
                        className="form-control"
                        value={formData.expiry}
                        onChange={handleChange}
                        required
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="cvv">CVV</label>
                      <input
                        type="password"
                        id="cvv"
                        name="cvv"
                        className="form-control"
                        value={formData.cvv}
                        onChange={handleChange}
                        required
                        placeholder="123"
                        maxLength="4"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '2rem', fontSize: '1.1rem', padding: '1rem' }}>
                Pay Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnlinePayment;
