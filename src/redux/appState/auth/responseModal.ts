export interface RequestOtpResponse {
	code: number;
	message: string;
	result: {
		token: string;
	};
	status: boolean;
}

export interface VerifyRequestOtpResponse {
		status: boolean;
		code: number;
		message: string;
		result: {
			accessToken: string;
			refreshToken: string;
			userPermission: [];
		};
}

export interface RequestForgotPasswordResponse {
	
		code: number;
		message: string;
		result: object;
		status: boolean;

}

export interface RequestEmailPasswordResponse {
	status: boolean;
		code: number;
		message: string;
		result: {
			accessToken: string;
			refreshToken: string;
			permissions: [];
		};
	};

