import axios from 'axios';
import { API_BASE_URL } from '../constants/config';

/**
 * Satu tempat konfigurasi HTTP client.
 * Base URL berasal dari src/constants/config.js (bisa diubah lewat app/.env).
 */
const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

const unwrap = (response) => response.data;

export const bookApi = {
  getAll: (params = {}) => client.get('/books', { params }).then(unwrap),
  getById: (id) => client.get(`/books/${id}`).then(unwrap),
  search: (q) => client.get('/books/search', { params: { q } }).then(unwrap),
  create: (payload) => client.post('/books', payload).then(unwrap),
  update: (id, payload) => client.put(`/books/${id}`, payload).then(unwrap),
  remove: (id) => client.delete(`/books/${id}`).then(unwrap),
};

export const categoryApi = {
  getAll: () => client.get('/categories').then(unwrap),
  getById: (id) => client.get(`/categories/${id}`).then(unwrap),
};

export const favoriteApi = {
  getAll: () => client.get('/favorites').then(unwrap),
  add: (bookId) => client.post('/favorites', { book_id: bookId }).then(unwrap),
  remove: (bookId) => client.delete(`/favorites/${bookId}`).then(unwrap),
};

export const healthApi = {
  check: () => client.get('/health', { timeout: 8000 }).then(unwrap),
};

/**
 * Pesan error yang ramah untuk ditampilkan di UI.
 */
export const getErrorMessage = (error) => {
  if (!error) return 'Terjadi kesalahan. Silakan coba lagi.';

  if (error.code === 'ECONNABORTED') {
    return 'Server terlalu lama merespons. Periksa koneksi lalu coba lagi.';
  }

  const status = error.response?.status;

  if (status === 503) {
    return 'Server tidak dapat terhubung ke database. Periksa konfigurasi backend.';
  }

  if (status === 404) {
    return error.response?.data?.message || 'Data yang diminta tidak ditemukan.';
  }

  if (status >= 500) {
    return 'Terjadi kesalahan pada server. Silakan coba lagi beberapa saat.';
  }

  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.request) {
    return 'Tidak dapat terhubung ke server BookShelf. Pastikan backend berjalan dan HP berada di jaringan Wi-Fi yang sama.';
  }

  return 'Terjadi kesalahan. Silakan coba lagi.';
};
