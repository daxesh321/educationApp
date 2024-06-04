import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {
	ErrorsState,
	ForgotPasswordState,
	SendOtpState,
	VerifyEmailState,
	VerifyOtpState
} from "./sliceModal";

export interface AuthInitialState {
	sendOtpData: SendOtpState;
	sendOtpLoading: boolean;
	sendOtpErrors: ErrorsState;

	verifyOtpData: VerifyOtpState;
	verifyOtpLoading: boolean;
	verifyOtpErrors: ErrorsState;

	verifyEmailData: VerifyEmailState;
	verifyEmailLoading: boolean;
	verifyEmailErrors: ErrorsState;

	forgotPasswordData: ForgotPasswordState;
	forgotPasswordLoading: boolean;
	forgotPasswordErrors: ErrorsState;

	roleName:string
}

const authInitialState: AuthInitialState = {
	sendOtpData: {
		code: 0,
		message: "",
		result: {
			token: ""
		},
		status: false
	},
	sendOtpLoading: false,
	sendOtpErrors: {
		message: "",
		code: 0,
		errorData: {}
	},

	verifyOtpData: {
		code: 0,
		message: "",
		result: {
		  accessToken: "",
		  refreshToken: "",
		  userData: {
			mobileAccess: false,
			roleName:"",
			userId: "",
			userPermission: [], // Adjust based on the actual structure of userPermission
			userRole:"",
		  }
		},
		status: false
	},
	verifyOtpLoading: false,
	verifyOtpErrors: {
		message: "",
		code: 0,
		errorData: {}
	},

	verifyEmailData: {
		code: 0,
		message: "",
		result: {
		  accessToken: "",
		  refreshToken: "",
		  userData: {
			mobileAccess: false,
			roleName:"",
			userId: "",
			userPermission: [],
			userRole:"",
		  }
		},
		status: false
	},
	verifyEmailLoading: false,
	verifyEmailErrors: {
		message: "",
		code: 0,
		errorData: {}
	},

	forgotPasswordData: {
		code: 0,
		message: "",
		result: {},
		status: false
	},
	forgotPasswordLoading: false,
	forgotPasswordErrors: {
		message: "",
		code: 0,
		errorData: {}
	},
	roleName:''
};

export const authSlice = createSlice({
	name: SLICE_NAME.AUTH,
	initialState: authInitialState,
	reducers: {
		sendOtpRequest: (state, action) => {
			state.sendOtpLoading = true;
			state.sendOtpErrors = authInitialState.sendOtpErrors;
		},
		setSendOtpResponse: (state, action) => {
			state.sendOtpLoading = false;
			state.sendOtpData = action.payload;
			state.sendOtpErrors = authInitialState.sendOtpErrors;
		},
		setSendOtpError: (state, action) => {
			state.sendOtpLoading = false;
			state.sendOtpErrors = action.payload;
		},
		verifyOtpRequest: (state, action) => {
			state.verifyOtpLoading = true;
			state.verifyOtpErrors = authInitialState.verifyOtpErrors;
		},
		setVerifyOtpResponse: (state, action) => {
			state.verifyOtpLoading = false;
			state.verifyOtpData = action.payload;
			state.verifyOtpErrors = authInitialState.verifyOtpErrors;
		},
		setVerifyOtpError: (state, action) => {
			state.verifyOtpLoading = false;
			state.verifyOtpErrors = action.payload;
		},

		verifyEmailRequest: (state, action) => {
			state.verifyEmailLoading = true;
			state.verifyEmailErrors = authInitialState.verifyEmailErrors;
		},
		setVerifyEmailResponse: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailData = action.payload;
			state.verifyEmailErrors = authInitialState.verifyEmailErrors;
		},
		setVerifyEmailError: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailErrors = action.payload;
		},

		forgotPasswordRequest: (state, action) => {
			state.verifyEmailLoading = true;
			state.verifyEmailErrors = authInitialState.forgotPasswordErrors;
		},
		setForgotPasswordResponse: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailData = action.payload;
			state.verifyEmailErrors = authInitialState.forgotPasswordErrors;
		},
		setForgotPasswordError: (state, action) => {
			state.verifyEmailLoading = false;
			state.verifyEmailErrors = action.payload;
		},
		setRoleName: (state, action) => {
			state.roleName = action.payload;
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
	setForgotPasswordResponse,
	setRoleName
} = authSlice.actions;
export default authSlice.reducer;
