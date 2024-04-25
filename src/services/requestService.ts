import axios, {
	AxiosRequestConfig,
	AxiosResponse,
	CancelTokenSource,
	InternalAxiosRequestConfig
} from "axios";
import {errorUtils} from "./serverErrorCode";
import {errorHandling, getErrorDispatch} from "@utils/errorHandling";
import { getRequestHideLoader, getRequestShowLoader } from "@redux/appState/loaderWrapper/slice";

interface ApiResponse<T> {
	data: T;
}

interface ErrorResponse {
	data:{
	code: number;
    message: string;
    status: boolean;
	}
}
export enum REQUEST_METHOD {
	GET = "GET",
	POST = "POST",
	PUT = "PUT",
	DELETE = "DELETE",
	PATCH = "PATCH"
}
// Axios Configuration
const cancelToken: CancelTokenSource = axios.CancelToken.source();
const dispatch = getErrorDispatch()
// Request Handling Functions
const axiosReq = <T>(
	url: string,
	request: AxiosRequestConfig
): Promise<AxiosResponse<ApiResponse<T>>> => {
	const axiosRequest: AxiosRequestConfig = {
		...request,
		url,
		cancelToken: cancelToken.token,
		headers: request.headers
	};
	return axios(axiosRequest);
};

axios.interceptors.request.use(
	(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
		// You can modify the request config here (e.g., adding headers, logging)
		
		dispatch(getRequestShowLoader())
		return config ;
	},
	error => {
		dispatch(getRequestHideLoader())
		return Promise.reject(error);
	}
);

axios.interceptors.response.use(
	(response: AxiosResponse) => {
		dispatch(getRequestHideLoader())
		return response;
	},
	error => {
		dispatch(getRequestHideLoader())
		errorHandling(error.response.data);
		return Promise.reject(error.response);
	}
);

// Error Handling Function
const handleRequestError = (err: ErrorResponse): object => {
	return errorUtils.getErrorCode(err);
};

// API Service Functions
const fetchAxios = <T>(
	url: string,
	request: AxiosRequestConfig
): Promise<T> => {
	return new Promise((resolve, reject) => {
		axiosReq<T>(url, request)
			.then((response: any) => {
				resolve(response);
			})
			.catch(err => {
				reject(handleRequestError(err));
			});
	});
};

const callServiceApi = <T>(
	url: string,
	request: AxiosRequestConfig
): Promise<T> => {
	console.log("url=", url);
	console.log("request=", request);

	return new Promise((resolve, reject) => {
		fetchAxios<T>(url, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

const callServiceApiForUploadingFile = <T>(
	url: string,
	request: AxiosRequestConfig
): Promise<T> => {
	return new Promise((resolve, reject) => {
		fetchAxios<T>(url, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

// Exporting Functions
export const requestService = {callServiceApi, callServiceApiForUploadingFile};
