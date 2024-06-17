export interface RequestOtpResponse {
	code: number;
	message: string;
	result: {
		token: string;
	};
	status: boolean;
}

export interface VerifyRequestOtpResponse {
	code: number;
	message: string;
	result: {
	  accessToken: string;
	  refreshToken: string;
	  userData: {
		mobileAccess: boolean;
		roleName: string;
		userId: string;
		userPermission: any[];
		userRole: string;
	  }
	};
	status: boolean;
}

export interface RequestForgotPasswordResponse {
	
		code: number;
		message: string;
		result: object;
		status: boolean;

}

export interface RequestEmailPasswordResponse {
	code: number;
	message: string;
	result: {
	  accessToken: string;
	  refreshToken: string;
	  permissions:any[]
	  userData: {
		mobileAccess: boolean;
		roleName: string;
		userId: string;
		userRole: string;
		userEmail:string
	  }
	};
	status: boolean;
	};

