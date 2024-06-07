import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	dropdown: ViewStyle;
	placeholderTxt: TextStyle;
	selectedTxt: TextStyle;
	dropDownIcon: ImageStyle;
	inputSearchTxt: TextStyle;
	attendanceaContainer: ViewStyle;
	nameTxt: TextStyle;
	attendanceIconContainer: ViewStyle;
	attendanceaMainContainer: ViewStyle;
	headerTxt: TextStyle;
	studentListContainer: ViewStyle;
	rightIconContainer: ViewStyle;
	activeRightIconContainer:ViewStyle
	activeWrongIconContainer:ViewStyle;
	wrongIconContainer:ViewStyle
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: normalize(1),
		backgroundColor: COLORS.WHITE20
	},
	dropdown: {
		marginTop: normalize(16),
		paddingHorizontal: normalize(15),
		width: "30%",
		borderRadius: normalize(22),
		backgroundColor: COLORS.WHITE,
		marginRight: normalize(10)
	},
	placeholderTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK
	},
	selectedTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK
	},
	dropDownIcon: {
		width: normalize(20),
		height: normalize(20),
		tintColor: COLORS.BLACK
	},
	inputSearchTxt: {
		height: normalize(40),
		fontSize: normalize(16)
	},
	attendanceaContainer: {
		backgroundColor: COLORS.WHITE,
		margin: normalize(10),
		padding: normalize(10),
		borderRadius: normalize(10),
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row"
	},
	nameTxt: {
		fontSize: normalize(16),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	attendanceIconContainer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center"
	},
	attendanceaMainContainer: {
		paddingHorizontal: normalize(15)
	},
	headerTxt: {
		fontSize: normalize(34),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	studentListContainer: {
		alignItems: "center",
		flexDirection: "row"
	},
	rightIconContainer: {
		marginRight: normalize(10),
		opacity: normalize(0.5)
	},
	activeRightIconContainer:{
		marginRight: normalize(10),
		opacity: normalize(1)
	},
	activeWrongIconContainer:{
		opacity: normalize(1)
	},
	wrongIconContainer:{
		opacity: normalize(0.5)
	}
});
export default styles;
