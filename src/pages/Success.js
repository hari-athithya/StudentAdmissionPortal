import React from 'react';

const Success = () => {
  return (
    <div style={{
      textAlign: 'center',
      marginTop: '100px',
      color: '#2ecc71'
    }}>
      <div style={{
        background: '#ecf9f1',
        display: 'inline-block',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
      }}>
        <h1>✅ Registration Successful</h1>

        <p style={{ marginTop: '10px' }}>
          Your application has been received successfully.
        </p>

        <p style={{ fontSize: '14px', color: '#555' }}>
          We will contact you shortly via email.
        </p>
      </div>
    </div>
  );
};

export default Success;