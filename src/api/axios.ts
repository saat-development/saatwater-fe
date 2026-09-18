import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL;

if (!baseURL) {
  console.error(
    'VITE_API_URL is not set. Define it in .env before starting or building the app.'
  );
}

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5_000,
});

api.interceptors.request.use((config) => {
  // Without a configured base URL, requests fall back to the app's own
  // origin. A same-origin SPA fallback/proxy can then answer unmatched
  // API paths with an unrelated 2xx document (e.g. index.html), which
  // would otherwise be misread as a valid API response. Fail fast instead.
  if (!baseURL) {
    return Promise.reject(
      new Error(
        'VITE_API_URL is not set; refusing to send request to the app origin.'
      )
    );
  }

  config.params = {
    project: 'WATER',
    ...config.params,
  };

  return config;
});

export default api;
