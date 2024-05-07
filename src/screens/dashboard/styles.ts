import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ViewStyle, StyleSheet, TextStyle, ImageStyle} from "react-native";

interface Style {
	container: ViewStyle;
	subContainer: ViewStyle;
	profileIcon: ImageStyle;
	headerContainer: ViewStyle;
	headerTitleTxt: TextStyle;
	headerSubTitleTxt: TextStyle;
	studentItemContainer: ViewStyle;
	privacyLockIcon: ImageStyle;
	studentDataListTitleTxt: TextStyle;
	studentDataListValueTxt: TextStyle;
	privacyLockIconContainer: ViewStyle;
	studentsContentContainer: ViewStyle;
	feesGraphContentContainer: ViewStyle;
	studentsContentTitleContainer: ViewStyle;
	studentsContentTitleTxt: TextStyle;
	studentsContentProfileImg: ImageStyle;
	filterBtnContainer: ViewStyle;
	filterTxt: TextStyle;
	studentContainer: ViewStyle;
	studentDetailsMainContiner: ViewStyle;
	studentDetailsContainer: ViewStyle;
	studentNameTxt: TextStyle;
	studentTimeTxt: TextStyle;
	detailsTxt: TextStyle;
	graphContainer: ViewStyle;
	graphDetailsContainer: ViewStyle;
	feesCategoryMainContainer: ViewStyle;
	feesCategoryContainer: ViewStyle;
	redRoundContainer: ViewStyle;
	feesCategoryTxt: TextStyle;
	yellowRoundContainer: ViewStyle;
	greetingContainer: ViewStyle;
	scrollContainer: ViewStyle;
	listSeprator:ViewStyle
}

const styles = StyleSheet.create<Style>({
	container: {
		flex: 1,
		backgroundColor: COLORS.WHITE
	},
	scrollContainer: {
		paddingBottom: normalize(140)
	},
	profileIcon: {
		height: normalize(40),
		width: normalize(40),
		borderRadius: normalize(20)
	},
	headerContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		padding: normalize(15)
	},
	headerTitleTxt: {
		color: COLORS.PRIMARY_COLOR,
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	headerSubTitleTxt: {
		color: COLORS.INPUT_COLOR,
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		marginTop: normalize(4),
		marginRight: normalize(10)
	},
	subContainer: {
		flex: 1,
		backgroundColor: COLORS.LIGHT_WHITE,
		paddingHorizontal: normalize(15)
	},
	studentItemContainer: {
		width: normalize(120),
		backgroundColor: COLORS.WHITE,
		marginVertical: normalize(20),
		marginHorizontal: normalize(10),
		borderRadius: normalize(5),
		padding: normalize(5),
		shadowOffset: {width: 0, height: normalize(8)},
		shadowRadius: normalize(10),
		shadowOpacity: 0.2,
		elevation: 8
	},
	privacyLockIcon: {
		height: normalize(12),
		width: normalize(12)
	},
	studentDataListTitleTxt: {
		color: COLORS.BLACK10,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		fontSize: normalize(8),
		marginTop: normalize(5)
	},
	studentDataListValueTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(14),
		marginTop: normalize(5)
	},
	privacyLockIconContainer: {
		width: normalize(18),
		height: normalize(18),
		borderRadius: normalize(9),
		justifyContent: "center",
		alignItems: "center"
	},
	studentsContentContainer: {
		maxHeight: normalize(324),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		marginTop: normalize(15),
		shadowOffset: {width: 0, height: normalize(8)},
		shadowRadius: normalize(8),
		shadowOpacity: normalize(0.2),
		elevation: normalize(8),
		shadowColor: COLORS.PRIMARY_COLOR
	},
	feesGraphContentContainer: {
		maxHeight: normalize(335),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		marginTop: normalize(30),
		shadowOffset: {width: 0, height: normalize(8)},
		shadowRadius: normalize(8),
		shadowOpacity: normalize(0.2),
		elevation: normalize(8),
		shadowColor: COLORS.PRIMARY_COLOR
	},
	studentsContentTitleContainer: {
		borderBottomWidth: normalize(1),
		borderBottomColor: COLORS.RED20,
		padding: normalize(10)
	},
	studentsContentTitleTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.PRIMARY_COLOR
	},
	studentsContentProfileImg: {
		height: normalize(40),
		width: normalize(40),
		borderRadius: normalize(20)
	},
	filterBtnContainer: {
		borderWidth: normalize(1),
		borderRadius: normalize(15),
		padding: normalize(5),
		width: normalize(76),
		alignItems: "center",
		justifyContent: "center",
		borderColor: COLORS.PRIMARY_COLOR
	},
	filterTxt: {
		fontSize: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	studentContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		padding: normalize(10),
		alignItems: "center"
	},
	studentDetailsMainContiner: {
		flexDirection: "row",
		width: "80%"
	},
	studentDetailsContainer: {
		marginLeft: normalize(10),
		width: "82%"
	},
	studentNameTxt: {
		fontSize: normalize(12),
		color: COLORS.BLACK10,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	studentTimeTxt: {
		fontSize: normalize(12),
		color: COLORS.INPUT_COLOR,
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		marginTop: normalize(5)
	},
	detailsTxt: {
		color: COLORS.PRIMARY_COLOR,
		fontSize: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	graphContainer: {
		padding: normalize(10)
	},
	graphDetailsContainer: {
		flexDirection: "row",
		alignSelf: "center",
		justifyContent: "space-evenly",
		width: "100%"
	},
	feesCategoryMainContainer: {
		flexDirection: "row",
		alignSelf: "center",
		width: "80%",
		justifyContent: "space-evenly",
		marginTop: normalize(10)
	},
	feesCategoryContainer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center"
	},
	redRoundContainer: {
		height: normalize(9),
		width: normalize(9),
		borderRadius: normalize(4.5),
		backgroundColor: COLORS.RED80
	},
	feesCategoryTxt: {
		marginLeft: normalize(10),
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.BLACK10
	},
	yellowRoundContainer: {
		height: normalize(9),
		width: normalize(9),
		borderRadius: normalize(4.5),
		backgroundColor: COLORS.YELLOW20
	},
	greetingContainer: {
		flexDirection: "row",
		alignItems: "center"
	},
	listSeprator: {
		height: normalize(1),
		backgroundColor: COLORS.WHITE10
	}
});
export default styles;
