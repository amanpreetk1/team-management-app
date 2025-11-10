// src/pages/Auth/RegisterPage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../../api/auth';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerUser(form);
      alert('Registration successful');
      navigate('/login');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="centered-page">
    <div className="card">
     <h2 className="page-title">Register to TaskMaster</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group">
          <input name="name" placeholder="Name" onChange={handleChange} required className="form-input" />
          </div>
          <div className="form-group">
            <input name="email" type="email" placeholder="Email" onChange={handleChange} required className="form-input" />
          </div>
          <div className="form-group">
            <input name="password" type="password" placeholder="Password" onChange={handleChange} required className="form-input" />
          </div>
          <button type="submit" className="form-button">Register</button>
      </form>
    </div>
    </div>
  );
}
