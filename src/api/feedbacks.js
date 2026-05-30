import { apiGet, apiPost } from './client';

export const createFeedback = async (content) => apiPost('/api/feedbacks', { content });

export const getFeedbacks = async (cursor, limit) => {
	const params = new URLSearchParams({ limit: String(limit) });
	if (cursor) params.append('cursor', cursor);
	return apiGet(`/api/feedbacks?${params}`);
};
