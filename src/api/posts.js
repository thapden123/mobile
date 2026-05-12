import { apiGet, apiPost } from './client';

export const createPost = async ({ image, location, latitude, longitude, note, phone }) => {
  const form = new FormData();
  const fileName = image.fileName || image.name || `post_${Date.now()}.jpg`;
  const contentType = image.type || 'image/jpeg';
  form.append('image', { uri: image.uri, type: contentType, name: fileName });
  form.append('location', location || '');
  form.append('latitude', String(latitude ?? ''));
  form.append('longitude', String(longitude ?? ''));
  form.append('note', note || '');
  if (phone) form.append('phone', phone);

  return apiPost('/api/posts', form);
};

export const getPosts = async () => apiGet('/api/posts');
