/**
 * Represents the state structure for sending OTP.
 */
export interface SendOtpState {
	code: number;
	message: string;
	result: {
		token: string;
	};
	status: boolean;
}

/**
 * Represents the state structure for verifying OTP.
 */
export interface VerifyOtpState {
	code: number;
	message: string;
	facultyId: "";
	studentID: "";
	result: {
		accessToken: string;
		refreshToken: string;
		permissions: [];
		userData: {
			mobileAccess: boolean;
			roleName: string;
			userId: string;
			userPermission: Array<object>; // Adjust based on the actual structure of userPermission
			userRole: string;
		};
	};
	status: boolean;
}

/**
 * Represents the state structure for verifying email.
 */
export interface VerifyEmailState {
	code: number;
	message: string;
	result: {
		accessToken: string;
		refreshToken: string;
		permissions: [];
		facultyId: "";
		studentID: "";
		userData: {
			mobileAccess: boolean;
			roleName: string;
			userId: string;
			userRole: string;
			userEmail: string;
		};
	};
	status: boolean;
}

/**
 * Represents the state structure for handling forgot password functionality.
 */
export interface ForgotPasswordState {
	code: number;
	message: string;
	result: object;
	status: boolean;
}

export interface AuthTokenState {
	accessToken: string;
	refreshToken: string;
}

/**
 * Represents the state structure for handling errors.
 */
export interface ErrorsState {
	message: string;
	code: number;
	errorData: object;
}

export interface UserLogoutState {
	status: boolean;
	code: number;
	message: string;
	result: Array<object>;
}
