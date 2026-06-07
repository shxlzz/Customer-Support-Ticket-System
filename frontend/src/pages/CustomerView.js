import React, { useState, useEffect } from 'react';
import TicketForm from '../components/TicketForm';
import TicketList from '../components/TicketList';
import { tickets } from '../services/api';

const CustomerView = () => {
  const [ticketList, setTicketList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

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

  const handleTicketCreated = (newTicket) => {
    setTicketList([newTicket, ...ticketList]);
    setShowForm(false);
  };

  return (
    <div className="container">
      <h2>My Support Tickets</h2>
      {error && <div className="error">{error}</div>}

      <button
        className="btn-primary"
        onClick={() => setShowForm(!showForm)}
        style={{ marginBottom: '20px' }}
      >
        {showForm ? 'Cancel' : 'Create New Ticket'}
      </button>

      {showForm && <TicketForm onSubmit={handleTicketCreated} />}

      {loading ? (
        <div className="loading">Loading tickets...</div>
      ) : (
        <TicketList tickets={ticketList} onRefresh={fetchTickets} isAdmin={false} />
      )}
    </div>
  );
};

export default CustomerView;
