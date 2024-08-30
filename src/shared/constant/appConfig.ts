import Config from "react-native-config";

export const BASE_URL: string = Config.BASE_URL;
export const RAZORPAY_KEY_ID: string = Config.RAZORPAY_KEY_ID;
export const OTP_TIME = {MAXIMUM_OTP_TIME: 30};
export const REG_X = {
	ACCEPT_NUMERIC: /\D/g,
	EMAIL: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
	PASSWORD:
		/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
	ACCEPT_TEN_DIGIT_NUMBER: /^\d{10}$/,
	REG_X_REMOVE_UNDERSCORE: /_/g,
	REG_X_REMOVE_PDF_EXTENSTION: /\.[^/.]+$/,
	REG_X_REMOVE_QUESTION_NUMBER_MCQ: /^\d+\.\s*/
};
export const INITIAL_TIME = 15 * 60;
export const OTP_CELL_COUNT = 4;

export const NOTIFICATION_TYPE = {
	DASHBOARD: "dashboard"
};
export const enum DATE_FORMAT {
	DDMMYYYY = "DD/MM/YYYY",
	YYYYMMDD = "YYYY/MM/DD",
	YYYY_MM_DD = "YYYY-MM-DD",
	MMM_TO_YYYY_MM_DD = "MMM_TO_YYYY_MM_DD",
	YYYY_MM_DD_HH_MM = "YYYY-MM-DD HH:mm",
	MMM = "MMM",
	YYYY = "YYYY",
	DDD_MMM_DD = "ddd, MMM DD",
	DDMMMYYYY = "DD MMM YYYY",
	DDMMM = "DD MMM",
	DDDD_DD_MMM_YYYY = "dddd, DD MMM YYYY",
	MMM_YYYY = "MMM YYYY",
	DD = "dd",
	DDD = "ddd",
	HH_MM = "HH:MM"
}

export const enum TIME_FORMAT {
	HHMM = "HH:mm",
	HHMMSS = "HH:mm:ss",
	HHMMSS_AM_PM = "hh:mm:ss A",
	HHMM_AM_PM = "hh:mm A",
	HHMMSS_24HR = "HH:mm:ss",
	HHMM_24HR = "HH:mm",
	HHMMSSMS = "HH:mm:ss.SSS",
	HHMMSS_AMPM = "hh:mm:ss a",
	HHMM_AMPM = "hh:mm a",
	HH = "HH",
	MM = "mm",
	SS = "ss",
	HH_AM_PM = "hh A",
	HH_24HR = "HH"
}

export const enum APP_PERMISSION {
	FACULTY_DASHBOARD = "FACULTY_DASHBOARD",
	VIEW_FACULTY_PROFILE = "VIEW_FACULTY_PROFILE",
	STUDENT_DASHBOARD = "STUDENT_DASHBOARD",
	VIEW_COURSE_DETAIL = "VIEW_COURSE_DETAIL",
	VIEW_STUDENT_FEES = "VIEW_STUDENT_FEES",
	VIEW_STUDENT_EXAM = "VIEW_STUDENT_EXAM"
}

export const enum FEES_INSTAMENT_TYPE {
	FIRST_INSTALMENT = "1st Instalment"
}

export const enum PAYMENT_STATUS {
	PAID = "paid",
	SUCCESS = "success",
	FAILED = "failed",
	NULL = "null"
}

export const enum DATE_MONTH_YEAR_FORMAT_TYPE {
	DATE = "DATE",
	YEAR = "YEAR",
	MONTH = "MONTH",
	DAY = "DAY"
}

export const enum LOGIN_ROLE_ID_TYPE {
	ADMIN = "admin",
	FACULTY = "faculty",
	STUDENT = "student"
}

export enum ERROR_TYPE {
	AUTH_TOKEN_EXPIRED = "Auth Token Expired",
	PROFILE_PHOTO_NOT_FOUND = "Profile Photo Not Found"
}
