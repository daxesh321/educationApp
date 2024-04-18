import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

const getSendOtp = async (payload: any) => {
	return new Promise(async (resolve, reject) => {
		const mobileNo = payload.mobileNo;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: {
				phoneNumber: mobileNo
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

const getVerifyOtp = async (payload: any) => {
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

const getVerifyEmail = async (payload: any) => {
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

const getForgotPassword = async (payload: any) => {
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

export const authService = {
	getSendOtp,
	getVerifyOtp,
	getVerifyEmail,
	getForgotPassword
};
