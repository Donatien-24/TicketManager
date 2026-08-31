import api from './axiosConfig';

export const getAllFiches = async () => {
  const response = await api.get('/fiches');
  return response.data;
};

export const getFicheById = async (id) => {
  const response = await api.get(`/fiches/${id}`);
  return response.data;
};

export const rechercherFiches = async (mot) => {
  const response = await api.get(`/fiches/recherche`, { params: { mot } });
  return response.data;
};

export const createFiche = async (data) => {
  const response = await api.post('/fiches/create', data);
  return response.data;
};

export const deleteFiche = async (id) => {
  await api.delete(`/fiches/${id}`);
};