import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	titleTxt: TextStyle;
	detailsContainer: ViewStyle;
	nameTxt: TextStyle;
	descriptionNameTxt: TextStyle;
	valueTxt: TextStyle;
	detailContainer: ViewStyle;
	detailTxt: TextStyle;
	roundContainer: ViewStyle;
	editContainer: ViewStyle;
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
		marginBottom: normalize(20),
		textTransform:'capitalize'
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
		color: COLORS.GRAY20,
		textTransform:'capitalize'
	},
	descriptionNameTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
		marginBottom:normalize(10)
	},
	valueTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		textTransform:'capitalize'
	},
	detailTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(15),
		color: COLORS.PRIMARY_COLOR,
		marginBottom: normalize(10)
	},
	roundContainer: {
		borderWidth: 0.5,
		padding: normalize(10),
		borderRadius: normalize(5),
		borderColor: COLORS.PRIMARY_COLOR
	},
	editContainer: {
		alignItems: "center",
		justifyContent: "center",
		position: "absolute",
		right: 0,
		top: -5
	}
});
export default styles;
