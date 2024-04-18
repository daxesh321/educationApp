import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setForgotPasswordError,
	setSendOtpError,
	setVerifyEmailError,
	setVerifyOtpError
} from "./slice";
import {AuthActionTypes} from "@redux/actionTypes";
import {authService} from "@services/auth";
import {RootState} from "@redux/configureStore";

function* sendRequestOtp(payload: any): Generator<any, void, any> {
	try {
		const mobileNo = payload.payload.mobileNo;
		const sendOtpResponse = yield call(authService.getSendOtp, {mobileNo});
		console.log(
			"🚀 ~ function*sendRequestOtp ~ sendOtpResponse:",
			sendOtpResponse
		);
	} catch (error) {
		console.log("🚀 ~ function*sendRequestOtp ~ error:", error);
		yield put(setSendOtpError(error));
	}
}

function* verifyRequestOtp(payload: any): Generator<any, void, any> {
	try {
		const otpNo = payload.payload.otp;
		// const token = yield select(
		// 	(state: RootState) => state.authSlice.sendOtpData.token
		// );
		const token = "NDUwMjYx";
		const verifyOtpResponse = yield call(authService.getVerifyOtp, {
			otpNo,
			token
		});
		console.log(
			"🚀 ~ function*sendRequestOtp ~ sendOtpResponse:",
			verifyOtpResponse
		);
	} catch (error) {
		console.log("🚀 ~ function*verifyRequestOtp ~ error:", error);
		yield put(setVerifyOtpError(error));
	}
}

function* verifyRequestEmail(payload: any): Generator<any, void, any> {
	console.log("payloadeami", payload);

	try {
		const userEmail = payload.payload.userEmail;
		const userPassword = payload.payload.userPassword;
		const verifyOtpResponse = yield call(authService.getVerifyEmail, {
			userEmail,
			userPassword
		});
		console.log(
			"🚀 ~ function*sendRequestOtp ~ sendOtpResponse:",
			verifyOtpResponse
		);
	} catch (error) {
		console.log("🚀 ~ function*verifyRequestOtp ~ error:", error);
		yield put(setVerifyEmailError(error));
	}
}

function* forgotPasswordRequest(payload: any): Generator<any, void, any> {
	console.log("payloadeami", payload);

	try {
		const email = payload.payload.email;
		const verifyOtpResponse = yield call(authService.getForgotPassword, {
			email
		});
		console.log(
			"🚀 ~ function*sendRequestOtp ~ sendOtpResponse:",
			verifyOtpResponse
		);
	} catch (error) {
		console.log("🚀 ~ function*verifyRequestOtp ~ error:", error);
		yield put(setForgotPasswordError(error));
	}
}

export function* watchGetAuth(): Generator<any, void, any> {
	yield takeLatest(AuthActionTypes.SEND_OTP_REQUEST, sendRequestOtp);
	yield takeLatest(AuthActionTypes.VERIFY_OTP_REQUEST, verifyRequestOtp);
	yield takeLatest(AuthActionTypes.VERIFY_EMAIL_REQUEST, verifyRequestEmail);
	yield takeLatest(
		AuthActionTypes.FORGOT_PASSWORD_REQUEST,
		forgotPasswordRequest
	);
}
