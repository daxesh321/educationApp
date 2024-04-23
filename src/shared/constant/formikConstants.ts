import * as yup from "yup";
import {REG_X} from "./appConfig";
import localStrings from "@shared/localization";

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
			REG_X.EMAIL,
			localStrings.validationMessages.enterCorrectEmailAddress
		),
	password: yup
		.string()
		.matches(
			REG_X.PASSWORD,
			localStrings.validationMessages.enterCorrectPassword
		)
});

/* 
Validation Schema for LoginOTP Screen for mobile number login
**/
export const LOGIN_OTP_VALIDATION_SCHEME = yup.object().shape({
	mobileNo: yup
		.string()
		.matches(
			REG_X.ACCEPT_TEN_DIGIT_NUMBER,
			localStrings.validationMessages.mobileNumberMustBeTenDigits
		)
});

//
export const FORGOT_PASSWORD_INITIAL_VALUES = {
	email: ""
};

/* 
Initial Values for LoginOTP Screen for mobile number login
**/

export const FORGOT_PASSWORD_VALIDATION_SCHEME = yup.object().shape({
	email: yup
		.string()
		.matches(
			REG_X.EMAIL,
			localStrings.validationMessages.enterCorrectEmailAddress
		)
});

export const FORMIK_INITIAL_KEY = {
	EMAIL: "email",
	PASSWORD: "password",
	MOBILE_NO: "mobileNo"
};
