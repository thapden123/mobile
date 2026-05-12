const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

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
  if (!res.ok) throw await res.json();
  return res.json();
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
  if (!res.ok) throw await res.json();
  return res.json();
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
  if (!res.ok) throw await res.json();
  return res.json();
};

export const apiDelete = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'DELETE',
    headers: await getAuthHeaders(),
  });
  if (!res.ok) throw await res.json();
  return res.json();
};
