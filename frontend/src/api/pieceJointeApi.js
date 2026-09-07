import api from './axiosConfig';

export const uploadFichier = async (idTicket, fichier) => {
  const formData = new FormData();
  formData.append('fichier', fichier);

  const response = await api.post(`/pieces-jointes/upload/${idTicket}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const getFichiersParTicket = async (idTicket) => {
  const response = await api.get(`/pieces-jointes/ticket/${idTicket}`);
  return response.data;
};

export const deleteFichier = async (idPiece) => {
  await api.delete(`/pieces-jointes/${idPiece}`);
};

export const urlTelechargement = (idPiece) => {
  return `http://localhost:8080/api/pieces-jointes/${idPiece}/download`;
};