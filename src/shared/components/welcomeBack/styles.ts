import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Style {
	mainContainer: ViewStyle;
	mainTxt: TextStyle;
	iconContainer: ViewStyle;
	loginInTxt: TextStyle;
}
const styles = StyleSheet.create<Style>({
	mainContainer: {
		flexDirection: "row",
		width: "75%",
		padding: normalize(10),
		alignItems: "center"
	},
	mainTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(24),
		color: COLORS.BLACK10
	},
	iconContainer: {marginLeft: normalize(5)},
	loginInTxt: {
		paddingHorizontal: normalize(10),
		color: COLORS.PRIMARY_COLOR,
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		fontSize: normalize(12)
	}
});

export default styles;
