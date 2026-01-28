// Helper functions
export const getStatusBadgeClass = (status) => {
    return status === 'Active' ? 'badge-success' : 'badge-danger';
};

export const getRoleBadgeClass = (role) => {
    const roleMap = {
        'Super Admin': 'badge-danger',
        'Admin': 'badge-warning',
        'Manager': 'badge-info',
        'Support': 'badge-success'
    };
    return roleMap[role] || 'badge-info';
};

export const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
};
