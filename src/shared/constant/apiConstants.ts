import {BASE_URL} from "./appConfig";

export const API_URL = {
	SEND_OTP: `${BASE_URL}auth/signin-otp`,
	VERIFY_OTP: `${BASE_URL}auth/verify-otp`,
	VERIFY_EMAIL: `${BASE_URL}auth/signin-email`,
	FORGOT_PASSWORD: `${BASE_URL}auth/forgot-password`,
	FACULTY_TIME_TABLE: `${BASE_URL}faculty-timetable/`,
	FACULTY_ATTENDANCE_LIST:`${BASE_URL}faculty/attendance-list/`,
	FACULTY_DETAILS:`${BASE_URL}faculty/details/`,
	STUDENT_TIME_TABLE_DETAILS:`${BASE_URL}student/`,
	STUDENT_DETAILS:`${BASE_URL}student/`,	
	STUDENT_COURSE_DETAILS:`${BASE_URL}student/course/`,	
	STUDENT_ATTDENDANCE_LIST:`${BASE_URL}faculty/take-attendance`,
	USER_LOGOUT:`${BASE_URL}auth/logout`,
	STUDENT_PRACTICE_EXAM_TOPIC_LIST:`${BASE_URL}student/practice-exam`,
	STUDENT_ONLINE_EXAM_LIST:`${BASE_URL}student/exam-list/`,
	STUDENT_ONLINE_EXAM_SUBMIT:`${BASE_URL}student/online-exam/`,
	STUDENT_UPDATE_ACADEMIC_DETAILS:`${BASE_URL}student/`,
	CREATE_STUDENT_PROFILE_PHOTO:`${BASE_URL}student/`,
	CREATE_FACULTY_PROFILE_PHOTO:`${BASE_URL}faculty/`,
	GET_PROFILE_PHOTO:`${BASE_URL}student/`,
};
