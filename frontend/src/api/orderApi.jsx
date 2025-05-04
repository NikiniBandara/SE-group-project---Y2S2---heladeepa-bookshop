import axios from 'axios';

export const getOrders = () => {
  return axios.get('/api/orders');  // Adjust the API endpoint as needed
};

export const updateOrderStatus = (orderId, status) => {
  return axios.put(`/api/orders/${orderId}`, { status });
};
