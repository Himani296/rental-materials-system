import axios from "axios";
console.log("PRODUCT SERVICE LOADED");

const API_URL = "http://localhost:5000/api/products";

export const addProduct = async (productData) => {
  const response = await axios.post(API_URL, productData);
  return response.data;
};

export const getProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
export const deleteProduct = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};