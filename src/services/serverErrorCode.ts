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

interface ErrorData {
	data: {
		message: string;
		code: number;
	};
}

const getErrorCode = (error: ErrorData) => {
	return {
		message: error?.data?.message,
		code: error?.data?.code,
		errorData: error?.data
	};
};

export const errorUtils = {
	getErrorCode
};
