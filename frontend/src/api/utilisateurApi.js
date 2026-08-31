import api from './axiosConfig';

export const register = async (utilisateurData) => {
  const response = await api.post('/utilisateurs/create', utilisateurData);
  return response.data;
};

export const getAllDepartements = async () => {
  const response = await api.get('/departements');
  return response.data;
};

export const createDepartement = async (data) => {
  const response = await api.post('/departements/create', data);
  return response.data;
};

export const getAllUtilisateurs = async () => {
  const response = await api.get('/utilisateurs');
  return response.data;
};

export const getUtilisateurById = async (id) => {
  const response = await api.get(`/utilisateurs/${id}`);
  return response.data;
};

export const updateUtilisateur = async (id, data) => {
  const response = await api.put(`/utilisateurs/update/${id}`, data);
  return response.data;
};

export const deleteUtilisateur = async (id) => {
  await api.delete(`/utilisateurs/${id}`);
};

export const changerMotDePasse = async (id, ancienMotDePasse, nouveauMotDePasse) => {
  await api.put(`/utilisateurs/${id}/changer-mot-de-passe`, { ancienMotDePasse, nouveauMotDePasse });
};