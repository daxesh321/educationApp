import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Style {
	detailsMainContainer: ViewStyle;
	userContainer: ViewStyle;
	iconContainer: ViewStyle;
	countTxt: TextStyle;
	detailsTxt: TextStyle;
	leftIconContainer: ViewStyle;
}
const styles = StyleSheet.create<Style>({
	detailsMainContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		width: "100%",
		backgroundColor: COLORS.WHITE,
		padding: normalize(10),
		borderRadius: normalize(10),
		margin: normalize(5)
	},
	userContainer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center"
	},
	iconContainer: {
		marginRight: normalize(20),
		width: normalize(59),
		height: normalize(59),
		backgroundColor: "#FEEDEE",
		borderRadius: normalize(30),
		alignItems: "center",
		justifyContent: "center"
	},
	countTxt: {
		fontSize: normalize(24),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	detailsTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.GRAY20
	},
	leftIconContainer: {
		padding: normalize(10),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(5),
		borderWidth: normalize(1),
		borderColor: COLORS.GRAY_30,
		marginRight: normalize(5)
	}
});

export default styles;
