import axiosClient from './axiosClient';

const authService = {
  login: async (data) => {
    const res = await axiosClient.post('/auth/login', data);
    return res.data;
  },

  register: async (data) => {
    const res = await axiosClient.post('/auth/register', data);
    return res.data;
  },

  validate: async () => {
    const res = await axiosClient.get('/auth/validate');
    return res.data;
  },
};

export default authService;
