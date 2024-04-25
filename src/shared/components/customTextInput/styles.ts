import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {getPlatform} from "@utils/deviceInfo";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";
import GlobalStyles from "@shared/theme/globalStyle";

interface Style {
	mainContainer: ViewStyle;
	errorMainContainer: ViewStyle;
	iconContainer: ViewStyle;
	countryCodeContainer: ViewStyle;
	countryCodeTxt: TextStyle;
	inputContainer: ViewStyle;
	textInputContainer: TextStyle;
	errorContainer: ViewStyle;
	errorTxt: TextStyle;
	eyeIconContainer: ViewStyle;
}
const styles = StyleSheet.create<Style>({
	mainContainer: {
		borderWidth: normalize(1),
		flexDirection: "row",
		borderColor: COLORS.BORDER_COLOR,
		borderRadius: normalize(5),
		marginTop: normalize(30),
		height: normalize(40),
		backgroundColor:COLORS.WHITE,
		...GlobalStyles.shadow
	},
	errorMainContainer: {
		borderWidth: normalize(1),
		flexDirection: "row",
		borderColor: COLORS.PRIMARY_COLOR,
		borderRadius: normalize(5),
		marginTop: normalize(30),
		height: normalize(40),
		backgroundColor:COLORS.WHITE,
		...GlobalStyles.shadow
	},
	iconContainer: {padding: normalize(10)},
	countryCodeContainer: {
		padding: normalize(10),
		justifyContent: "center",
		alignItems: "center",
		borderLeftWidth: normalize(1),
		borderRightWidth: normalize(1),
		borderColor: COLORS.BORDER_COLOR10
	},
	countryCodeTxt: {
		color: COLORS.BLACK10,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(14)
	},
	inputContainer: {
		padding: getPlatform() === "android" ? normalize(0) : normalize(10),
		justifyContent: "center",
		width: "80%"
	},
	textInputContainer: {
		width: "80%",
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		fontSize: normalize(12),
		color: COLORS.BLACK
	},
	errorContainer: {
		marginTop: normalize(5),
		paddingHorizontal: normalize(10)
	},
	errorTxt: {
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.PRIMARY_COLOR
	},
	eyeIconContainer: {
		justifyContent: "center",
		alignItems: "center"
	}
});

export default styles;
