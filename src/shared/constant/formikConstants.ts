import * as yup from "yup";
import {STRINGS} from "./strings";
import {REG_X} from "./appConfig";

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
	email: yup.string().matches(REG_X.EMAIL, STRINGS.ENTER_VALID_EMAIL),
	password: yup.string().matches(REG_X.PASSWORD, STRINGS.ENTER_VALID_PASSWORD)
});

/* 
Validation Schema for LoginOTP Screen for mobile number login
**/
export const LOGIN_OTP_VALIDATION_SCHEME = yup.object().shape({
	mobileNo: yup
		.string()
		.matches(REG_X.ACCEPT_TEN_DIGIT_NUMBER, STRINGS.MOBILE_NUMBER_VALIDATION)
});

//
export const FORGOT_PASSWORD_INITIAL_VALUES = {
	email: ""
};

/* 
Initial Values for LoginOTP Screen for mobile number login
**/

export const FORGOT_PASSWORD_VALIDATION_SCHEME = yup.object().shape({
	email: yup.string().matches(REG_X.EMAIL, STRINGS.ENTER_VALID_EMAIL)
});

export const FORMIK_INITIAL_KEY = {
	EMAIL: "email",
	PASSWORD: "password",
	MOBILE_NO: "mobileNo"
};
