import axios from 'axios';

const TOKEN_KEY = 'kumart_access';
const REFRESH_KEY = 'kumart_refresh';

export const tokenStore = {
  // "Keep me signed in" -> localStorage, otherwise sessionStorage (cleared when the tab closes).
  get: () => localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_KEY) || sessionStorage.getItem(REFRESH_KEY),
  set: (access, refresh, remember) => {
    const keep = remember === undefined ? !!localStorage.getItem(TOKEN_KEY) || !sessionStorage.getItem(TOKEN_KEY) : remember;
    const store = keep ? localStorage : sessionStorage;
    const other = keep ? sessionStorage : localStorage;
    other.removeItem(TOKEN_KEY); other.removeItem(REFRESH_KEY);
    store.setItem(TOKEN_KEY, access);
    if (refresh) store.setItem(REFRESH_KEY, refresh);
  },
  clear: () => {
    [localStorage, sessionStorage].forEach((st) => { st.removeItem(TOKEN_KEY); st.removeItem(REFRESH_KEY); });
  },
};

const client = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1',
  timeout: 20000,
});

client.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshing = null;
client.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const refresh = tokenStore.getRefresh();
    if (error.response?.status === 401 && refresh && !original._retry && !original.url.includes('/auth/')) {
      original._retry = true;
      try {
        refreshing = refreshing || axios.post(`${client.defaults.baseURL}/auth/refresh`, { refreshToken: refresh });
        const { data } = await refreshing;
        refreshing = null;
        tokenStore.set(data.data.accessToken, data.data.refreshToken);
        original.headers.Authorization = `Bearer ${data.data.accessToken}`;
        return client(original);
      } catch (e) {
        refreshing = null;
        tokenStore.clear();
        window.dispatchEvent(new Event('kumart:logout'));
      }
    }
    return Promise.reject(error);
  }
);

// Normalises the standard { success, message, data, errors } API envelope.
export const unwrap = (promise) =>
  promise.then((r) => r.data).catch((err) => {
    const body = err.response?.data;
    const apiError = new Error(body?.message || err.message || 'Something went wrong.');
    apiError.errorCode = body?.errorCode;
    apiError.errors = body?.errors || [];
    apiError.status = err.response?.status;
    throw apiError;
  });

export default client;
