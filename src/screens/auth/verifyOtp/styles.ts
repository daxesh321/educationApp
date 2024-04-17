import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ViewStyle, StyleSheet, TextStyle, ImageStyle} from "react-native";

interface Style {
	safeAreaContainer: ViewStyle;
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
	resendOtpTxt: TextStyle;
	resendEnableContainer: ViewStyle;
	resendDisableContainer: ViewStyle;
}

const styles = StyleSheet.create<Style>({
	safeAreaContainer: {
		flex: 1,
		backgroundColor: COLORS.WHITE
	},
	appLogoIconContainer: {
		justifyContent: "center",
		alignItems: "center"
	},
	appLogoImage: {
		width: "100%",
		height: normalize(372)
	},
	otpContainer: {
		paddingHorizontal: normalize(20)
	},
	logo: {
		position: "absolute"
	},
	btnContainer: {
		justifyContent: "center",
		alignItems: "center"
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
		marginTop: normalize(30)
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
		color: COLORS.BLACK,
		fontSize: normalize(16),
		backgroundColor: COLORS.WHITE,
		borderColor: COLORS.BORDER_COLOR,
		borderWidth: normalize(1),
		borderRadius: normalize(4)
	},
	focusCell: {
		borderColor: COLORS.BORDER_COLOR
	},
	resendOtpContainer: {
		flexDirection: "row",
		marginTop: normalize(20),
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
	resendOtpTxt: {
		color: COLORS.BLACK20,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	resendEnableContainer: {
		opacity: 1
	},
	resendDisableContainer: {
		opacity: 0.3
	}
});
export default styles;
