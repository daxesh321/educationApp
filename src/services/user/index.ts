import axiosApi from '../index';

export const getUsersData = async (key: string) => {
  return new Promise(async (resolve, reject) => {
    axiosApi
      .get(key)
      .then((response: any) => {
        resolve(response);
      })
      .catch((error: any) => {
        reject(error);
      });
  });
};
