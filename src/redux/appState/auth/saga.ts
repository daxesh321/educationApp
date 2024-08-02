import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setAuthRefreshAccessTokenError,
	setAuthRefreshAccessTokenResponse,
	setAuthToken,
	setForgotPasswordError,
	setForgotPasswordResponse,
	setRoleName,
	setSendOtpError,
	setSendOtpResponse,
	setUserId,
	setUserLogoutError,
	setUserLogoutResponse,
	setUserPermission,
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
	RequestEmailPasswordResponse,
	RequestUserLogoutResponse
} from "./responseModal";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {showSnackbar} from "@shared/components/customSnackBar";
import {PayloadAction} from "@reduxjs/toolkit";
import {VerifyEmailState} from "./sliceModal";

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
			const {result} = verifyOtpResponse;
			const id = result.facultyId || result.studentId;
			yield put(setUserId(id));
			yield put(
				setAuthToken({
					accessToken: result.accessToken,
					refreshToken: result.refreshToken
				})
			);
			yield put(
				setUserPermission(result.userData.userPermission)
			);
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
		const {userEmail, userPassword} = action.payload;
		const verifyRequestEmailResponse: RequestEmailPasswordResponse = yield call(
			authService.getVerifyEmail,
			{userEmail, userPassword}
		);


		if (verifyRequestEmailResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			const {result} = verifyRequestEmailResponse;
			const id = result.facultyId || result.studentId;
			yield put(setUserId(id));
			yield put(
				setAuthToken({
					accessToken: result.accessToken,
					refreshToken: result.refreshToken
				})
			);
			yield put(
				setUserPermission(result.permissions)
			);
			yield put(setRoleName(result.userData.roleName));
			yield put(setVerifyEmailResponse(verifyRequestEmailResponse));
			yield call(NavigatorService.reset, SCREENS.DASHBOARD);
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

function* requestSignOut(): Generator<object, void, any> {
	try {
		const verifyOtpToken = yield select(
			(state: RootState) => state.authSlice?.verifyOtpData?.result?.accessToken
		);
		const verifyEmailToken = yield select(
			(state: RootState) =>
				state.authSlice?.verifyEmailData?.result?.accessToken
		);
		const loginToken = verifyOtpToken || verifyEmailToken;
		const userLogoutResponse: RequestUserLogoutResponse = yield call(
			authService.userlogout,
			{
				token: loginToken
			}
		);
		if (userLogoutResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			try {
				yield put(setUserLogoutResponse(userLogoutResponse));
				yield put(setVerifyEmailResponse({}));
				yield put(setVerifyOtpResponse({}));
				yield put(setAuthToken({}));
				yield call(NavigatorService.reset, SCREENS.LOGIN_OTP_SCREEN);
			} catch (err) {}
		}
	} catch (error) {
		yield put(setUserLogoutError(error));
	}
}

function* getAuthRefreshTokenData(): Generator<object, void, any> {
	try {
		const verifyOtpRefreshToken = yield select(
			(state: RootState) => state.authSlice?.verifyOtpData?.result?.refreshToken
		);
		const verifyEmailRefreshToken = yield select(
			(state: RootState) =>
				state.authSlice?.verifyEmailData?.result?.refreshToken
		);
		const refreshToken = verifyOtpRefreshToken || verifyEmailRefreshToken;
		const authRefreshTokenResponse: any = yield call(
			authService.getAuthRefreshToken,
			refreshToken
		);
		if (authRefreshTokenResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setAuthRefreshAccessTokenResponse(authRefreshTokenResponse));
		}
	} catch (error) {
		yield put(setAuthRefreshAccessTokenError(error));
	}
}

export function* watchGetAuth(): Generator<object, void, void> {
	yield takeLatest(AuthActionTypes.SEND_OTP_REQUEST, sendRequestOtp);
	yield takeLatest(AuthActionTypes.VERIFY_OTP_REQUEST, verifyRequestOtp);
	yield takeLatest(AuthActionTypes.VERIFY_EMAIL_REQUEST, verifyRequestEmail);
	yield takeLatest(
		AuthActionTypes.FORGOT_PASSWORD_REQUEST,
		forgotPasswordRequest
	);
	yield takeLatest(AuthActionTypes.USER_REQUEST_LOGOUT, requestSignOut);
	yield takeLatest(
		AuthActionTypes.GET_AUTH_REFRESH_TOKEN_REQUEST,
		getAuthRefreshTokenData
	);
}
