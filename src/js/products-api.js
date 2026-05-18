import axios from 'axios';
import { API_BASE, API_ENDPOINTS } from './constants';

axios.defaults.baseURL = API_BASE;
export async function getCategories() {
  const { data } = await axios.get(API_ENDPOINTS.CATEGORIES);
  return data;
}

export async function getProducts(pageNumber = 1) {
  const skip = (pageNumber - 1) * 12;
  const { data } = await axios.get(
    `${API_ENDPOINTS.PRODUCTS}?limit=12&skip=${skip}`
  );
  return data;
}
export async function getProductsByCategory(category, pageNumber = 1) {
  const skip = (pageNumber - 1) * 12;

  const { data } = await axios.get(
    `${API_ENDPOINTS.PRODUCTS_BY_CATEGORY}${category}?limit=12&skip=${skip}`
  );

  return data;
}
export async function getProductById(id) {
  const { data } = await axios.get(`/${id}`);

  return data;
}

export async function searchProducts(query, pageNumber = 1) {
  const skip = (pageNumber - 1) * 12;

  const { data } = await axios.get(`/search?q=${query}&limit=12&skip=${skip}`);

  return data;
}
