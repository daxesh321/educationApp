import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {SCREEN_HEIGHT, normalize} from "@utils/ResponsiveDimension";
import {ViewStyle, StyleSheet, TextStyle, ImageStyle} from "react-native";
import GlobalStyles from "@shared/theme/globalStyle";
import {isAndroid } from "@utils/deviceInfo";

interface Style {
	container: ViewStyle;
	appLogoIconContainer: ViewStyle;
	appLogoImage: ImageStyle;
	logo: ImageStyle;
	btnContainer: ViewStyle;
	loginTxt: TextStyle;
	loginBtn: ViewStyle;
	loginBtnUnValid: ViewStyle;
	orContainer: ViewStyle;
	orTxt: TextStyle;
	loginOtpTxt: TextStyle;
	loginOtpBtn: ViewStyle;
	codeFieldRoot: ViewStyle;
	cell: TextStyle;
	focusCell: ViewStyle;
	resendOtpContainer: ViewStyle;
	otpContainer: ViewStyle;
	otpTimerContainer: ViewStyle;
	otpTimerTxt: TextStyle;
	dontGetOtpTxt: TextStyle;
	enableResendOtpTxt: TextStyle;
	disableResendOtpTxt: TextStyle;
	resendContainer: ViewStyle;
	otpMessageContainer: ViewStyle;
	otpMessageTxt: TextStyle;
	otpMobileTxt: TextStyle;
	otpChangeTxt: TextStyle;
	otpTextMessageContainer: ViewStyle;

}

const styles = StyleSheet.create<Style>({
	container: {
		flex: 1,
		backgroundColor: COLORS.WHITE
	},
	appLogoIconContainer: {
		justifyContent: "center",
		alignItems: "center"
	},
	appLogoImage: {
		width: "100%",
		height:  !isAndroid() &&SCREEN_HEIGHT >=700?normalize(372):normalize(320)
	},
	otpContainer: {
		paddingHorizontal: normalize(20)
	},
	logo: {
		position: "absolute"
	},
	btnContainer: {
		justifyContent: "center",
		alignItems: "center",
		marginBottom:normalize(20)
	},
	loginTxt: {
		color: COLORS.WHITE,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	loginBtn: {
		width: "70%",
		marginTop: normalize(30),
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		opacity: 1
	},
	loginBtnUnValid: {
		width: "70%",
		marginTop: normalize(30),
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		opacity: 0.3
	},
	orContainer: {
		marginTop: normalize(20)
	},
	orTxt: {
		fontSize: normalize(12),
		color: COLORS.PRIMARY_COLOR,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	loginOtpTxt: {
		color: COLORS.PRIMARY_COLOR,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	loginOtpBtn: {
		width: "70%",
		marginTop: normalize(20),
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		marginBottom: normalize(20)
	},
	codeFieldRoot: {
		marginTop: normalize(30),
		marginHorizontal: normalize(30)
	},
	cell: {
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		lineHeight: normalize(24),
		width: normalize(50),
		height: normalize(50),
		fontStyle: "normal",
		textAlign: "center",
		alignItems: "center",
		alignSelf: "center",
		paddingTop: normalize(12),
		color: COLORS.BLACK10,
		fontSize: normalize(16),
		backgroundColor: COLORS.WHITE,
		borderColor: COLORS.BORDER_COLOR,
		borderWidth: normalize(1),
		borderRadius: normalize(4),
		...GlobalStyles.shadow
	},
	focusCell: {
		borderColor: COLORS.BORDER_COLOR
	},
	resendOtpContainer: {
		flexDirection: "row",
		marginTop: normalize(30),
		justifyContent: "space-between",
		alignItems: "center"
	},
	otpTimerContainer: {
		borderColor: COLORS.PRIMARY_COLOR,
		borderWidth: normalize(1),
		borderRadius: normalize(5),
		padding: normalize(5),
		alignSelf: "center",
		width: normalize(55),
		justifyContent: "center",
		alignItems: "center"
	},
	otpTimerTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(12),
		color: COLORS.PRIMARY_COLOR
	},
	dontGetOtpTxt: {
		color: COLORS.INPUT_COLOR,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	enableResendOtpTxt: {
		color: COLORS.PRIMARY_COLOR,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		marginLeft: normalize(3),
		opacity: 1,
		textDecorationLine: "underline"
	},
	disableResendOtpTxt: {
		color: COLORS.BLACK20,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		marginLeft: normalize(3),
		textDecorationLine: "underline",
		opacity: 0.3
	},
	resendContainer: {
		flexDirection: "row",
		width: "60%",
		justifyContent: "flex-end",
		alignItems: "center"
	},
	otpMessageContainer: {
		marginTop: normalize(10)
	},
	otpMessageTxt: {
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK10
	},
	otpTextMessageContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: normalize(5)
	},
	otpChangeTxt: {
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.PRIMARY_COLOR,
		textDecorationLine: "underline",
		marginLeft: normalize(10)
	},
	otpMobileTxt: {
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.BLACK10,
		letterSpacing: normalize(1)
	},
	
});
export default styles;
