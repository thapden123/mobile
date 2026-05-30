import appCheck from '@react-native-firebase/app-check';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

const parseResponse = async (res) => {
  const text = await res.text();
  if (!text) return null;
  try { return JSON.parse(text); } 
  catch { return text; }
};

const resolveErrorMessage = (data, fallback) => {
  if (!data) return fallback;
  if (typeof data === 'string') return data;
  if (typeof data?.message === 'string' && data.message.trim()) return data.message;
  return fallback;
};

const getAuthHeaders = async () => {
  const { getAuth } = await import('firebase/auth');
  const user = getAuth().currentUser;
  const token = user ? await user.getIdToken() : null;
  const { token: appCheckToken } = await appCheck().getToken();
  return {
    'X-Firebase-AppCheck': appCheckToken,
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// ─── Core ────────────────────────────────────────────────
const apiFetch = async (path, options = {}) => {
  let res;
  try {
    const authHeaders = await getAuthHeaders();
    const isFormData = options.body instanceof FormData;

    res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: {
        ...authHeaders,
        ...(!isFormData && options.body !== undefined && { 'Content-Type': 'application/json' }),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Mất kết nối mạng. Vui lòng thử lại.');
  }

  const data = await parseResponse(res);
  if (!res.ok) throw new Error(resolveErrorMessage(data, 'Có lỗi xảy ra.'));
  return data;
};

// ─── Public API ──────────────────────────────────────────
export const apiGet    = (path)       => apiFetch(path);
export const apiDelete = (path)       => apiFetch(path, { method: 'DELETE' });
export const apiPost   = (path, body) => apiFetch(path, { method: 'POST',  body: body instanceof FormData ? body : JSON.stringify(body) });
export const apiPatch  = (path, body) => apiFetch(path, { method: 'PATCH', body: JSON.stringify(body) });
export const apiPut    = (path, body) => apiFetch(path, { method: 'PUT',   body: JSON.stringify(body) });