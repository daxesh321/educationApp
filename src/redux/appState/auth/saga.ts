import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setForgotPasswordError,
	setForgotPasswordResponse,
	setRoleName,
	setSendOtpError,
	setSendOtpResponse,
	setVerifyEmailError,
	setVerifyEmailResponse,
	setVerifyOtpError,
	setVerifyOtpResponse
} from "./slice";
import {AuthActionTypes} from "@redux/actionTypes";
import {authService} from "@services/auth";
import {RootState} from "@redux/configureStore";
import {
	RequestOtpResponse,
	RequestForgotPasswordResponse,
	VerifyRequestOtpResponse,
	RequestEmailPasswordResponse
} from "./responseModal";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {showSnackbar} from "@shared/components/customSnackBar";
import {PayloadAction} from "@reduxjs/toolkit";

interface SendRequestOtpPayload {
	mobileNo: string;
}
interface VerifyRequestOtpPayload {
	otp: string;
}
interface VerifyRequestEmailPayload {
	userEmail: string;
	userPassword: string;
}
interface ForgotPasswordRequestPayload {
	email: string;
}
function* sendRequestOtp(
	action: PayloadAction<SendRequestOtpPayload>
): Generator<object, void, RequestOtpResponse> {
	try {
		const mobileNo = action.payload.mobileNo;
		const sendOtpResponse: RequestOtpResponse = yield call(
			authService.getSendOtp,
			{mobileNo}
		);

		if (sendOtpResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.navigate, SCREENS.VERIFY_OTP_SCREEN, {
				mobileNo
			});
			yield put(setSendOtpResponse(sendOtpResponse));
		}
	} catch (error) {
		yield put(setSendOtpError(error));
	}
}

function* verifyRequestOtp(
	action: PayloadAction<VerifyRequestOtpPayload>
): Generator<object, void, VerifyRequestOtpResponse> {
	try {
		const otpNo = action.payload.otp;
		const token: string | VerifyRequestOtpResponse = yield select(
			(state: RootState) => state.authSlice.sendOtpData.result.token
		);
		const accessToken: string = typeof token === "string" ? token : "";
		const verifyOtpResponse: VerifyRequestOtpResponse = yield call(
			authService.getVerifyOtp,
			{
				otpNo,
				token: accessToken
			}
		);

		if (verifyOtpResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.reset, SCREENS.DASHBOARD);
			yield put(setRoleName(verifyOtpResponse.result.userData.roleName));
			yield put(setVerifyOtpResponse(verifyOtpResponse));
		}
	} catch (error) {
		yield put(setVerifyOtpError(error));
	}
}

function* verifyRequestEmail(
	action: PayloadAction<VerifyRequestEmailPayload>
): Generator<object, void, RequestEmailPasswordResponse> {
	try {
		const userEmail = action.payload.userEmail;
		const userPassword = action.payload.userPassword;
		const verifyRequestEmailResponse: RequestEmailPasswordResponse = yield call(
			authService.getVerifyEmail,
			{
				userEmail,
				userPassword
			}
		);
		if (verifyRequestEmailResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.reset, SCREENS.DASHBOARD);
			yield put(
				setRoleName(verifyRequestEmailResponse.result.userData.roleName)
			);
			yield put(setVerifyEmailResponse(verifyRequestEmailResponse));
		}
	} catch (error) {
		yield put(setVerifyEmailError(error));
	}
}

function* forgotPasswordRequest(
	action: PayloadAction<ForgotPasswordRequestPayload>
): Generator<object, void, RequestForgotPasswordResponse> {
	try {
		const email = action.payload.email;
		const forgotPasswordResponse: RequestForgotPasswordResponse = yield call(
			authService.getForgotPassword,
			{
				email
			}
		);

		if (forgotPasswordResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(showSnackbar, {
				title: forgotPasswordResponse.message,
				type: "success"
			});
			yield put(setForgotPasswordResponse(forgotPasswordResponse));
		}
	} catch (error) {
		yield put(setForgotPasswordError(error));
	}
}

function* requestSignOut(): Generator<object, void, void> {
	yield put(setVerifyEmailResponse({}));
	yield put(setVerifyOtpResponse({}));
	yield call(NavigatorService.reset, SCREENS.LOGIN_OTP_SCREEN);
}

export function* watchGetAuth(): Generator<object, void, void> {
	yield takeLatest(AuthActionTypes.SEND_OTP_REQUEST, sendRequestOtp);
	yield takeLatest(AuthActionTypes.VERIFY_OTP_REQUEST, verifyRequestOtp);
	yield takeLatest(AuthActionTypes.VERIFY_EMAIL_REQUEST, verifyRequestEmail);
	yield takeLatest(
		AuthActionTypes.FORGOT_PASSWORD_REQUEST,
		forgotPasswordRequest
	);
	yield takeLatest(AuthActionTypes.RRQUEST_LOGOUT, requestSignOut);
}
