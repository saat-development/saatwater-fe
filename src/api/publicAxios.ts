import axios from 'axios';

// VITE_API_URL is scoped to /saatmenu-integration.
// CMS public endpoints live at the API root, so remove the
// /saatmenu-integration suffix.
const integrationBaseUrl = import.meta.env.VITE_API_URL;

const rootBaseUrl = integrationBaseUrl?.replace(
  /\/saatmenu-integration\/?$/,
  ''
);

if (!rootBaseUrl) {
  console.error(
    'VITE_API_URL is not set. Define it in .env before starting or building the app.'
  );
}

const publicApi = axios.create({
  baseURL: rootBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Public CMS endpoints require the project parameter.
publicApi.interceptors.request.use((config) => {
  config.params = {
    project: 'WATER',
    ...config.params,
  };

  return config;
});

export default publicApi;

export { rootBaseUrl };

export function resolveMediaUrl(
  url: string | null | undefined
): string | undefined {
  if (!url) {
    return undefined;
  }

  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  return `${rootBaseUrl ?? ''}${url}`;
}
