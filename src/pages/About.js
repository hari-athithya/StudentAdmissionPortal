import React from 'react';

const About = () => {
  return (
    <div style={{
      padding: '40px',
      background: '#f5f7fa',
      minHeight: '100vh'
    }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>
        About Our College
      </h1>

      <p style={{ textAlign: 'center', marginTop: '10px' }}>
        Excellence in education since 1981
      </p>

      <div style={{
        marginTop: '30px',
        background: 'white',
        padding: '30px',
        borderRadius: '10px',
        maxWidth: '700px',
        marginInline: 'auto',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
      }}>
        <ul style={{ lineHeight: '2' }}>
          <li><strong>Location:</strong> Sivakasi</li>
          <li><strong>Accreditation:</strong> Grade A+ by NAAC</li>
          <li><strong>Contact:</strong> mepcoeng.ac.in</li>
        </ul>
      </div>
    </div>
  );
};

export default About;