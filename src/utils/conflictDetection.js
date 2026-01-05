/**
 * Convert time string (HH:MM) to minutes since midnight
 * @param {string} timeString - Time in format "HH:MM"
 * @returns {number} Minutes since midnight
 */
export const timeToMinutes = (timeString) => {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 60 + minutes;
};

/**
 * Check if a new schedule conflicts with existing schedules
 * @param {Object} newSchedule - The schedule to check
 * @param {Array} existingSchedules - Array of existing schedules
 * @returns {Object|null} Conflicting schedule if found, null otherwise
 */
export const checkTimeConflict = (newSchedule, existingSchedules) => {
    // Filter schedules for the same date (excluding the current schedule if editing)
    const sameDaySchedules = existingSchedules.filter(
        (s) => s.date === newSchedule.date && s.id !== newSchedule.id
    );

    // Convert new schedule times to minutes
    const newStart = timeToMinutes(newSchedule.startTime);
    const newEnd = timeToMinutes(newSchedule.endTime);

    // Check for overlaps with each existing schedule
    for (const existing of sameDaySchedules) {
        const existingStart = timeToMinutes(existing.startTime);
        const existingEnd = timeToMinutes(existing.endTime);

        // Overlap condition: (newStart < existingEnd) && (newEnd > existingStart)
        if (newStart < existingEnd && newEnd > existingStart) {
            return existing; // Conflict found!
        }
    }

    return null; // No conflict
};

/**
 * Validate schedule form data
 * @param {Object} scheduleData - Schedule data to validate
 * @returns {Object} Validation result with isValid and errors
 */
export const validateSchedule = (scheduleData) => {
    const errors = {};

    // Required fields
    if (!scheduleData.subject?.trim()) {
        errors.subject = 'Subject is required';
    }
    if (!scheduleData.lecturer?.trim()) {
        errors.lecturer = 'Lecturer is required';
    }
    if (!scheduleData.day?.trim()) {
        errors.day = 'Day is required';
    }
    if (!scheduleData.date?.trim()) {
        errors.date = 'Date is required';
    }
    if (!scheduleData.startTime?.trim()) {
        errors.startTime = 'Start time is required';
    }
    if (!scheduleData.endTime?.trim()) {
        errors.endTime = 'End time is required';
    }
    if (!scheduleData.room?.trim()) {
        errors.room = 'Room is required';
    }

    // Time validation: startTime must be before endTime
    if (scheduleData.startTime && scheduleData.endTime) {
        const startMinutes = timeToMinutes(scheduleData.startTime);
        const endMinutes = timeToMinutes(scheduleData.endTime);

        if (startMinutes >= endMinutes) {
            errors.time = 'Start time must be before end time';
        }
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
