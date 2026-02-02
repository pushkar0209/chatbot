import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || ''; // Empty string means relative path in production (handled by proxy/rewrite)

export const api = axios.create({
    baseURL: API_URL,
});

export const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const chatWithBot = async (query) => {
    const response = await api.post('/chat', { query });
    return response.data;
};
