import { useState, useEffect } from 'react';

/**
 * Custom hook for managing toast notifications
 * @returns {Object} Show toast function and toast component
 */
export const useToast = () => {
    const [toast, setToast] = useState(null);

    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => {
                setToast(null);
            }, 3000); // Auto-dismiss after 3 seconds

            return () => clearTimeout(timer);
        }
    }, [toast]);

    const showToast = (message, type = 'info') => {
        setToast({ message, type });
    };

    return { toast, showToast, hideToast: () => setToast(null) };
};
