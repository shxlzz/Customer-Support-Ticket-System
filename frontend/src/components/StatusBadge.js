import React from 'react';
import { getStatusColor, getPriorityColor } from '../utils/helpers';

export const StatusBadge = ({ status }) => (
  <span className={`status-badge ${getStatusColor(status)}`}>{status}</span>
);

export const PriorityBadge = ({ priority }) => (
  <span className={`priority-badge ${getPriorityColor(priority)}`}>{priority}</span>
);
