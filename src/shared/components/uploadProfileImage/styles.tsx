import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	modalContainer: ViewStyle;
	modalContent: ViewStyle;
	iconMainContainer: ViewStyle;
	titleTxt: TextStyle;
	headerContainer: ViewStyle;
	headerTitleTxt: TextStyle;
	itemSepartorContainer: ViewStyle;
	profileActionContainer:ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	modalContainer: {
		flex: 1,
		justifyContent: "flex-end",
		alignItems: "center",
		backgroundColor: COLORS.COLOR_RGBA_00005
	},
	modalContent: {
		backgroundColor: COLORS.WHITE,
		borderTopLeftRadius: normalize(10),
		borderTopRightRadius: normalize(10),
		width: "100%",
		maxHeight: "80%"
	},
	iconMainContainer: {
		flexDirection: "row",
		alignItems: "center",
		padding: normalize(5)
	},
	titleTxt: {
		fontSize: normalize(14),
		marginLeft: normalize(10),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR
	},
	headerContainer: {
		justifyContent: "space-between",
		alignItems: "center",
		width: "100%",
		flexDirection: "row",
		padding: normalize(15),
		borderBottomWidth: normalize(1),
		borderBottomColor: COLORS.SEPARATOR_COLOR_DARK_GREY
	},
	headerTitleTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	itemSepartorContainer: {
		backgroundColor: COLORS.NEUTRAL20,
		height: normalize(1),
		marginVertical: normalize(10)
	},
	profileActionContainer:{padding: normalize(10)}
});

export default styles;
