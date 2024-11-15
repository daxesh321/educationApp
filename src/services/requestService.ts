import axios, {
	AxiosRequestConfig,
	AxiosResponse,
	CancelTokenSource,
	InternalAxiosRequestConfig
} from "axios";
import {errorUtils} from "./serverErrorCode";
import {errorHandling, getErrorDispatch} from "@utils/errorHandling";
import {
	getRequestHideLoader,
	getRequestShowLoader
} from "@redux/appState/loaderWrapper/slice";
import {store} from "@redux/configureStore";
import {authService} from "./auth";
import {setAuthToken} from "@redux/appState/auth/slice";
import { ERROR_TYPE } from "@shared/constant/appConfig";

interface ErrorResponse {
	data: {
		code: number;
		message: string;
		status: boolean;
	};
}
export enum REQUEST_METHOD {
	GET = "GET",
	POST = "POST",
	PUT = "PUT",
	DELETE = "DELETE",
	PATCH = "PATCH"
}
// Axios Configuration
const dispatch = getErrorDispatch();

axios.interceptors.request.use(
	(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
		const loginToken = store.getState().authSlice.authToken;
		// You can modify the request config here (e.g., adding headers, logging)
		if (loginToken) {
			config.headers.Authorization = `Bearer ${loginToken.accessToken}`;
		}
		if(!config.url?.includes('update-take-attendance'))
		{
			dispatch(getRequestShowLoader());
		}
		return config;
	},
	error => {
		dispatch(getRequestHideLoader());
		return Promise.reject(error);
	}
);

axios.interceptors.response.use(
	(response: AxiosResponse) => {
		dispatch(getRequestHideLoader());
		return response;
	},
	error => {
		dispatch(getRequestHideLoader());
		const loginToken = store.getState().authSlice.authToken.refreshToken;
		if (error.response.data.message === ERROR_TYPE.AUTH_TOKEN_EXPIRED) {
			authService
				.getAuthRefreshToken(loginToken)
				.then((res: any) => {
					dispatch(
						setAuthToken({
							accessToken: res.result.accessToken,
							refreshToken: res.result.refreshToken
						})
					);
				})
				.catch(err => {
				});
		}
		dispatch(getRequestHideLoader());
		error.response.data.message !== ERROR_TYPE.AUTH_TOKEN_EXPIRED &&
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
		axios
			.request<T>({url, ...request})
			.then((response: AxiosResponse<T>) => {
				resolve(response.data);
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
	console.log('url==>',url)
	console.log('request==>',request)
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
