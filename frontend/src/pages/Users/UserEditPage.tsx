import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUserById, updateUser } from '../../api/users';
import { useAuth } from '../../context/AuthContext';

export default function UserEditPage() {
  const { user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('USER');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await getUserById(Number(id));
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
      } catch (err: any) {
        alert(err.response?.data?.error || 'Failed to load user');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = { name, email };
      if (user && user.role === 'ADMIN') {
        payload.role = role;
      }
      await updateUser(Number(id), payload);
      navigate('/users');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update user');
    }
  };

  if (loading) return <div className="p-6">Loading user...</div>;

  return (
    <div className="page-container">
      <div className="card">
        <h2 className="page-title">Edit User</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="User name"
              required
              className="form-input"
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="User email"
              type="email"
              required
              className="form-input"
            />
          </div>

          {/* Role (only visible to admins) */}
          {user && user.role === 'ADMIN' && (
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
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
          <button type="submit" className="form-button">
            Update User
          </button>
        </form>
      </div>
    </div>
  );
}
