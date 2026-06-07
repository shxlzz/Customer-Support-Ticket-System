export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'Open':
      return 'status-open';
    case 'In Progress':
      return 'status-in-progress';
    case 'Closed':
      return 'status-closed';
    default:
      return '';
  }
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'Low':
      return 'priority-low';
    case 'Medium':
      return 'priority-medium';
    case 'High':
      return 'priority-high';
    default:
      return '';
  }
};
