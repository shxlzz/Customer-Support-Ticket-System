import React, { useState } from 'react';
import TicketCard from './TicketCard';
import { tickets } from '../services/api';

const TicketList = ({ tickets: ticketList, onRefresh, isAdmin }) => {
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');

  const handleStatusChange = async (id, newStatus) => {
    setLoading(true);
    setError('');
    try {
      await tickets.update(id, { status: newStatus });
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this ticket?')) return;

    setLoading(true);
    setError('');
    try {
      await tickets.delete(id);
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const filteredTickets = ticketList.filter((ticket) => {
    if (!filter) return true;
    return ticket.status === filter;
  });

  return (
    <div className="tickets-list">
      {error && <div className="error">{error}</div>}

      {isAdmin && (
        <div className="filter-bar">
          <label>Filter by Status:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      )}

      {filteredTickets.length === 0 ? (
        <div className="empty-state">
          {ticketList.length === 0
            ? 'No tickets found. Create one to get started!'
            : 'No tickets match the current filter.'}
        </div>
      ) : (
        filteredTickets.map((ticket) => (
          <TicketCard
            key={ticket._id}
            ticket={ticket}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            isAdmin={isAdmin}
          />
        ))
      )}

      {loading && <div className="loading">Updating...</div>}
    </div>
  );
};

export default TicketList;
