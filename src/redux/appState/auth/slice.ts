
import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {
	AuthTokenState,
	ErrorsState,
	ForgotPasswordState,
	SendOtpState,
	UserLogoutState,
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

	roleName: string;
	userId: string | null;
	authToken:AuthTokenState;
	
	userPermission:Array<string>,

	userLogoutData: UserLogoutState;
	userLogoutLoading: boolean;
	userLogoutError: ErrorsState;

	authRefreshTokenData:any;
	authRefreshTokenLoading:boolean;
	authRefreshTokenError:ErrorsState;
	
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
		status: false,
		code: 0,
		message: "",
		facultyId: "",
		studentID: "",
		result: {
			accessToken:
			"",
			permissions: [],
			refreshToken:
				"",
			userData: {
				userRole: "",
				roleName: "",
				mobileAccess: false,
				userPermission: [],
				userId:''
			},
		}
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
			permissions: [],
			accessToken: "",
			refreshToken: "",
			facultyId: "",
			studentID: "",
			userData: {
				mobileAccess: false,
				roleName: "",
				userId: "",
				userRole: "",
				userEmail: ""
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
	roleName: "",
	userId: null,
	authToken:{
		accessToken:'',
		refreshToken:''
	},
	userPermission:[],
	userLogoutData: {
		status: false,
		code: 0,
		message: "",
		result: []
	},
	userLogoutLoading: false,
	userLogoutError: {
		message: "",
		code: 0,
		errorData: {}
	},
	authRefreshTokenData:{
		refreshToken:""
	},
	authRefreshTokenError:{
		message: "",
		code: 0,
		errorData: {}
	},
	authRefreshTokenLoading:false,
	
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
			state.forgotPasswordLoading = true;
			state.forgotPasswordErrors = authInitialState.forgotPasswordErrors;
		},
		setForgotPasswordResponse: (state, action) => {
			state.forgotPasswordLoading = false;
			state.forgotPasswordData = action.payload;
			state.forgotPasswordErrors = authInitialState.forgotPasswordErrors;
		},
		setForgotPasswordError: (state, action) => {
			state.forgotPasswordLoading = false;
			state.forgotPasswordErrors = action.payload;
		},
		setRoleName: (state, action) => {
			state.roleName = action.payload;
		},
		setUserId: (state, action) => {
			state.userId = action.payload;
		},
		setAuthToken:(state,action)=>{
			state.authToken = action.payload;
		},
		setUserPermission:(state,action)=>{
			state.userPermission = action.payload;
		},
		requestUserLogout: (state) => {
			state.userLogoutError = authInitialState.userLogoutError;
			state.userLogoutLoading = true;
		},
		setUserLogoutResponse: (state, action) => {
			state.userLogoutData = action.payload;
			state.userLogoutLoading = false;
		},
		setUserLogoutError: (state, action) => {
			state.userLogoutError = action.payload;
			state.userLogoutLoading = false;
		},
		getAuthRefreshAccessTokenRequest: state => {
			state.authRefreshTokenLoading = true;
			state.authRefreshTokenError = authInitialState.authRefreshTokenError;
		},
		setAuthRefreshAccessTokenResponse: (state, action) => {
			state.authRefreshTokenLoading = false;
			state.authRefreshTokenData = action.payload;
			state.authRefreshTokenError = authInitialState.authRefreshTokenError;
		},
		setAuthRefreshAccessTokenError: (state, action) => {
			state.authRefreshTokenLoading = false;
			state.authRefreshTokenError = action.payload;
		},
		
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
	setRoleName,
	setUserId,
	requestUserLogout,
	setUserLogoutError,
	setUserLogoutResponse,
	getAuthRefreshAccessTokenRequest,
	setAuthRefreshAccessTokenError,
	setAuthRefreshAccessTokenResponse,
	setAuthToken,
	 setUserPermission
} = authSlice.actions;
export default authSlice.reducer;
