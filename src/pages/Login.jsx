import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../button.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login successful');
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-light)', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '2rem 0' }}>
      <div className="container">
        <div className="auth-container">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="text-center" style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Please enter your credentials to login.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>
            
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label className="form-label" htmlFor="password" style={{ marginBottom: 0 }}>Password</label>
                <a href="#" style={{ color: 'var(--primary-blue)', fontSize: '0.9rem', fontWeight: '500' }}>Forgot password?</a>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '2rem' }}>
              Login
            </button>
          </form>

          <div className="text-center" style={{ marginTop: '2rem', color: 'var(--text-muted)' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
