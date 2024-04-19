export interface RequestOtpResponse {
	data: {
		code: number;
		message: string;
		result: {
			token: string;
		};
		status: boolean;
	};
}

export interface VerifyRequestOtpResponse {
	data: {
		status: boolean;
		code: number;
		message: string;
		result: {
			accessToken: string;
			refreshToken: string;
			userPermission: [];
		};
	};
}

export interface RequestForgotPasswordResponse {
	data: {
		code: number;
		message: string;
		result: object;
		status: boolean;
	};
}

export interface RequestEmailPasswordResponse {
	data: {
		status: boolean;
		code: number;
		message: string;
		result: {
			accessToken: string;
			refreshToken: string;
			permissions: [];
		};
	};
}
