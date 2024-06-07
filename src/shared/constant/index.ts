import {SvgIcons} from "@assets/svg/svgIcons";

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
	COURSE="Course"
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
	Attendance: {
		active: SvgIcons.ATTENDANCE_ACTIVE_ICON,
		inactive: SvgIcons.ATTENDANCE_DEACTIVE_ICON
	}
};

export enum EVENT_TYPE {
	LECTURE = "Lecture"
}
