import api from "./axiosConfig";

export const login = async (email, motDePasse) => {
  const response = await api.post("/auth/login", {
    emailUtilisateur: email,
    motDePasse: motDePasse,
  });

  localStorage.setItem("token", response.data.token);
  localStorage.setItem("utilisateur", JSON.stringify(response.data));

  return response.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("utilisateur");
};

export const getUtilisateurConnecte = () => {
  const data = localStorage.getItem("utilisateur");
  return data ? JSON.parse(data) : null;
};
