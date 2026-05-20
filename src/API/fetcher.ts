import axios, { AxiosInstance, AxiosResponse } from "axios";

const fetcherApi: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    Authorization: import.meta.env.VITE_TOKEN,
  },
});

fetcherApi.interceptors.request.use((config) => {
  const currentUser = localStorage.getItem("authToken");
  if (currentUser) {
    config.headers.Authorization = `Bearer ${currentUser}`;
  }
  return config;
});

fetcherApi.interceptors.response.use((response: AxiosResponse) => {
  return response;
});

export default fetcherApi;


