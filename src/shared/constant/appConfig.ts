import Config from "react-native-config";

export const BASE_URL = Config.BASE_URL;
export const OTP_TIME = {MAXIMUM_OTP_TIME: 30};
export const REG_X = {
	ACCEPT_NUMERIC: /\D/g,
	EMAIL: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
	PASSWORD:
		/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
	ACCEPT_TEN_DIGIT_NUMBER: /^\d{10}$/
};

export const API_RESPONSE_MESSAGE = {
	USER_ALREADY_LOGGED_IN: "User already Logged in "
};
