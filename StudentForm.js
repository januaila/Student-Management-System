import React, { useState, useEffect } from 'react';

const EMPTY_FORM = {
  firstName: '', lastName: '', email: '',
  phone: '', course: '', year: 1,
};

export default function StudentForm({ student, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (student) setForm(student);
    else setForm(EMPTY_FORM);
  }, [student]);

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim()) e.lastName = 'Last name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.course.trim()) e.course = 'Course is required';
    if (!form.year || form.year < 1 || form.year > 6) e.year = 'Year must be 1–6';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSave(form);
  };

  const field = (label, name, type = 'text', extra = {}) => (
    <div style={styles.field}>
      <label style={styles.label}>{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        style={{ ...styles.input, ...(errors[name] ? styles.inputErr : {}) }}
        {...extra}
      />
      {errors[name] && <span style={styles.errMsg}>{errors[name]}</span>}
    </div>
  );

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.heading}>{student ? 'Edit Student' : 'Add Student'}</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.row}>
            {field('First Name', 'firstName')}
            {field('Last Name', 'lastName')}
          </div>
          {field('Email', 'email', 'email')}
          {field('Phone', 'phone', 'tel')}
          <div style={styles.row}>
            {field('Course', 'course')}
            {field('Year', 'year', 'number', { min: 1, max: 6 })}
          </div>
          <div style={styles.actions}>
            <button type="button" onClick={onCancel} style={styles.cancelBtn}>Cancel</button>
            <button type="submit" style={styles.saveBtn}>
              {student ? 'Update' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,0.4)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:100 },
  modal: { background:'#fff', borderRadius:12, padding:'28px 32px', width:'min(500px, 92vw)', maxHeight:'90vh', overflowY:'auto', boxShadow:'0 8px 32px rgba(0,0,0,0.12)' },
  heading: { fontSize:18, fontWeight:600, marginBottom:20, color:'#1a1a2e' },
  row: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 },
  field: { display:'flex', flexDirection:'column', marginBottom:14 },
  label: { fontSize:12, fontWeight:500, color:'#666', marginBottom:5 },
  input: { padding:'9px 12px', borderRadius:8, border:'1px solid #ddd', fontSize:14, outline:'none', transition:'border 0.2s' },
  inputErr: { borderColor:'#e24b4a' },
  errMsg: { fontSize:11, color:'#e24b4a', marginTop:3 },
  actions: { display:'flex', gap:10, justifyContent:'flex-end', marginTop:20 },
  cancelBtn: { padding:'9px 20px', borderRadius:8, border:'1px solid #ddd', background:'#f5f5f5', cursor:'pointer', fontSize:14 },
  saveBtn: { padding:'9px 24px', borderRadius:8, border:'none', background:'#185FA5', color:'#fff', cursor:'pointer', fontSize:14, fontWeight:500 },
};
