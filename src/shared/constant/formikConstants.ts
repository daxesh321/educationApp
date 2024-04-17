import * as yup from "yup";
import {STRINGS} from "./strings";

/* 
Initial Values for Login Screen for email-password
**/
export const LOGIN_INITIAL_VALUES = {
	email: "",
	password: ""
};

/* 
Initial Values for LoginOTP Screen for mobile number login
**/
export const LOGIN_OTP_INITIAL_VALUES = {
	mobileNo: ""
};

/* 
Validation Schema for Login Screen for email-password
**/
export const LOGIN_VALIDATION_SCHEME = yup.object().shape({
	email: yup
		.string()
		.matches(
			/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
			STRINGS.ENTER_VALID_EMAIL
		),
	password: yup
		.string()
		.matches(
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
			STRINGS.ENTER_VALID_PASSWORD
		)
});

/* 
Validation Schema for LoginOTP Screen for mobile number login
**/
export const LOGIN_OTP_VALIDATION_SCHEME = yup.object().shape({
	mobileNo: yup.string().matches(/^\d{10}$/, STRINGS.MOBILE_NUMBER_VALIDATION)
});
