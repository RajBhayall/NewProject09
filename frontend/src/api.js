import axios from 'axios';

const api = axios.create({
  baseURL: 'https://newproject09.onrender.com', // change to deployed backend URL later
});

export default api;
