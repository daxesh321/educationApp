import {SvgIcons} from "@assets/svg/svgIcons";
import { useState } from "react";

// ? Screens
export enum SCREENS {
	DASHBOARD = "Dashboard",
	LOGIN_SCREEN = "Login",
	LOGIN_OTP_SCREEN = "LoginOtp",
	VERIFY_OTP_SCREEN = "VerifyOtp",
	FORGOT_PASSWORD = "ForgotPassword",
	REPORT_SCREEN = "Report",
	CALENDER_SCREEN = "Calender",
	PAYMNET_SCREEN = "Paymnet",
	PROFILE_SCREEN = "Profile",
	ATTENDANCE_SCREEN="Attendance",
	STUDENT_DASHBOARD="StudentDashboard",
	FAULATY_DASHBOARD="FacultyDashboard",
	ADMIN_DASHBOARD="AdminDashboard",
	STUDENT_PROFILE="StudentProfile",
	FACULTY_PROFILE="FacultyProfile",
	COURSE="Course",
	MCQS="Mcqs",
	STUDENT_FEES="StudentFees",
	SELECT_MODULE="SelectModule",
	MCQ_EXAM="McqExam",
	ONLINE_MCQ_EXAM="OnlineMcqExam",
	STUNDET_DETAILS="StudentAcademicDetails",
	STUDENT_WORK_EXPERIENCE="StudentWorkExperience",
	STUDENT_COURSE_DETAILS="CourseDetails",
	DOCUMENT_OPEN="DocumentOpen",
	TOPIC_VIDEO="TopicVideo",
	STUDENT_MARK_DETAILS="StudentMarkDetails"
}

export const TAB_BAR_ICON = {
	DASHBOARD: {
		active: SvgIcons.DASHBOARD_ACTIVE_ICON,
		inactive: SvgIcons.DASHBOARD_DEACTIVE_ICON
	},
	REPORT: {
		active: SvgIcons.REPORT_ACTIVE_ICON,
		inactive: SvgIcons.REPORT_DEACTIVE_ICON
	},
	PAYMENT: {
		active: SvgIcons.PAYMENT_ACTIVE_ICON,
		inactive: SvgIcons.PAYMENT_DEACTIVE_ICON
	},
	PROFILE: {
		active: SvgIcons.PROFILE_ACTIVE_ICON,
		inactive: SvgIcons.PROFILE_DEACTIVE_ICON
	},
	COURSE: {
		active: SvgIcons.COURSE_ACTIVE_ICON,
		inactive: SvgIcons.COURSE_DEACTIVE_ICON
	},
	FEES:{
		active: SvgIcons.FEES_ACTIVE_ICON,
		inactive: SvgIcons.FEES_ICON
	},
	MCQ:{
		active: SvgIcons.MCQ_ACTIVE_ICON,
		inactive: SvgIcons.MCQ_ICON
	}
};

export enum EVENT_TYPE {
	LECTURE = "lecture",
	ONLINE_EXAM="online_exam",
	OFFLINE_EXAM="online_exam",
}

export  enum AUTH_ERROR_TYPE{
	SESSION_HAS_EXPIRED="Session has expired",
	BACK_TO_LOGIN="Back to login"
}

export const monthOptionsList = [
	{ label: "January", value: "1" },
	{ label: "February", value: "2" },
	{ label: "March", value: "3" },
	{ label: "April", value: "4" },
	{ label: "May", value: "5" },
	{ label: "June", value: "6" },
	{ label: "July", value: "7" },
	{ label: "August", value: "8" },
	{ label: "September", value: "9" },
	{ label: "October", value: "10" },
	{ label: "November", value: "11" },
	{ label: "December", value: "12" },
];
