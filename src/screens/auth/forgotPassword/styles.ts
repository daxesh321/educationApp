import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {SCREEN_HEIGHT, normalize} from "@utils/ResponsiveDimension";
import {isAndroid } from "@utils/deviceInfo";
import {ViewStyle, StyleSheet, TextStyle, ImageStyle} from "react-native";

interface Style {
	container: ViewStyle;
	sendTxt: TextStyle;
	sendBtn: ViewStyle;
	sendBtnUnValid: ViewStyle;
	orContainer: ViewStyle;
	orTxt: TextStyle;
	backToLoginTxt: TextStyle;
	backToLoginBtn: ViewStyle;
	appLogoIconContainer: ViewStyle;
	appLogoImage: ImageStyle;
	logo: ImageStyle;
	btnContainer: ViewStyle;
	mainContainer: ViewStyle;
	forgotMainContainer: ViewStyle;
	forgotContainer: ViewStyle;
	forgotTxt: TextStyle;
	forgotDescriptionTxt: TextStyle;
}
const styles = StyleSheet.create<Style>({
	mainContainer: {
		flex: 1,
		backgroundColor: COLORS.WHITE
	},
	container: {paddingHorizontal: normalize(20)},
	sendTxt: {
		color: COLORS.WHITE,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	sendBtn: {
		width: "70%",
		marginTop: normalize(30),
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		opacity: 1
	},
	sendBtnUnValid: {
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
	backToLoginTxt: {
		color: COLORS.PRIMARY_COLOR,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	backToLoginBtn: {
		width: "70%",
		marginTop: normalize(20),
		borderWidth: normalize(1),
		marginBottom: normalize(20),
		borderColor: COLORS.PRIMARY_COLOR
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
	forgotMainContainer: {
		justifyContent: "center",
		alignItems: "center"
	},
	forgotContainer: {
		marginTop: normalize(10)
	},
	forgotTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	forgotDescriptionTxt: {
		fontSize: normalize(12),
		textAlign: "center",
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.BLACK20
	}
});
export default styles;
