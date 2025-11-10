// src/components/Header.tsx
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="header">
      <h1 className="header-title">My Dashboard</h1>
      <div className="header-user">
        Logged in as: <span>{user?.name || 'User'}</span>
      </div>
    </header>
  );
}
