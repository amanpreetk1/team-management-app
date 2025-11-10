import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">Team Task</div>
      <nav className="sidebar-nav">
      <Link to="/tasks" className="sidebar-link">👤 Dashboard</Link>
     
      <Link to="/tasks" className="sidebar-link">📋 Task List</Link>
     
      {user && user.role === 'ADMIN' && (
        <Link to="/tasks/new" className="sidebar-link">➕ New Task</Link>
      )}

    <Link to="/users" className="sidebar-link">👤 Users</Link>
          
      {user && (user.role === 'ADMIN') && (
        <Link to="/users/new" className="sidebar-link">➕ New User</Link>
      )}
      
        <button onClick={handleLogout} className="sidebar-logout">🚪 Logout</button>
      </nav>
    </aside>
  );
}
