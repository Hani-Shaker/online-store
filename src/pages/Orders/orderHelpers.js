export const formatOrderCode = (id = '') => {
    const str = String(id);
    return `#${str.slice(-8).toUpperCase()}`;
};

export const formatOrderDate = (dateValue) => {
    if (!dateValue) return '—';
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
};

export const formatEGP = (amount) => {
    const num = Number(amount ?? 0);
    return `EGP ${num.toLocaleString('en-US', {
        minimumFractionDigits: num % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
    })}`;
};

export const getStatusBadgeClasses = (status = '') => {
    const normalized = status.toLowerCase();
    switch (normalized) {
        case 'confirmed':
            return 'bg-blue-50 text-blue-600 border-blue-200/70 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800/60';
        case 'shipped':
            return 'bg-cyan-50 text-cyan-600 border-cyan-200/70 dark:bg-cyan-950/50 dark:text-cyan-400 dark:border-cyan-800/60';
        case 'delivered':
            return 'bg-emerald-50 text-emerald-600 border-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800/60';
        case 'processing':
            return 'bg-indigo-50 text-indigo-600 border-indigo-200/70 dark:bg-indigo-950/50 dark:text-indigo-400 dark:border-indigo-800/60';
        case 'cancelled':
            return 'bg-red-50 text-red-500 border-red-200/70 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800/60';
        case 'pending':
        default:
            return 'bg-amber-50 text-amber-600 border-amber-200/70 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800/60';
    }
};

export const formatStatusLabel = (status = '') =>
    status ? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase() : 'Pending';