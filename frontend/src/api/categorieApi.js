import api from "./axiosConfig";

export const getAllCategories = async () => {
  const response = await api.get("/categorie");
  return response.data;
};
