import React from 'react';

const Home = () => {
  return (
    <div style={{
      textAlign: 'center',
      marginTop: '50px',
      padding: '20px',
      background: 'linear-gradient(to right, #4facfe, #00f2fe)',
      minHeight: '100vh',
      color: 'white'
    }}>
      <h1 style={{ fontSize: '40px' }}>
        🎓 Welcome to the Student Admission Portal
      </h1>

      <p style={{ fontSize: '18px', marginTop: '15px' }}>
        Your gateway to a bright future. Apply easily and track your admission.
      </p>

      {/* NEW SECTION */}
      <div style={{
        marginTop: '40px',
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        flexWrap: 'wrap'
      }}>
        <div style={cardStyle}>
          <h3>📋 Easy Registration</h3>
          <p>Simple and quick application process.</p>
        </div>

        <div style={cardStyle}>
          <h3>⚡ Fast Processing</h3>
          <p>Quick review and response from admin.</p>
        </div>

        <div style={cardStyle}>
          <h3>🔒 Secure Data</h3>
          <p>Your information is safe with us.</p>
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  background: 'white',
  color: '#333',
  padding: '20px',
  borderRadius: '10px',
  width: '220px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
};

export default Home;