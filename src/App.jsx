import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';


function Landing() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'flex-end', boxSizing: 'border-box' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', color: '#1D2226', margin: '0 0 10px 0', fontWeight: 'bold' }}>Welcome to PopX</h1>
        <p style={{ color: '#626262', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
        <button className="btn-primary" onClick={() => navigate('/register')}>
          Create Account
        </button>
        <button className="btn-secondary" onClick={() => navigate('/login')}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}


function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/profile'); // Route smoothly into profile page upon submission
  };

  return (
    <div style={{ padding: '40px 24px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '26px', color: '#1D2226', margin: '0 0 12px 0', fontWeight: 'bold' }}>
          Signin to your<br />PopX account
        </h2>
        <p style={{ color: '#626262', fontSize: '15px', margin: 0 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div className="input-container">
          <label>Email Address</label>
          <input type="email" placeholder="Enter email address" required />
        </div>

        <div className="input-container">
          <label>Password</label>
          <input type="password" placeholder="Enter password" required />
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '10px', backgroundColor: '#CBCBCB' }}>
          Login
        </button>
      </form>
    </div>
  );
}


function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '26px', color: '#1D2226', margin: '0 0 32px 0', fontWeight: 'bold' }}>
        Create your<br />PopX account
      </h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%', flexGrow: 1 }}>
        <div className="input-container">
          <label>Full Name<span style={{color:'red'}}>*</span></label>
          <input type="text" defaultValue="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Phone number<span style={{color:'red'}}>*</span></label>
          <input type="tel" defaultValue="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Email address<span style={{color:'red'}}>*</span></label>
          <input type="email" defaultValue="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Password<span style={{color:'red'}}>*</span></label>
          <input type="password" defaultValue="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Company name</label>
          <input type="text" defaultValue="Marry Doe" />
        </div>

        <div style={{ marginBottom: '40px' }}>
          <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#1D2226', fontWeight: 500 }}>
            Are you an Agency?<span style={{color:'red'}}>*</span>
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
              <input type="radio" name="agency" value="yes" defaultChecked style={{ accentColor: '#6C25FF', width: '18px', height: '18px' }} /> Yes
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
              <input type="radio" name="agency" value="no" style={{ accentColor: '#6C25FF', width: '18px', height: '18px' }} /> No
            </label>
          </div>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <button type="submit" className="btn-primary">Create Account</button>
        </div>
      </form>
    </div>
  );
}


function Profile() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px 24px', borderBottom: '1px solid #EAEAEA', background: '#FFF' }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '500', color: '#1D2226' }}>Account Settings</h3>
      </div>

      <div style={{ padding: '24px', background: '#F7F8F9', flexGrow: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
          <div style={{ position: 'relative', width: '76px', height: '76px' }}>
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" 
              alt="Profile" 
              style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} 
            />
            <div style={{
              position: 'absolute', bottom: 0, right: 0, 
              backgroundColor: '#6C25FF', width: '22px', height: '22px', 
              borderRadius: '50%', display: 'flex', alignItems: 'center', 
              justifyContent: 'center', border: '1.5px solid #FFF', cursor: 'pointer'
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#1D2226', fontWeight: 'bold' }}>Marry Doe</h4>
            <p style={{ margin: 0, fontSize: '13px', color: '#626262' }}>Marry@Gmail.Com</p>
          </div>
        </div>

        <p style={{ margin: 0, fontSize: '14px', color: '#1D2226', lineHeight: '1.6', borderBottom: '1px dashed #CBCBCB', paddingBottom: '24px' }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}


export default function App() {
  return (
    <Router>
      <div className="mobile-viewport">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}