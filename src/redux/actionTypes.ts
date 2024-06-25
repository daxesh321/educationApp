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
	SET_FORGOT_PASSWORD_ERROR = "auth/setForgotPasswordError",

	USER_REQUEST_LOGOUT = "auth/requestUserLogout",
	SET_USER_LOGOUT_RESPONSE = "auth/setUserLogoutResponse",
	SET_USER_LOGOUT_ERROR = "auth/setUserLogoutError"
}

enum FacultyActionTypes {
	GET_FACULTY_TIMETABLE_DATA_REQUEST = "faculty/getFacultyTimeTableByIdRequest",
	SET_FACULTY_TIMETABLE_DATA_RESPONSE = "faculty/setFacultyTimeTableDataResponse",
	SET_FACULTY_TIMETABLE_ERROR = "faculty/setFacultyTimeTableError",

	GET_FACULTY_ATTENDANCE_LIST_DATA_REQUEST = "faculty/getFacultyAttendanceListRequest",
	SET_FACULTY_ATTENDANCE_LIST_DATA_RESPONSE = "faculty/setFacultyAttendanceListResponse",
	SET_FACULTY_ATTENDANCE_LIST_ERROR = "faculty/setFacultyAttendanceListError",

	GET_FACULTY_DETAILS_DATA_REQUEST = "faculty/getFacultyDetailsRequest",
	SET_FACULTY_DETAILS_DATA_RESPONSE = "faculty/setFacultyDetailsResponse",
	SET_FACULTY_DETAILS_DATA_ERROR = "faculty/setFacultyTDetailsError"
}

enum UserDataByIdActionTypes {
	GET_USER_DATA_BY_ID_REQUEST = "user/getUserDataById",
	SET_USER_DATA_BY_ID_RESPONSE = "user/setUserDataByIdResponse",
	SET_USER_DATA_BY_ID_ERROR = "user/setUserDataByIdError"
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
	FacultyActionTypes,
	UserDataByIdActionTypes
};
