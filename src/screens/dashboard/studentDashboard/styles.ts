import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	profileContainer: ViewStyle;
	headerContainer: ViewStyle;
	brachNameTxt: TextStyle;
	brachContainer: ViewStyle;
	scheduleContainer: ViewStyle;
	scheduleTxt: TextStyle;
	eventContainer: ViewStyle;
	eventTimeTxt: TextStyle;
	eventTitle: TextStyle;
	eventLocationContainer: ViewStyle;
	eventIcon: ImageStyle;
	eventAreaTxt: TextStyle;
	eventCityTXt: TextStyle;
	eventTimeContainer: ViewStyle;
	lectureContainer: ViewStyle;
	lectureTxt: TextStyle;
	attendanceConatiner: ViewStyle;
	attendanceTxt: TextStyle;
	monthConatiner: ViewStyle;
	monthNameTxt: TextStyle;
	monthDateTxt: TextStyle;
	seletdMonthDateTxt: TextStyle;
	monthDayTxt: TextStyle;
	selectedEventContainer: ViewStyle;
	selectedContainer: ViewStyle;
	listSperetorContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE20
	},
	headerContainer: {
		paddingHorizontal: normalize(15),
		borderBottomLeftRadius: normalize(10),
		borderBottomRightRadius: normalize(10),
		backgroundColor: COLORS.WHITE
	},
	brachNameTxt: {
		fontSize: normalize(34),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	brachContainer: {
		backgroundColor: COLORS.WHITE20,
		flex: 1
	},
	scheduleContainer: {
		paddingHorizontal: normalize(15),
		backgroundColor: COLORS.WHITE20
	},
	scheduleTxt: {
		fontSize: normalize(22),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		marginVertical: normalize(20)
	},
	eventContainer: {
		padding: normalize(10),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10)
	},
	eventTimeTxt: {
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_MEDIUM,
		color: COLORS.BLACK
	},
	eventTitle: {
		marginTop: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		fontSize: normalize(16)
	},
	eventLocationContainer: {
		width: "55%",
		justifyContent: "center",
		alignItems: "center",
		flexDirection: "row"
	},
	eventIcon: {
		height: normalize(20),
		width: normalize(20),
		marginRight: normalize(5)
	},
	eventAreaTxt: {
		margin: normalize(5),
		color: COLORS.GRAY20,
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	eventCityTXt: {
		marginTop: normalize(10),
		marginBottom: normalize(10),
		color: COLORS.GRAY20,
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	eventTimeContainer: {
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row"
	},
	lectureContainer: {
		alignItems: "center",
		backgroundColor: COLORS.PRIMARY_COLOR,
		padding: normalize(4),
		borderRadius: normalize(2)
	},
	lectureTxt: {
		fontSize: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE,
		textTransform: "uppercase"
	},
	attendanceConatiner: {
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: COLORS.LIGHT_RED,
		padding: normalize(10),
		borderRadius: normalize(5)
	},
	attendanceTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(16),
		padding: normalize(5),
		color: COLORS.PRIMARY_COLOR
	},
	monthConatiner: {
		marginTop: normalize(30),
		margin: normalize(12),
		justifyContent: "center",
		alignItems: "center"
	},
	monthNameTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_MEDIUM,
		color: COLORS.GRAY20
	},
	monthDateTxt: {
		fontSize: normalize(22),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	seletdMonthDateTxt: {
		fontSize: normalize(22),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE
	},
	monthDayTxt: {
		fontSize: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_MEDIUM,
		color: COLORS.GRAY20
	},
	selectedEventContainer: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		padding: normalize(5),
		borderRadius: normalize(100)
	},
	selectedContainer: {
		width: normalize(29),
		height: normalize(2),
		backgroundColor: COLORS.PRIMARY_COLOR,
		marginTop: normalize(5)
	},
	listSperetorContainer: {
		height: normalize(20),
		width: "100%"
	},
	profileContainer: {
		alignSelf:'flex-end'
	}
});
export default styles;
