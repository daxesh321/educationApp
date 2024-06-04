enum AuthActionTypes {
	SEND_OTP_REQUEST = "auth/sendOtpRequest",
	SET_SEND_OPT_RESPONSE = "auth/setSendOtpResponse",
	SET_SEND_OTP_ERROR = "auth/setSendOtpError",

	VERIFY_OTP_REQUEST = "auth/verifyOtpRequest",
	SET_VERIFY_OPT_RESPONSE = "auth/setVerifyOtpResponse",
	SET_VERIFY_OTP_ERROR = "auth/setVerifyOtpError",

	VERIFY_EMAIL_REQUEST = "auth/verifyEmailRequest",
	SET_VERIFY_EMAIL_RESPONSE = "auth/setVerifyEmailResponse",
	SET_VERIFY_EMAIL_ERROR = "auth/setVerifyEmailError",

	FORGOT_PASSWORD_REQUEST = "auth/forgotPasswordRequest",
	SET_FORGOT_PASSWORD_RESPONSE = "auth/setForgotPasswordResponse",
	SET_FORGOT_PASSWORD_ERROR = "auth/setForgotPasswordError"
}

enum FacultyTimeTableActionTypes {
	GET_FACULTY_TIMETABLE_DATA_REQUEST = "faculty/getFacultyTimeTableByIdRequest",
	SET_FACULTY_TIMETABLE_DATA_RESPONSE = "faculty/setFacultyTimeTableDataResponse",
	SET_FACULTY_TIMETABLE_ERROR = "faculty/setFacultyTimeTableError"
}

enum ModalWrapperActionTypes {
	GET_REQUEST_SHOW_MODAL = "modalWrapper/getRequestShowModal",
	GET_REQUEST_HIDE_MODAL = "modalWrapper/getRequestHideModal"
}

enum LoaderWrapperActionTypes {
	GET_REQUEST_SHOW_LOADER = "loaderWrapper/getRequestShowLoader",
	GET_REQUEST_HIDE_LOADER = "loaderWrapper/getRequestHideLoader"
}

export {
	AuthActionTypes,
	ModalWrapperActionTypes,
	LoaderWrapperActionTypes,
	FacultyTimeTableActionTypes
};
