import axios from 'axios';
// FIX: Added 'type' keyword here
import type { User } from '../types';

// IMPORTANT: Replace this with your actual MockAPI.io URL or localhost URL
const API_URL = "https://65xxxxxxxxxxxxxx.mockapi.io/api/v1/users"; 

export const getUsers = async () => (await axios.get<User[]>(API_URL)).data;

export const createUser = async (user: User) => (await axios.post<User>(API_URL, user)).data;

export const updateUser = async (id: string, user: User) => (await axios.put<User>(`${API_URL}/${id}`, user)).data;

export const deleteUser = async (id: string) => (await axios.delete(`${API_URL}/${id}`)).data;