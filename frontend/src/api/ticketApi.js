import api from "./axiosConfig";

export const getAllTickets = async () => {
  const response = await api.get("/tickets");
  return response.data;
};

export const getTicketById = async (id) => {
  const response = await api.get(`/tickets/${id}`);
  return response.data;
};

export const createTicket = async (ticketData) => {
  const response = await api.post("/tickets/create", ticketData);
  return response.data;
};

export const updateTicket = async (id, ticketData) => {
  const response = await api.put(`/tickets/update/${id}`, ticketData);
  return response.data;
};

export const deleteTicket = async (id) => {
  await api.delete(`/tickets/${id}`);
};

export const getTicketsNonAssignes = async () => {
  const response = await api.get('/tickets/non-assignes');
  return response.data;
};

export const assignerTicket = async (idTicket, idUtilisateur) => {
  const response = await api.put(`/tickets/${idTicket}/assigner/${idUtilisateur}`);
  return response.data;
};

export const desassignerTicket = async (idTicket, idResponsable) => {
  const response = await api.put(`/tickets/${idTicket}/desassigner?idResponsable=${idResponsable}`);
  return response.data;
};

export const getTicketsEnAttente = async () => {
  const response = await api.get('/tickets/en-attente');
  return response.data;
};