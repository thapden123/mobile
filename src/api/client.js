const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

const parseResponse = async (res) => {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const getAuthHeaders = async () => {
  const { getAuth } = await import('firebase/auth');
  const user = getAuth().currentUser;
  const token = user ? await user.getIdToken() : null;
  return {
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const apiGet = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: await getAuthHeaders(),
  });
  const data = await parseResponse(res);
  if (!res.ok) throw data;
  return data;
};

export const apiPost = async (path, body) => {
  const isFormData = body instanceof FormData;
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      ...await getAuthHeaders(),
      ...(!isFormData && { 'Content-Type': 'application/json' }),
    },
    body: isFormData ? body : JSON.stringify(body),
  });
  const data = await parseResponse(res);
  if (!res.ok) throw data;
  return data;
};

export const apiPatch = async (path, body) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'PATCH',
    headers: {
      ...await getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const data = await parseResponse(res);
  if (!res.ok) throw data;
  return data;
};

export const apiDelete = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'DELETE',
    headers: await getAuthHeaders(),
  });
  const data = await parseResponse(res);
  if (!res.ok) throw data;
  return data;
};