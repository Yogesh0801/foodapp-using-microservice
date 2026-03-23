import API from "./api";

export const getRecipes = () => API.get("/recipes");

export const addRecipe = (data) => API.post("/recipes", data);

export const updateRecipe = (id, data) => API.put(`/recipes/${id}`, data);

export const deleteRecipe = (id) => API.delete(`/recipes/${id}`);
