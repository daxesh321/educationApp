import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {SCREEN_HEIGHT, normalize} from "@utils/ResponsiveDimension";
import {isAndroid } from "@utils/deviceInfo";
import {ViewStyle, StyleSheet, TextStyle, ImageStyle, Platform} from "react-native";

interface Style {
	forgotTxt: TextStyle;
	loginTxt: TextStyle;
	loginBtn: ViewStyle;
	loginBtnUnValid: ViewStyle;
	orContainer: ViewStyle;
	orTxt: TextStyle;
	loginOtpTxt: TextStyle;
	loginOtpBtn: ViewStyle;
	appLogoIconContainer: ViewStyle;
	appLogoImage: ImageStyle;
	logo: ImageStyle;
	btnContainer: ViewStyle;
	forgotContainer: ViewStyle;
	container: ViewStyle;
	subContainer:ViewStyle
}
const styles = StyleSheet.create<Style>({
	container: {
		flex: 1,
		backgroundColor: COLORS.WHITE
	},
	forgotContainer: {
		alignSelf: "flex-end",
		marginTop: normalize(10)
	},
	forgotTxt: {
		fontSize: normalize(15),
		color: COLORS.PRIMARY_COLOR,
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR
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
	appLogoIconContainer: {
		justifyContent: "center",
		alignItems: "center"
	},
	appLogoImage: {
		width: "100%", 
		height: !isAndroid() &&SCREEN_HEIGHT >=700?normalize(372):normalize(320)
	},
	logo: {
		position: "absolute"
	},
	btnContainer: {
		justifyContent: "center",
		alignItems: "center"
	},
	subContainer:{paddingHorizontal: normalize(20)}
});
export default styles;
