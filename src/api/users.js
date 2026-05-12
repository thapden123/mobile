import { apiGet, apiPatch } from './client';

export const getMe = async () => apiGet('/api/users/me');

export const updatePhone = async (phone) => apiPatch('/api/users/me', { phone });
