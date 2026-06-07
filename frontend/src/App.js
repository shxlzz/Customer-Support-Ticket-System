import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import CustomerView from './pages/CustomerView';
import AdminView from './pages/AdminView';
import ReportView from './components/ReportView';
import './styles/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      {user ? (
        <>
          <nav className="navbar">
            <h1>Customer Support System</h1>
            <div className="nav-buttons">
              <Link to={user.role === 'admin' ? '/admin' : '/customer'}>
                <button className="btn-secondary">
                  {user.role === 'admin' ? 'Manage Tickets' : 'My Tickets'}
                </button>
              </Link>
              {user.role === 'admin' && (
                <Link to="/reports">
                  <button className="btn-secondary">Reports</button>
                </Link>
              )}
              <span style={{ marginRight: '20px' }}>
                {user.name} ({user.role})
              </span>
              <button className="btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </nav>

          <Routes>
            <Route
              path="/customer"
              element={user.role === 'customer' ? <CustomerView /> : <Navigate to="/admin" />}
            />
            <Route
              path="/admin"
              element={user.role === 'admin' ? <AdminView /> : <Navigate to="/customer" />}
            />
            <Route
              path="/reports"
              element={user.role === 'admin' ? <ReportView /> : <Navigate to="/customer" />}
            />
            <Route path="/" element={<Navigate to={user.role === 'admin' ? '/admin' : '/customer'} />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
