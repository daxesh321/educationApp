import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";
import { Colors } from "react-native/Libraries/NewAppScreen";

interface Styles {
	conatiner: ViewStyle;
	headerContainer: ViewStyle;
	backIconContainer: ViewStyle;
	subContainer: ViewStyle;
	titleTxt: TextStyle;
	profileContainer: ViewStyle;
	profileSubContainer: ViewStyle;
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
	academicDetails: ViewStyle;
	acdemicTxt: TextStyle;
	profileImg: ImageStyle;
	editIconContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
	headerContainer: {
		flexDirection: "row",
		alignItems: "center"
	},
	backIconContainer: {
		padding: normalize(10)
	},
	subContainer: {},
	titleTxt: {
		fontSize: normalize(24),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		marginLeft: normalize(10)
	},
	profileContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: normalize(40),
		width: "100%",
		justifyContent: "space-between",
		paddingHorizontal: normalize(10),
		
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
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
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
	},
	academicDetails: {
		backgroundColor: COLORS.WHITE,
		marginTop: normalize(20),
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		width: "100%",
		padding: normalize(10),
		paddingHorizontal: normalize(10),
		borderRadius: normalize(10)
	},
	acdemicTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	profileSubContainer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
	},
	profileImg: {
		height: normalize(76),
		width: normalize(76),
		borderRadius: normalize(38),
		backgroundColor:COLORS.GRAY
	},
	editIconContainer: {
		position: "absolute",
		right: normalize(0),
		top: normalize(0)
	}
});
export default styles;
