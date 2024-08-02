import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Style {
	emtyContainer: ViewStyle;
	emtyTxt: TextStyle;
	ematyLooKTxt: TextStyle;
	descriptionContainer: ViewStyle;
}
const styles = StyleSheet.create<Style>({
	emtyContainer: {
		justifyContent: "center",
		alignItems: "center",
		flex: 1,
		
	},
	emtyTxt: {
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(20)
	},
	ematyLooKTxt: {
		color: COLORS.BLACK20,
		marginTop: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		fontSize: normalize(14)
	},
	descriptionContainer: {
		marginTop: normalize(30),
		alignItems: "center",
		justifyContent: "center"
	}
});

export default styles;
