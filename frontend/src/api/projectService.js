import axiosClient from './axiosClient';

const projectService = {
  // Student CRUD
  getMyProjects: async () => {
    const res = await axiosClient.get('/projects');
    return res.data;
  },

  getProjectById: async (id) => {
    const res = await axiosClient.get(`/projects/${id}`);
    return res.data;
  },

  createProject: async (data) => {
    const res = await axiosClient.post('/projects', data);
    return res.data;
  },

  updateProject: async (id, data) => {
    const res = await axiosClient.put(`/projects/${id}`, data);
    return res.data;
  },

  deleteProject: async (id) => {
    const res = await axiosClient.delete(`/projects/${id}`);
    return res.data;
  },

  getMyStats: async () => {
    const res = await axiosClient.get('/projects/stats');
    return res.data;
  },

  // Admin
  getAllProjects: async () => {
    const res = await axiosClient.get('/admin/projects');
    return res.data;
  },

  getAdminProjectById: async (id) => {
    const res = await axiosClient.get(`/admin/projects/${id}`);
    return res.data;
  },

  addFeedback: async (id, data) => {
    const res = await axiosClient.post(`/admin/projects/${id}/feedback`, data);
    return res.data;
  },

  updateStatus: async (id, status) => {
    const res = await axiosClient.patch(`/admin/projects/${id}/status`, { status });
    return res.data;
  },

  getAdminStats: async () => {
    const res = await axiosClient.get('/admin/stats');
    return res.data;
  },

  getAllStudents: async () => {
    const res = await axiosClient.get('/admin/students');
    return res.data;
  },
};

export default projectService;
