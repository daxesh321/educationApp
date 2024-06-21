import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	headerContainer: ViewStyle;
	backIconContainer: ViewStyle;
	subContainer: ViewStyle;
	titleTxt: TextStyle;
	profileContainer: ViewStyle;
	profileIcon: ImageStyle;
	userContainer: ViewStyle;
	userNameTxt: TextStyle;
	userRoleTxt: TextStyle;
	userDetailsContainer: ViewStyle;
	userPersonalDetailsContainer: ViewStyle;
	userDetailsSubContainer: ViewStyle;
	userMainTxt: TextStyle;
	userDetailTxt: TextStyle;
	userEmailDetailsContainer: ViewStyle;
	aboutMeTxt: TextStyle;
	buttonContainer: ViewStyle;
	editBtnContainer: ViewStyle;
	buttonTxt: TextStyle;
	payBtnContainer: ViewStyle;
	scrollContainer: ViewStyle;
	logoutContainer: ViewStyle;
	logoutTxt: TextStyle;
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
	headerContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		width: "65%"
	},
	backIconContainer: {
		padding: normalize(10)
	},
	subContainer: {
		paddingHorizontal: normalize(10),
	},
	titleTxt: {
		fontSize: normalize(34),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		textAlign: "center"
	},
	profileContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: normalize(40)
	},
	profileIcon: {
		height: normalize(77),
		width: normalize(77)
	},
	userContainer: {
		marginLeft: normalize(20)
	},
	userNameTxt: {
		fontSize: normalize(22),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	userRoleTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20
	},
	userDetailsContainer: {
		marginTop: normalize(20)
	},
	userPersonalDetailsContainer: {
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row",
		width: "100%"
	},
	userDetailsSubContainer: {
		height: normalize(76),
		width: "48%",
		backgroundColor: COLORS.WHITE,
		borderRadius: 10,
		justifyContent: "center",
		padding: normalize(10)
	},
	userMainTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(16),
		color: COLORS.BLACK
	},
	userDetailTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
		marginTop: normalize(5)
	},
	userEmailDetailsContainer: {
		backgroundColor: COLORS.WHITE,
		marginTop: normalize(10),
		padding: normalize(20),
		borderRadius: normalize(10)
	},
	aboutMeTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK,
		marginTop: normalize(5)
	},
	buttonContainer: {
		marginTop: normalize(20),
		flexDirection: "row",
		alignItems: "center",
		alignSelf: "center"
	},
	editBtnContainer: {
		width: "100%",
		backgroundColor: COLORS.PRIMARY_COLOR,
		padding: normalize(20),
		marginTop: normalize(20)
	},
	buttonTxt: {
		color: COLORS.WHITE,
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	payBtnContainer: {
		width: "46%",
		backgroundColor: COLORS.BLACK,
		padding: normalize(20),
		marginLeft: normalize(25)
	},
	scrollContainer: {
		paddingHorizontal: normalize(10),
		paddingBottom: normalize(100)
	},
	logoutContainer: {
		flexDirection: "row",
		backgroundColor: COLORS.LIGHT_PINK_20,
		padding: normalize(10),
		justifyContent: "center",
		alignItems: "center",
		borderRadius: normalize(5)
	},
	logoutTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.PRIMARY_COLOR,
		marginLeft: normalize(20)
	}
});
export default styles;
