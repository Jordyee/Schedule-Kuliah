import { useState, useEffect } from 'react';
import { getSchedules } from '../services/api';

/**
 * Custom hook for managing schedules state
 * @returns {Object} Schedules data, loading state, error state, and refresh function
 */
export const useSchedules = () => {
    const [schedules, setSchedules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchSchedules = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getSchedules();
            setSchedules(data);
        } catch (err) {
            setError(err.message || 'Failed to fetch schedules');
            console.error('Error in useSchedules:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSchedules();
    }, []);

    return {
        schedules,
        loading,
        error,
        refresh: fetchSchedules,
    };
};
