import axios from 'axios';

// Update this to your backend URL
const API_BASE_URL = 'http://192.168.1.180:5000/api';
// For testing on physical device, use your computer's IP address:
// const API_BASE_URL = 'http://192.168.1.180:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Menu APIs
export const getMenu = async (category = null) => {
    try {
        const params = category ? { category } : {};
        const response = await api.get('/menu', { params });
        return response.data;
    } catch (error) {
        console.error('Error fetching menu:', error);
        throw error;
    }
};

export const getCategories = async () => {
    try {
        const response = await api.get('/menu/categories');
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};

// Branch APIs
export const getAllBranches = async () => {
    try {
        const response = await api.get('/branches');
        return response.data;
    } catch (error) {
        console.error('Error fetching branches:', error);
        throw error;
    }
};

export const getNearbyBranches = async (lat, lng, maxDistance = 10000) => {
    try {
        const response = await api.get('/branches/nearby', {
            params: { lat, lng, maxDistance }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching nearby branches:', error);
        throw error;
    }
};

// Order APIs
export const createOrder = async (orderData) => {
    try {
        const response = await api.post('/orders', orderData);
        return response.data;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

export const getOrderByCode = async (pickupCode) => {
    try {
        const response = await api.get(`/orders/${pickupCode}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching order:', error);
        throw error;
    }
};

export default api;
