import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Get all schedules
export const getSchedules = async () => {
    try {
        const response = await api.get('/schedules');
        return response.data;
    } catch (error) {
        console.error('Error fetching schedules:', error);
        throw error;
    }
};

// Create a new schedule
export const createSchedule = async (scheduleData) => {
    try {
        const response = await api.post('/schedules', scheduleData);
        return response.data;
    } catch (error) {
        console.error('Error creating schedule:', error);
        throw error;
    }
};

// Update an existing schedule
export const updateSchedule = async (id, scheduleData) => {
    try {
        const response = await api.put(`/schedules/${id}`, scheduleData);
        return response.data;
    } catch (error) {
        console.error('Error updating schedule:', error);
        throw error;
    }
};

// Delete a schedule
export const deleteSchedule = async (id) => {
    try {
        await api.delete(`/schedules/${id}`);
        return { success: true };
    } catch (error) {
        console.error('Error deleting schedule:', error);
        throw error;
    }
};

export default api;
