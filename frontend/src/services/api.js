import axios from 'axios';

// const API_BASE_URL = 'http://localhost:5000/api';
const API_BASE_URL = 'https://bytive-jwellery.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productAPI = {
  getProduct: async (sku) => {
    const response = await api.get(`/products/${sku}`);
    return response.data;
  },

  calculatePrice: async (sku, customizations) => {
    const response = await api.post(`/products/${sku}/calculate-price`, customizations);
    return response.data;
  },

  checkAvailability: async (sku, customizations) => {
    const response = await api.post(`/products/${sku}/check-availability`, customizations);
    return response.data;
  },

  checkDelivery: async (pincode) => {
    const response = await api.post('/products/check-delivery', { pincode });
    return response.data;
  },
};

export default api;
