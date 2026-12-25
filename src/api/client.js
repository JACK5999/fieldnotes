// All network access to the remote REST API lives in this file.
// API used: DummyJSON (https://dummyjson.com) - a free public test API.
// It accepts GET, POST and PUT requests and returns realistic JSON.
// Note: DummyJSON simulates writes (it answers POST/PUT correctly but does not
// store the change on the server), so the app also keeps the result in local state.

import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ---------- GET ----------
export async function getNotes(limit = 20, skip = 0) {
  const res = await api.get('/posts', { params: { limit, skip } });
  return res.data.posts; // [{ id, title, body, tags, reactions, views, userId }]
}

export async function getNote(id) {
  const res = await api.get(`/posts/${id}`);
  return res.data;
}

export async function getUser(id) {
  const res = await api.get(`/users/${id}`);
  return res.data;
}

// ---------- POST ----------
export async function login(username, password) {
  const res = await api.post('/auth/login', { username, password, expiresInMins: 60 });
  return res.data; // { id, username, firstName, lastName, email, image, accessToken, ... }
}

export async function createNote({ title, body, tags, userId }) {
  const res = await api.post('/posts/add', { title, body, tags, userId });
  return res.data; // the new note with an id assigned by the server
}

// ---------- PUT ----------
export async function updateNote(id, { title, body, tags }) {
  const res = await api.put(`/posts/${id}`, { title, body, tags });
  return res.data;
}

export function errorMessage(err) {
  if (err?.response?.data?.message) return err.response.data.message;
  if (err?.message) return err.message;
  return 'Something went wrong';
}
