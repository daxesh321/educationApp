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
    status: boolean;
    code: number;
    message: string;
    result: {
        accessToken: string;
        refreshToken: string;
        userPermission: [];
    };
}

/**
 * Represents the state structure for verifying email.
 */
export interface VerifyEmailState {
    status: boolean;
    code: number;
    message: string;
    result: {
        accessToken: string;
        refreshToken: string;
        permissions: [];
    };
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

/**
 * Represents the state structure for handling errors.
 */
export interface ErrorsState {
    message: string;
    code: number;
    errorData: object;
}


