import { apiGet, apiPost } from './client';

export const checkIn = async (postId, latitude, longitude, image) => {
  const form = new FormData();
  form.append('latitude', String(latitude));
  form.append('longitude', String(longitude));
  if (image) {
    const ext = image.uri.split('.').pop()?.split('?')[0]?.toLowerCase() || 'jpg';
    const contentType = image.mimeType || image.type || (ext === 'png' ? 'image/png' : 'image/jpeg');
    const fileName = image.fileName || `fp_${Date.now()}.${ext}`;
    form.append('myImage', { uri: image.uri, type: contentType, name: fileName });
  }
  return apiPost(`/api/footprints/${postId}`, form);
};

export const getMyFootprints = async (cursor, limit) => {
  const params = new URLSearchParams({ limit: String(limit) });
  if (cursor) params.append('cursor', cursor);
  return apiGet(`/api/footprints/me?${params}`);
};