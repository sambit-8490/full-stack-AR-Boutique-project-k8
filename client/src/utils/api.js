import axios from 'axios';

const api = axios.create({
    // 👇 Local backend for development
    baseURL: 'http://localhost:5000/',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
