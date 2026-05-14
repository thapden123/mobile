import { apiGet, apiPost, apiPatch, apiDelete } from './client';
import { Platform } from 'react-native';

export const createPost = async ({ image, location, latitude, longitude, title, note, phone }) => {
  const form = new FormData();

  const uri = Platform.OS === 'android' && image.uri.startsWith('content://')
    ? image.uri
    : image.uri;

  const ext = image.uri.split('.').pop()?.split('?')[0]?.toLowerCase() || 'jpg';
  const contentType = image.mimeType || image.type || (ext === 'png' ? 'image/png' : 'image/jpeg');
  const fileName = image.fileName || `photo_${Date.now()}.${ext}`;

  form.append('image', { uri, type: contentType, name: fileName });
  form.append('location', location || '');
  form.append('latitude', String(latitude ?? ''));
  form.append('longitude', String(longitude ?? ''));
  form.append('title', title || '');
  form.append('note', note || '');
  if (phone) form.append('phone', phone);

  return apiPost('/api/posts', form);
};

export const getPostPins = async (swLat, swLng, neLat, neLng) => {
  const params = new URLSearchParams({
    swLat: String(swLat),
    swLng: String(swLng),
    neLat: String(neLat),
    neLng: String(neLng),
  });
  return apiGet(`/api/posts/pins?${params}`);
};

export const getPostDetail = async (id) => apiGet(`/api/posts/${id}`);

export const getMyPosts = async (cursor, limit) => {
  const params = new URLSearchParams({ limit: String(limit) });
  if (cursor) params.append('cursor', cursor);
  return apiGet(`/api/posts/me?${params}`);
};

export const getPendingPosts = async () => apiGet('/api/posts/pending');

export const approvePost = async (id) => apiPatch(`/api/posts/${id}/approve`);

export const deletePost = async (id) => apiDelete(`/api/posts/${id}`);