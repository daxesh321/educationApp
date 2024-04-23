/**
 * Represents the response structure for sending OTP request.
 */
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

/**
 * Represents the response structure for verifying OTP request.
 */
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

/**
 * Represents the response structure for requesting forgot password functionality.
 */
export interface RequestForgotPasswordResponse {
    data: {
        code: number;
        message: string;
        result: object;
        status: boolean;
    };
}

/**
 * Represents the response structure for requesting password via email.
 */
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
