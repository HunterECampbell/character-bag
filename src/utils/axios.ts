import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { SessionStorageOptions } from '@/types';
import { logout } from '@/utils';

const setupAxios = (): AxiosInstance => {
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
  });

  axiosInstance.defaults.withCredentials = true;

  axiosInstance.interceptors.request.use(requestInterceptors);
  axiosInstance.interceptors.response.use(responseInterceptors, responseErrorInterceptors);

  return axiosInstance;
};

function requestInterceptors<T>(config: AxiosRequestConfig<T>): AxiosRequestConfig<T> {
  if (navigator.userAgent.indexOf('Chrome') === -1) {
    return config?.headers
      ? ({
          ...config,
          headers: {
            ...config.headers,
            Authorization: `Bearer ${sessionStorage['session']}`,
            Renew: sessionStorage['renew'],
          },
        } as unknown as AxiosRequestConfig<T>)
      : config;
  }
  return config;
}

function responseInterceptors<T>(response: AxiosResponse<T>) {
  return response;
}

function responseErrorInterceptors<T>(error: Error & AxiosResponse<T>) {
  const code = error.request.status;
  switch (code) {
    case 401:
      logout();
      break;
    default:
      break;
  }
  return Promise.reject(error);
}

export default setupAxios;
