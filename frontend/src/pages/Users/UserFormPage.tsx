import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../../api/users';
import { useAuth } from '../../context/AuthContext';

export default function UserFormPage() {
  const { user: currentUser } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER',
  });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUser(form);
      alert('User created successfully');
      navigate('/users');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create user');
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2 className="page-title">Create New User</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="form-input"
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="form-input"
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="form-input"
            />
          </div>

          {/* Role (only visible to admins) */}
          {currentUser?.role === 'ADMIN' && (
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="form-input"
                required
              >
                <option value="USER">User</option>
                <option value="TEAM_LEAD">Team Lead</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          )}

          {/* Submit */}
          <button type="submit" className="form-button">Create User</button>
        </form>
      </div>
    </div>
  );
}
