import React from 'react';
import { StatusBadge, PriorityBadge } from './StatusBadge';
import { formatDate } from '../utils/helpers';

const TicketCard = ({ ticket, onStatusChange, onDelete, isAdmin }) => {
  return (
    <div className="ticket-card">
      <div className="ticket-header">
        <div>
          <div className="ticket-title">{ticket.title}</div>
          <div style={{ marginTop: '5px' }}>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>
        <div style={{ fontSize: '12px', color: '#999' }}>#{ticket._id.slice(-6)}</div>
      </div>

      <p className="ticket-description">{ticket.description}</p>

      <div className="ticket-meta">
        <div>Created by: {ticket.createdBy?.name || 'Unknown'}</div>
        <div>Created: {formatDate(ticket.createdAt)}</div>
        {ticket.assignedTo && <div>Assigned to: {ticket.assignedTo.name}</div>}
      </div>

      {ticket.notes && ticket.notes.length > 0 && (
        <div className="notes-section">
          <strong>Notes:</strong>
          {ticket.notes.map((note, idx) => (
            <div key={idx} className="note">
              <div className="note-text">{note.text}</div>
              <div className="note-date">{formatDate(note.createdAt)}</div>
            </div>
          ))}
        </div>
      )}

      {isAdmin && (
        <div className="ticket-actions">
          {ticket.status !== 'In Progress' && (
            <button
              className="btn-warning"
              onClick={() => onStatusChange(ticket._id, 'In Progress')}
            >
              Mark In Progress
            </button>
          )}
          {ticket.status !== 'Closed' && (
            <button
              className="btn-success"
              onClick={() => onStatusChange(ticket._id, 'Closed')}
            >
              Close Ticket
            </button>
          )}
          <button className="btn-danger" onClick={() => onDelete(ticket._id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default TicketCard;
