import { COLORS } from "@shared/theme/colors";
import { FONT_FAMILY } from "@shared/theme/fontFamily";
import { normalize } from "@utils/ResponsiveDimension";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { DropDownPickerProps } from "react-native-dropdown-picker";

interface Styles {
	conatiner: ViewStyle;
	subContainer: ViewStyle;
	titleTxt: TextStyle;
	profileContainer: ViewStyle;
	profileIcon: ImageStyle;
	profileSubContainer: ViewStyle;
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
	scrollContainer: ViewStyle;
	editIconContainer: ViewStyle;
	headerContainer: ViewStyle;
	backIconContainer: ViewStyle;
	logoutContainer: ViewStyle;
	logoutTxt: TextStyle;
	profileIconContainer: ViewStyle;
	loaderContainer: ViewStyle;
	errorTxt: TextStyle;
	profileImg: ImageStyle;
	dropDown: ViewStyle;
	dropDownContainer:ViewStyle
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
	subContainer: {
		paddingHorizontal: normalize(10)
	},
	headerContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: normalize(20)
	},
	scrollContainer: {

		paddingHorizontal: normalize(10),
	},
	titleTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	profileContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: normalize(20),
		justifyContent: "space-between",
		width: "100%"
	},
	profileIcon: {
		height: normalize(77),
		width: normalize(77)
	},
	userContainer: {
		marginLeft: normalize(20),
		width: '75%'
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
		width: "48%",
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		justifyContent: "center",
		padding: normalize(10)
	},
	userMainTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		fontSize: normalize(16),
		color: COLORS.BLACK,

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
		padding: normalize(10),
		borderRadius: normalize(10),
	},
	aboutMeTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK,
		marginTop: normalize(5)
	},
	editIconContainer: {
		position: "absolute",
		right: normalize(0),
		top: normalize(-10),
	},
	backIconContainer: {
		padding: normalize(10)
	},
	logoutContainer: {
		flexDirection: "row",
		backgroundColor: COLORS.LIGHT_PINK_20,
		padding: normalize(10),
		justifyContent: "center",
		alignItems: "center",
		borderRadius: normalize(5),
		marginTop: normalize(10)
	},
	logoutTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.PRIMARY_COLOR,
		marginLeft: normalize(20)
	},
	profileIconContainer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center"
	},
	profileSubContainer: {
		flexDirection: "row",
		alignItems: "center"
	},
	loaderContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#FFFFFF"
	},
	errorTxt: {
		fontSize: normalize(16),
		color: COLORS.RED20,
		textAlign: "center"
	},
	dropDown: {
		borderColor: COLORS.GRAY,
		borderRadius: normalize(5)
	},
	dropDownContainer:{
		marginTop:normalize(10)
	},
	profileImg: {
		height: normalize(76),
		width: normalize(76),
		borderRadius: normalize(38)
	}
});
export default styles;
