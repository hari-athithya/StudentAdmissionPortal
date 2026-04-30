import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Registration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    age: '',
    course: '',
    gender: '',
    skills: [],
    address: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      const updatedSkills = checked
        ? [...formData.skills, value]
        : formData.skills.filter(skill => skill !== value);

      setFormData({ ...formData, skills: updatedSkills });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration Data:", formData);
    navigate('/success');
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '40px auto',
      padding: '25px',
      borderRadius: '10px',
      background: '#ffffff',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
        📝 Student Registration
      </h2>

      <form onSubmit={handleSubmit} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
      }}>
        
        <input name="studentName" placeholder="Student Name" onChange={handleChange} required style={inputStyle} />

        <input name="email" type="email" placeholder="Email" onChange={handleChange} required style={inputStyle} />

        <input name="age" type="number" placeholder="Age" onChange={handleChange} required style={inputStyle} />

        <select name="course" onChange={handleChange} required style={inputStyle}>
          <option value="">--Select Course--</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Electronics">Electronics</option>
        </select>

        <div>
          <label>Gender: </label>
          <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
          <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
        </div>

        <div>
          <label>Skills: </label>
          <input type="checkbox" value="Java" onChange={handleChange} /> Java
          <input type="checkbox" value="Python" onChange={handleChange} /> Python
          <input type="checkbox" value="React" onChange={handleChange} /> React
        </div>

        <textarea name="address" placeholder="Address" onChange={handleChange} required style={{...inputStyle, height: '80px'}} />

        <button type="submit" style={{
          padding: '12px',
          background: '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>
          Submit Application
        </button>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  width: '100%'
};

export default Registration;
