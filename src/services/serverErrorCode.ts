
export enum HttpStatusCodeString {
  NETWORK_CONNECTION = 'Network Error',
}

type ErrorObject = {
  message: string;
  code?: number;
  errorData?: any;
};

interface ErrorDataResponse {
    status: number
}

interface ErrorData {
    message:string;
    response:ErrorDataResponse;   
}

const getErrorCode = (error: ErrorData): ErrorObject => ({
    message: error.message,
    code: error?.response?.status,
    errorData: error?.response,
});

export const errorUtils = {
  getErrorCode,
};
