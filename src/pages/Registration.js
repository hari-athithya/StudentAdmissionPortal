// Only UI updated, logic SAME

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
    
    <input placeholder="Student Name" type="text" name="studentName" onChange={handleChange} required style={inputStyle} />

    <input placeholder="Email" type="email" name="email" onChange={handleChange} required style={inputStyle} />

    <input placeholder="Age" type="number" name="age" onChange={handleChange} required style={inputStyle} />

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

    <textarea placeholder="Address" name="address" onChange={handleChange} required style={{...inputStyle, height: '80px'}} />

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