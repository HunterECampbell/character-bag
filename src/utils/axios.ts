import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { logout } from '@/utils';

// TODO: Logout Function

const setupAxios = (): AxiosInstance => {
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
  });

  axiosInstance.defaults.withCredentials = true;

  axiosInstance.interceptors.request.use(requestInterceptors);
  axiosInstance.interceptors.response.use(responseInterceptors, responseErrorInterceptors);

  return axiosInstance;

  // axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL;
  // axios.defaults.withCredentials = true;

  // axios.interceptors.request.use((config) => {
  //   const updatedConfig = config;
  //   console.log('axios config', config);

  //   if (updatedConfig?.headers)
  //     updatedConfig.headers.Authorization = `Bearer ${sessionStorage.getItem('jwt')}`;
  //   else {
  //     sessionStorage.removeItem('jwt');
  //     console.error('Axios failed authorization setup');
  //   }

  //   return updatedConfig;
  // });

  // axios.interceptors.response.use(
  //   function (response) {
  //     return response;
  //   },
  //   function (error) {
  //     const code = error.request.status;

  //     switch (code) {
  //       case 401:
  //         sessionStorage.removeItem('jwt');
  //         break;
  //       default:
  //         break;
  //     }

  //     return Promise.reject(error);
  //   },
  // );
};

function requestInterceptors<T>(config: AxiosRequestConfig<T>): AxiosRequestConfig<T> {
  return config?.headers
    ? ({
        ...config,
        headers: {
          ...config.headers,
          Authorization: `Bearer ${sessionStorage.getItem('jwt')}`,
        },
      } as AxiosRequestConfig<T>)
    : config;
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
