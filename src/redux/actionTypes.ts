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
	SET_USER_LOGOUT_ERROR = "auth/setUserLogoutError",

	GET_AUTH_REFRESH_TOKEN_REQUEST = "auth/getAuthRefreshAccessTokenRequest",
	SET_AUTH_REFRESH_TOKEN_RESPONSE = "auth/setAuthRefreshAccessTokenResponse",
	SET_AUTH_REFRESH_TOKEN_ERROR = "auth/setAuthRefreshAccessTokenError",
}

enum FacultyActionTypes {
	GET_FACULTY_TIMETABLE_DATA_REQUEST = "faculty/getFacultyTimeTableByIdRequest",
	SET_FACULTY_TIMETABLE_DATA_RESPONSE = "faculty/setFacultyTimeTableDataResponse",
	SET_FACULTY_TIMETABLE_ERROR = "faculty/setFacultyTimeTableError",

	GET_FACULTY_BILLIMG_DATA_REQUEST = "faculty/getFacultyBillingRequest",
	SET_FACULTY_BILLING_DATA_RESPONSE = "faculty/setFacultyTimeTableDataResponse",
	SET_FACULTY_BILLING_ERROR = "faculty/setFacultyTimeTableError",


	GET_FACULTY_ATTENDANCE_LIST_DATA_REQUEST = "faculty/getFacultyAttendanceListRequest",
	SET_FACULTY_ATTENDANCE_LIST_DATA_RESPONSE = "faculty/setFacultyBillingDataResponse",
	SET_FACULTY_ATTENDANCE_LIST_ERROR = "faculty/setFacultyBillingError",

	GET_FACULTY_DETAILS_DATA_REQUEST = "faculty/getFacultyDetailsRequest",
	SET_FACULTY_DETAILS_DATA_RESPONSE = "faculty/setFacultyDetailsResponse",
	SET_FACULTY_DETAILS_DATA_ERROR = "faculty/setFacultyDetailsError",

	GET_TAKE_ATTENDANCE_REQUEST = "faculty/getTakeAttendenceRequest",
	SET_TAKE_ATTENDANCE_DATA_RESPONSE = "faculty/setTakeAttendanceResponse",
	SET_TAKE_ATTENDANCE_DATA_ERROR = "faculty/setTakeAttendanceError",

	UPDATE__ATTENDANCE_REQUEST = "faculty/getFacultyAttendanceUpdateListRequest",
	SET_UPDATE_ATTENDANCE_DATA_RESPONSE = "faculty/setFacultyAttendanceUpdateListResponse",
	SET_UPDATE_ATTENDANCE_DATA_ERROR = "faculty/setFacultyAttendanceUpdateListError",
}

enum StudentActionTypes{
	GET_STUDENT_TIMETABLE_DATA_REQUEST = "student/getStudentTimeTableRequest",
	SET_STUDENT_TIMETABLE_DATA_RESPONSE = "student/setStudentTimeTableDataResponse",
	SET_STUDENT_TIMETABLE_ERROR = "student/setStudentTimeTableError",


	GET_STUDENT_MARK_DATA_REQUEST = "student/getStudentMarkRequest",
	SET_STUDENT_MARK_DATA_RESPONSE = "student/setStudentMarkDataResponse",
	SET_STUDENT_MARK_ERROR = "student/ setStudentMarkError",

	GET_STUDENT_DETAILS_DATA_REQUEST = "student/getStudentDetailsRequest",
	SET_STUDENT_DETAILS_DATA_RESPONSE = "student/setStudentDetailsResponse",
	SET_STUDENT_DETAILS_DATA_ERROR = "student/setStudentDetailsError",

	GET_STUDENT_COURSE_DETAILS_DATA_REQUEST = "student/getStudentCourseDetailsRequest",
	SET_STUDENT_COURSE_DETAILS_DATA_RESPONSE = "student/setStudentCourseDetailsResponse",
	SET_STUDENT_COURSE_DETAILS_DATA_ERROR = "student/setStudentCourseDetailsError",

	GET_STUDENT_PRACTICE_EXAM_LIST_REQUEST = "student/getStudentPracticeExamListRequest",
	SET_STUDENT_PRACTICE_EXAM_LIST_RESPONSE = "student/setStudentPracticeExamListResponse",
	SET_STUDENT_PRACTICE_EXAM_LIST_ERROR = "student/setStudentPracticeExamListError",

