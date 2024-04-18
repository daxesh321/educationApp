enum AuthActionTypes {
	SEND_OTP_REQUEST = "auth/sendOtpRequest",
	SET_SEND_OPT_RESPONSE = "auth/setSendOtpResponse",
	SET_SEND_OTP_ERROR = "auth/setSendOtpError",

	VERIFY_OTP_REQUEST = "auth/verifyOtpRequest",
	SET_VERIFY_OPT_RESPONSE = "auth/setVerifyOtpResponse",
	SET_VERIFY_OTP_ERROR = "auth/setVerifyOtpError",

	VERIFY_EMAIL_REQUEST = "auth/verifyEmailRequest",
	SET_VERIFY_EMAIL_RESPONSE = "auth/setVerifyEmailResponse",
	SET_VERIFY_EMAIL_ERROR = "auth/setVerifyEmailError"
}

export {AuthActionTypes};
