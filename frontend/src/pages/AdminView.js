import React, { useState, useEffect } from 'react';
import TicketList from '../components/TicketList';
import UserManagement from '../components/UserManagement';
import { tickets } from '../services/api';

const AdminView = () => {
  const [ticketList, setTicketList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUserForm, setShowUserForm] = useState(false);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await tickets.list();
      setTicketList(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      {error && <div className="error">{error}</div>}

      <button
        className="btn-primary"
        onClick={() => setShowUserForm(!showUserForm)}
        style={{ marginBottom: '20px' }}
      >
        {showUserForm ? 'Cancel' : 'Create New User'}
      </button>

      {showUserForm && <UserManagement onUserCreated={() => setShowUserForm(false)} />}

      <h3 style={{ marginTop: '30px' }}>All Support Tickets</h3>
      {loading ? (
        <div className="loading">Loading tickets...</div>
      ) : (
        <TicketList tickets={ticketList} onRefresh={fetchTickets} isAdmin={true} />
      )}
    </div>
  );
};

export default AdminView;
