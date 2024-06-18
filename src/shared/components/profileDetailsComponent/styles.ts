import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	titleTxt: TextStyle;
	detailsContainer: ViewStyle;
	nameTxt: TextStyle;
	valueTxt: TextStyle;
	detailContainer: ViewStyle;
	editIcon:ImageStyle
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		backgroundColor: COLORS.WHITE,
		padding: normalize(20),
		marginTop: normalize(20),
		borderRadius: normalize(10)
	},
	titleTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		marginBottom: normalize(20)
	},
	detailsContainer: {
		flexDirection: "row",
		width: "100%",
		justifyContent: "space-between",
		paddingVertical: normalize(10)
	},
	detailContainer: {
		flexDirection: "column",
		width: "100%",
		justifyContent: "space-between",
		paddingVertical: normalize(10)
	},
	nameTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20
	},
	valueTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	editIcon: {
		position: "absolute",
		right: normalize(10),
		top: normalize(20),
		alignSelf: "center"
	}
});
export default styles;
