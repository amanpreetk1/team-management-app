// src/pages/LandingPage.tsx
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="centered-page">
        <div className="text-center">
            <h1 className="page-title">Welcome to TaskMaster</h1>
            <p className="page-subtitle">Organize your team. Track your progress. Get things done.</p>
            <div style={{ marginTop: '1.5rem' }}>
            <Link to="/login" className="button-primary">Login</Link>
            <Link to="/register" className="button-outline" style={{ marginLeft: '1rem' }}>Register</Link>
            </div>
        </div>
    </div>

  );
};

export default LandingPage;
