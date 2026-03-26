import axios from "axios";

const API = "http://localhost:8000/api";

const getToken = () => localStorage.getItem("admin_token");

const authHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
});

export const adminApi = {
  async login(username, password) {
    const { data } = await axios.post(`${API}/admin/login`, {
      username,
      password,
    });
    localStorage.setItem("admin_token", data.access_token);
    return data;
  },

  async register(username, email, password) {
    const { data } = await axios.post(`${API}/admin/register`, {
      username,
      email,
      password,
    });
    return data;
  },

  async verify() {
    const { data } = await axios.get(`${API}/admin/verify`, {
      headers: authHeaders(),
    });
    return data;
  },

  logout() {
    localStorage.removeItem("admin_token");
  },

  async getPortfolio() {
    const { data } = await axios.get(`${API}/portfolio`);
    return data;
  },

  async createPortfolio(payload) {
    const { data } = await axios.post(`${API}/portfolio`, payload, {
      headers: authHeaders(),
    });
    return data;
  },

  async updatePortfolio(id, payload) {
    const { data } = await axios.put(`${API}/portfolio/${id}`, payload, {
      headers: authHeaders(),
    });
    return data;
  },

  async deletePortfolio(id) {
    const { data } = await axios.delete(`${API}/portfolio/${id}`, {
      headers: authHeaders(),
    });
    return data;
  },

  async getProducts() {
    const { data } = await axios.get(`${API}/products`);
    return data;
  },

  async createProduct(payload) {
    const { data } = await axios.post(`${API}/products`, payload, {
      headers: authHeaders(),
    });
    return data;
  },

  async updateProduct(id, payload) {
    const { data } = await axios.put(`${API}/products/${id}`, payload, {
      headers: authHeaders(),
    });
    return data;
  },

  async deleteProduct(id) {
    const { data } = await axios.delete(`${API}/products/${id}`, {
      headers: authHeaders(),
    });
    return data;
  },

  async getContacts() {
    const { data } = await axios.get(`${API}/admin/contacts`, {
      headers: authHeaders(),
    });
    return data;
  },
};