import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setForgotPasswordError,
	setForgotPasswordResponse,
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
import {errorHandling} from "@utils/errorHandling";
import {API_RESPONSE_MESSAGE} from "@shared/constant/appConfig";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {showSnackbar} from "@shared/components/customSnackBar";

interface HandleNavigationParams {
	message: string;
}

function* sendRequestOtp(payload: any): Generator<any, void, any> {
	try {
		const mobileNo = payload.payload.mobileNo;
		const sendOtpResponse: RequestOtpResponse = yield call(
			authService.getSendOtp,
			{mobileNo}
		);
		if (sendOtpResponse.data.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.navigate, SCREENS.VERIFY_OTP_SCREEN, {
				mobileNo
			});
			yield put(setSendOtpResponse(sendOtpResponse.data));
		}
	} catch (error) {
		yield put(setSendOtpError(error));
	}
}

function* verifyRequestOtp(payload: any): Generator<any, void, any> {
	try {
		const otpNo = payload.payload.otp;
		const token = yield select(
			(state: RootState) => state.authSlice.sendOtpData.result.token
		);
		const verifyOtpResponse: VerifyRequestOtpResponse = yield call(
			authService.getVerifyOtp,
			{
				otpNo,
				token
			}
		);
		if (verifyOtpResponse.data.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.navigate, SCREENS.HOME_SCREEN);
			yield put(setVerifyOtpResponse(verifyOtpResponse.data));
		}
	} catch (error) {
		yield put(setVerifyOtpError(error));
	}
}

function* handleNavigation(
	data: HandleNavigationParams
): Generator<any, void, any> {
	switch (data.message) {
		case API_RESPONSE_MESSAGE.USER_ALREADY_LOGGED_IN:
			yield call(errorHandling, data);
			break;
		default:
			NavigatorService.navigate(SCREENS.HOME_SCREEN);
			break;
	}
}

function* verifyRequestEmail(payload: any): Generator<any, void, any> {
	try {
		const userEmail = payload.payload.userEmail;
		const userPassword = payload.payload.userPassword;
		const verifyRequestEmailResponse: RequestEmailPasswordResponse = yield call(
			authService.getVerifyEmail,
			{
				userEmail,
				userPassword
			}
		);

		if (verifyRequestEmailResponse.data.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(handleNavigation, verifyRequestEmailResponse.data);
			yield put(setVerifyEmailResponse(verifyRequestEmailResponse.data));
		}
	} catch (error) {
		yield put(setVerifyEmailError(error));
	}
}

function* forgotPasswordRequest(payload: any): Generator<any, void, any> {
	try {
		const email = payload.payload.email;
		const forgotPasswordResponse: RequestForgotPasswordResponse = yield call(
			authService.getForgotPassword,
			{
				email
			}
		);

		if (forgotPasswordResponse.data.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(showSnackbar, {
				title: forgotPasswordResponse.data.message,
				type: "success"
			});
			yield put(setForgotPasswordResponse(forgotPasswordResponse.data));
		}
	} catch (error) {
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
