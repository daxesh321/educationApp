import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
interface AuthInitialState {
	sendOtpData: any;
	sendOtpLoading: boolean;
	sendOtpErrors: any;
	verifyOtpData: any;
	verifyOtpLoading: boolean;
	verifyOtpErrors: any;
	verifyEmailData: any;
	verifyEmailLoading: boolean;
	verifyEmailErrors: any;
	forgotPasswordData: any;
	forgotPasswordLoading: boolean;
	forgotPasswordErrors: any;
}

const authInitialState: AuthInitialState = {
	sendOtpData: null,
	sendOtpLoading: false,
	sendOtpErrors: null,
	verifyOtpData: null,
	verifyOtpLoading: false,
	verifyOtpErrors: null,
	verifyEmailData: null,
	verifyEmailLoading: false,
	verifyEmailErrors: null,
	forgotPasswordData: null,
	forgotPasswordLoading: false,
	forgotPasswordErrors: null
};

export const authSlice = createSlice({
	name: SLICE_NAME.AUTH,
	initialState: authInitialState,
	reducers: {
		sendOtpRequest: (state, action) => {
			state.sendOtpLoading = true;
			state.sendOtpErrors = null;
		},
		setSendOtpResponse: (state, action) => {
			state.sendOtpLoading = false;
			state.sendOtpData = action.payload;
			state.sendOtpErrors = null;
		},
		setSendOtpError: (state, action) => {
			state.sendOtpLoading = false;
			state.sendOtpErrors = action.payload;
		},
		verifyOtpRequest: (state, action) => {
			state.verifyOtpLoading = true;
			state.verifyOtpErrors = null;
		},
		setVerifyOtpResponse: (state, action) => {
			state.verifyOtpLoading = false;
			state.verifyOtpData = action.payload;
			state.verifyOtpErrors = null;
		},
		setVerifyOtpError: (state, action) => {
			state.verifyOtpLoading = false;
			state.verifyOtpErrors = action.payload;
		},

		verifyEmailRequest: (state, action) => {
			state.verifyEmailLoading = true;
			state.verifyEmailErrors = null;
		},
		setVerifyEmailResponse: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailData = action.payload;
			state.verifyEmailErrors = null;
		},
		setVerifyEmailError: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailErrors = action.payload;
		},

		forgotPasswordRequest: (state, action) => {
			state.verifyEmailLoading = true;
			state.verifyEmailErrors = null;
		},
		setForgotPasswordResponse: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailData = action.payload;
			state.verifyEmailErrors = null;
		},
		setForgotPasswordError: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailErrors = action.payload;
		}
	}
});
export const {
	sendOtpRequest,
	setSendOtpResponse,
	setSendOtpError,
	setVerifyOtpError,
	setVerifyOtpResponse,
	verifyOtpRequest,
	setVerifyEmailError,
	setVerifyEmailResponse,
	verifyEmailRequest,
	forgotPasswordRequest,
	setForgotPasswordError,
	setForgotPasswordResponse
} = authSlice.actions;
export default authSlice.reducer;
