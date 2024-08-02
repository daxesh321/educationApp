import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

interface SendOtpPayload {
	mobileNo: string;
}
interface VerifyOtpPayload {
	otpNo: string;
	token: string;
}
interface VerifyEmailPayload {
	userEmail: string;
	userPassword: string;
}
interface ForgotPasswordPayload {
	email: string;
}
interface LogoutPayload {
	token: string;
}

const getSendOtp = async (payload: SendOtpPayload) => {
	return new Promise(async (resolve, reject) => {
		const mobileNo = payload.mobileNo;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: {
				phone: mobileNo
			}
		};
		return requestService
			.callServiceApi(API_URL.SEND_OTP, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

const getVerifyOtp = async (payload: VerifyOtpPayload) => {
	return new Promise(async (resolve, reject) => {
		const otpNo = payload.otpNo;
		const token = payload.token;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: {
				otp: otpNo,
				token: token
			}
		};
		return requestService
			.callServiceApi(API_URL.VERIFY_OTP, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

const getVerifyEmail = async (payload: VerifyEmailPayload) => {
	return new Promise(async (resolve, reject) => {
		const userEmail = payload.userEmail;
		const userPassword = payload.userPassword;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: {
				userEmail: userEmail,
				userPassword: userPassword
			}
		};
		return requestService
			.callServiceApi(API_URL.VERIFY_EMAIL, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

const getForgotPassword = async (payload: ForgotPasswordPayload) => {
	return new Promise(async (resolve, reject) => {
		const email = payload.email;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: {
				email: email
			}
		};
		return requestService
			.callServiceApi(API_URL.FORGOT_PASSWORD, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

const userlogout = async (payload: LogoutPayload) => {
	return new Promise(async (resolve, reject) => {
		const token = payload.token;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithHeader(token),
			data: {}
		};
		return requestService
			.callServiceApi(API_URL.USER_LOGOUT, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

const getAuthRefreshToken = (payload: any) => {
	const refreshToken = payload;
	return new Promise((resolve, reject) => {
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: {
				refreshToken: refreshToken
			}
		};

		const URL = API_URL.AUTH_REFRESH_TOKEN;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};
export const authService = {
	getSendOtp,
	getVerifyOtp,
	getVerifyEmail,
	getForgotPassword,
	userlogout,
	getAuthRefreshToken
};
