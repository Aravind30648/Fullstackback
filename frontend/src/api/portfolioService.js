import axiosClient from './axiosClient';

const portfolioService = {
  getMyPortfolio: async () => {
    const res = await axiosClient.get('/portfolio/me');
    return res.data;
  },

  getPortfolioByStudentId: async (studentId) => {
    const res = await axiosClient.get(`/portfolio/student/${studentId}`);
    return res.data;
  },

  savePortfolio: async (data) => {
    const res = await axiosClient.put('/portfolio/me', data);
    return res.data;
  },
};

export default portfolioService;
