import axios from 'axios';
import { useUserStore } from '@/stores/user';

axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL;
axios.defaults.withCredentials = true;

axios.interceptors.request.use((config) => {
  const userStore = useUserStore();
  const updatedConfig = config;
  if (updatedConfig?.headers) {
    updatedConfig.headers.Authorization = `Bearer ${sessionStorage.getItem('jwt')}`;
    updatedConfig.headers['Content-Type'] = 'application/json';
  } else console.error('Axios failed authorization setup');
  return updatedConfig;
});
