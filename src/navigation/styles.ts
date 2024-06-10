import {COLORS} from "@shared/theme/colors";
import {SCREEN_HEIGHT, normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";
import GlobalStyles from "@shared/theme/globalStyle";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {getPlatform, isAndroid} from "@utils/deviceInfo";

interface Style {
	tabBarContainer: ViewStyle;
	tabBarIconContainer: ViewStyle;
	tabBarActiveTxt: TextStyle;
	tabBarDeactiveTxt: TextStyle;
	calenderIconContainer: ViewStyle;
}

const topMargin = SCREEN_HEIGHT >= normalize(700) ? normalize(15) : normalize(0);
const bottomMargin =isAndroid()
  ? SCREEN_HEIGHT > normalize(700) ? normalize(80) : normalize(75)
  : SCREEN_HEIGHT > normalize(700) ? normalize(55) : normalize(75);
const styles = StyleSheet.create<Style>({
	tabBarContainer: {
		position: "absolute",
		bottom: normalize(25),
		left: normalize(20),
		right: normalize(20),
		elevation: normalize(0),
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderRadius: normalize(30),
		height: normalize(70),
		...GlobalStyles.dark_shadow,
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: normalize(20)
	},
	tabBarIconContainer: {
		justifyContent: "center",
		alignItems: "center",
		top: isAndroid() ? normalize(0) : topMargin
	},
	tabBarActiveTxt: {
		fontSize: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE,
		marginTop: normalize(5)
	},
	tabBarDeactiveTxt: {
		fontSize: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE,
		marginTop: normalize(5),
		opacity:0.5
	},
	calenderIconContainer: {marginBottom: bottomMargin}
});
export default styles;
