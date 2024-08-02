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
	facultyId:string;
	studentID:string;
	result: {
		accessToken: string;
		refreshToken: string;
		userData: {
			userRole: string;
			roleName: string;
			mobileAccess: true;
			userPermission: [];
			
		},
		studentId: string;
		facultyId: string;
	};
}

export interface RequestForgotPasswordResponse {
	code: number;
	message: string;
	result: object;
	status: boolean;
}

export interface RequestUserLogoutResponse {
	status: boolean;
	message: string;
	code: number;
	result: Array<object>;
}

export interface RequestEmailPasswordResponse {
	status: boolean;
	code: number;
	message: string;
	result: {
		accessToken: string;
		refreshToken: string;
		permissions: [];
		userData: {
			userRole: string;
			userEmail: string;
			roleName: string;
			mobileAccess: true;
		};
		studentId: string;
		facultyId: string;
	};
}
