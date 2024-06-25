import {BASE_URL} from "./appConfig";

export const API_URL = {
	SEND_OTP: `${BASE_URL}auth/signin-otp`,
	VERIFY_OTP: `${BASE_URL}auth/verify-otp`,
	VERIFY_EMAIL: `${BASE_URL}auth/signin-email`,
	FORGOT_PASSWORD: `${BASE_URL}auth/forgot-password`,
	FACULTY_TIME_TABLE: `${BASE_URL}faculty-timetable/`,
	USER_ID:`${BASE_URL}user/`,
	FACULTY_ATTENDANCE_LIST:`${BASE_URL}faculty/attendance-list/`,
	FACULTY_DETAILS:`${BASE_URL}faculty/details/`,
	STUDENT_ATTDENDANCE_LIST:`${BASE_URL}faculty/take-attendance`,
	USER_LOGOUT:`${BASE_URL}auth/logout`,
};
