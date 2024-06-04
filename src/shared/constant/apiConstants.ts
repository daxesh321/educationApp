import {BASE_URL} from "./appConfig";

export const API_URL = {
	SEND_OTP: `${BASE_URL}auth/signin-otp`,
	VERIFY_OTP: `${BASE_URL}auth/verify-otp`,
	VERIFY_EMAIL: `${BASE_URL}auth/signin-password`,
	FORGOT_PASSWORD: `${BASE_URL}auth/forgot-password`,
	FACULTY_TIME_TABLE: `${BASE_URL}faculty-timetable/`
};
