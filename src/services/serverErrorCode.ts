export enum HTTPS_STATUS_CODE {
	SUCCESS = 200,
	CREATED = 201,
	BAD_REQUEST = 400,
	UNAUTHORIZED = 401,
	FORBIDDEN = 403,
	NOT_FOUND = 404,
	INTERNAL_SERVER_ERROR = 500,
	SERVICE_UNAVAILABLE = 503
}

export enum HttpStatusCodeString {
	NETWORK_CONNECTION = "Network Error"
}

type ErrorObject = {
	message: string;
	code?: number;
	errorData?: any;
};

interface ErrorDataResponse {
	status: number;
}

interface ErrorData {
	message: string;
	response: ErrorDataResponse;
}

const getErrorCode = (error: ErrorData): ErrorObject => ({
	message: error.message,
	code: error?.response?.status,
	errorData: error?.response
});

export const errorUtils = {
	getErrorCode
};
