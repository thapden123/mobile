import { apiGet } from './client';

export const getMe = async () => apiGet('/api/me');