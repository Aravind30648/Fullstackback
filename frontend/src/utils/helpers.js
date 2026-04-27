export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
};

export const getStatusBadgeClass = (status) => {
  const map = {
    PENDING: 'badge-pending',
    IN_PROGRESS: 'badge-in_progress',
    UNDER_REVIEW: 'badge-under_review',
    COMPLETED: 'badge-completed',
    REJECTED: 'badge-rejected',
  };
  return map[status] || 'badge-pending';
};

export const getStatusLabel = (status) => {
  const map = {
    PENDING: 'Pending',
    IN_PROGRESS: 'In Progress',
    UNDER_REVIEW: 'Under Review',
    COMPLETED: 'Completed',
    REJECTED: 'Rejected',
  };
  return map[status] || status;
};

export const parseMilestones = (milestonesStr) => {
  if (!milestonesStr) return [];
  try {
    return JSON.parse(milestonesStr);
  } catch {
    return [];
  }
};

export const truncate = (str, n = 80) =>
  str?.length > n ? str.slice(0, n) + '...' : str;

export const getInitials = (name) =>
  name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '??';
