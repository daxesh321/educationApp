import { apiExceptions } from '@utils/index';
import axios from 'axios';

const axiosApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-type': 'application/json',
  },
});

axiosApi.interceptors.request.use(
  (config: any) => {
    //set your accessToken here in yourToken

    // config.headers={
    //   Authorization:`Bearer ${yourToken}`,
    // }

    //convert if it is required
    // config.data = config.data ? convertIntoFormData(config.data) : null;

    return config;
  },
  error => {
    return apiExceptions(error);
  },
);

axiosApi.interceptors.response.use(
  (config: any) => {
    return config;
  },
  error => {
    return apiExceptions(error);
  },
);
export default axiosApi;
