import axios from "axios";
import useAuthStore from "../../presentation/store/useAuth";

const jumpHiApi = axios.create({
  baseURL: "https://test.jumphi.us/api",
  //baseURL: "http://10.202.202.36:3000/api",
  timeout: 10000,
});

// Add a request interceptor
jumpHiApi.interceptors.request.use(
  (config) => {

    const token = useAuthStore.getState().session.token;

    config.headers['Authorization'] = `Bearer ${token}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
)

jumpHiApi.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
)

export {
    jumpHiApi
}