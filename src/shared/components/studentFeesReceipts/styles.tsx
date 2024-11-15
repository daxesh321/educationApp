import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import GlobalStyles from "@shared/theme/globalStyle";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	modalContainer: ViewStyle;
	modalContent: ViewStyle;
	modalTitle: TextStyle;
	detailContainer: ViewStyle;
	detailTxt: TextStyle;
	valueTxt: TextStyle;
	dowloadBtn: ViewStyle;
	dowloadTxt: TextStyle;
	closeIconContainer: ViewStyle;
	studentDetailsConatiner:ViewStyle}

const styles = StyleSheet.create<Styles>({
	modalContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: COLORS.COLOR_RGBA_00005
	},
	modalContent: {
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		width: "90%",
		padding: normalize(10)
	},
	modalTitle: {
		fontSize: normalize(22),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	detailContainer: {
		flexDirection: "row",
		alignItems: "center",
		margin: normalize(10)
	},
	detailTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.BLACK,
		width: "40%"
	},
	valueTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.BLACK,
		marginLeft: normalize(10),
		width: "50%"
	},
	dowloadBtn: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		width: "50%",
		justifyContent: "center",
		alignItems: "center",
		alignSelf: "center",
		marginTop: normalize(20)
	},
	dowloadTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color:COLORS.WHITE
	},
	closeIconContainer: {
		position: "absolute",
		right: normalize(10),
		top: normalize(10)
	},
	studentDetailsConatiner:{
		margin: normalize(10)
	}
});

export default styles;
