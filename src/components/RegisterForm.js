import React, { useState } from 'react';

function RegisterForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = 'Tên không được để trống';
    if (!form.email) newErrors.email = 'Email không được để trống';
    if (!form.password) newErrors.password = 'Mật khẩu không được để trống';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
    setErrors(errs);
  };

  return (
    <div style={{ maxWidth: 400, margin: '20px auto' }}>
      <h2>Form Đăng ký</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            name="name"
            placeholder="Tên"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
        </div>
        <div>
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
        </div>
        <div>
          <input
            name="password"
            type="password"
            placeholder="Mật khẩu"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
        </div>
        <button type="submit">Đăng ký</button>
      </form>

      {submitted && (
        <div style={{ marginTop: 20 }}>
          <h3>Thông tin đã đăng ký:</h3>
          <p><strong>Tên:</strong> {form.name}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Mật khẩu:</strong> {form.password}</p>
        </div>
      )}
    </div>
  );
}

export default RegisterForm;