	GET_STUDENT_ONLINE_EXAM_LIST_REQUEST = "student/getStudentOnlineExamListRequest",
	SET_STUDENT_ONLINE_EXAM_LIST_RESPONSE = "student/setStudentOnlineExamListResponse",
	SET_STUDENT_ONLINE_EXAM_LIST_ERROR = "student/setStudentOnlineExamListError",

	GET_STUDENT_ONLINE_EXAM_SUBMIT_REQUEST = "student/getStudentOnlineExamSubmitRequest",
	SET_STUDENT_ONLINE_EXAM_SUBMIT_RESPONSE = "student/setStudentOnlineExamSubmitResponse",
	SET_STUDENT_ONLINE_EXAM_SUBMIT_ERROR = "student/setStudentOnlineExamSubmitError",

	GET_STUDENT_FEES_HISTORY_DATA_REQUEST = "student/getStudentFeesHistoryDataRequest",
	SET_STUDENT_FEES_DATA_RESPONSE = "student/getStudentFeesHistoryDataResponse",
	SET_STUDENT_FEES_HISTORY_DATA_ERROR = "student/getStudentFeesHistoryDataError",
	

	CREATE_STUDENT_FEES_ORDER_ID_DATA_REQUEST = "student/createStudentFeesOrderIdDataRequest",
	SET_STUDENT_FEES_ORDER_IDDATA_RESPONSE = "student/getStudentFeesHistoryDataResponse",
	SET_STUDENT_FEES_ORDER_ID_DATA_ERROR = "student/setStudentFeeOrderIdDataError",

	CREATE_STUDENT_TOPIC_VIDEO_REQUEST = "student/createStudentTopicVideoUrlRequest",
	SET_STUDENT_TOPIC_VIDEO_RESPONSE = "student/setStudentTopicVideoUrlResponse",
	SET_STUDENT_TOPIC_VIDEO_ERROR = "student/setStudentTopicVideoUrlError",

	GET_UPDATE_STUDENT_ACADEMIC_DETAILS_REQUEST = "student/updateStudentAcademicDetailsDataRequest",
	SET_STUDENT_ACADEMIC_DETAILS_RESPONSE = "student/setStudentAcademicDetailsDataResponse",
	SET_STUDENT_ACADEMIC_DETAILS_ERROR = "student/setStudentAcademicDetailsDataError",


	SET_PAYMENT_CALLBACK_STUNDENT_REQUEST = "student/setPaymentCallbackStudentRequest",
	SET_PAYMENT_CALLBACK_STUNDENT_RESPONSE = "student/setPaymentCallbackStudentResponse",
	SET_PAYMENT_CALLBACK_STUNDENT_ERROR = "student/setPaymentCallbackStudentError",

SET_STUNDENT_ONLINE_END_EXAM_REQUEST = "student/setOnlineStudnetEndExamRequest",
SET_STUNDENT_ONLINE_END_EXAM_RESPONSE = "student/setOnlineStudnetEndExamResponse",
SET_STUNDENT_ONLINE_END_EXAM_ERROR = "student/setOnlineStudnetEndExamError",
}

enum AdminActionTypes{
	GET_ADMIN_DASHBOARD_DATA_REQUEST = "admin/getadminDashboardRequest",
	SET_ADMIN_DASHBOARD_DATA_RESPONSE = "admin/setadminDashboardDataResponse",
	SET_ADMIN_DASHBOARD_ERROR = "admin/setadminDashboardDataError",

	

}
enum UserDataByIdActionTypes {
	SET_PROFILE_IMAGE_REQUEST = "user/uploadProfileImageRequest",
	SET_PROFILE_IMAGE_RESPONSE = "user/setProfileImageResponse",
	SET_PROFILE_IMAGE_ERROR = "user/setProfileImageError",

	GET_PROFILE_IMAGE_URL_REQUEST = "user/getProfileImageUrlRequest",
	SET_PROFILE_IMAGE_URL_RESPONSE = "user/setProfileImageUrlResponse",
	SET_PROFILE_IMAGE_URL_ERROR = "user/setProfileImageUrlError"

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
	UserDataByIdActionTypes,
	StudentActionTypes,
	AdminActionTypes
};
