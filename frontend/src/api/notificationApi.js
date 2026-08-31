import api from './axiosConfig';

export const getMesNotifications = async (idUtilisateur) => {
  const response = await api.get(`/notifications/utilisateur/${idUtilisateur}`);
  return response.data;
};

export const marquerCommeLu = async (id) => {
  await api.put(`/notifications/${id}/marquer-lu`);
};