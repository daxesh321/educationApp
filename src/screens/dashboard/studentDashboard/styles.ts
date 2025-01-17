import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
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
	attendanceContainer: ViewStyle;
	lectureTxt: TextStyle;
	attendanceConatiner: ViewStyle;
	onlineExamContiner:ViewStyle;
	presentAttendanceConatiner:ViewStyle;
	absentAttendanceConatiner: ViewStyle;
	disableContainer: ViewStyle;
	attendanceTxt: TextStyle;
	disableTxt: TextStyle;
	monthConatiner: ViewStyle;
	monthNameTxt: TextStyle;
	monthDateTxt: TextStyle;
	seletdMonthDateTxt: TextStyle;
	monthDayTxt: TextStyle;
	selectedEventContainer: ViewStyle;
	selectedContainer: ViewStyle;
	unSelectedContainer: ViewStyle;
	monthMainConatiner: ViewStyle;
	currentMonthContainer: ViewStyle;
	monthTxt: TextStyle;
	yearTxt: TextStyle;
	itemSeparatorContainer: ViewStyle;
	contentContainer: ViewStyle;
	unSelectedEventContainer: ViewStyle;
	profileIconContainer: ViewStyle;
	profileIcon: ImageStyle;
	classroomTxt: TextStyle;
	headerIconContainer: ViewStyle;
	iconContainer: ViewStyle;
	profileImage: ImageStyle;
	batchTxt:TextStyle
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
		backgroundColor: COLORS.WHITE_40,
		flex: 1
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
		fontSize: normalize(16),
		textTransform: "capitalize"
	},
	eventLocationContainer: {
		width: "55%",
		marginTop: normalize(10),
		flexDirection: "row",
		alignItems: "center"
	},
	eventIcon: {
		height: normalize(14),
		width: normalize(14)
	},
	eventAreaTxt: {
		marginLeft: normalize(10),
		color: COLORS.GRAY20,
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	eventCityTXt: {
		marginTop: normalize(10),
		marginBottom: normalize(10),
		marginLeft: normalize(5),
		color: COLORS.GRAY20,
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	eventTimeContainer: {
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row",
		width: "90%",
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
		alignSelf:'center',
		borderRadius: normalize(5),
		flexDirection:'row',
	},
	onlineExamContiner:{
		marginTop:normalize(10),
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: COLORS.PRIMARY_COLOR,
		padding: normalize(10),
		borderRadius: normalize(5),

	},
	disableContainer: {
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: COLORS.BORDER_COLOR10,
		padding: normalize(10),
		borderRadius: normalize(5),
		marginTop: normalize(10)
	},
	attendanceTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(16),
		padding: normalize(5),
		color: COLORS.WHITE
	},
	disableTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(16),
		padding: normalize(5),
		color: COLORS.WHITE
	},
	monthConatiner: {
		margin: normalize(12),
		justifyContent: "center",
		alignItems: "center"
	},
	monthNameTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_MEDIUM,
		color: COLORS.GRAY20,
		textTransform: "uppercase"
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
		borderRadius: normalize(25),
		height: normalize(50),
		width: normalize(50),
		justifyContent: "center",
		alignItems: "center"
	},
	unSelectedEventContainer: {
		padding: normalize(5),
		height: normalize(50),
		width: normalize(50),
		justifyContent: "center",
		alignItems: "center"
	},
	selectedContainer: {
		width: normalize(30),
		height: normalize(3),
		borderRadius: normalize(3),
		backgroundColor: COLORS.PRIMARY_COLOR,
		marginTop: normalize(5)
	},
	unSelectedContainer: {
		width: normalize(6),
		height: normalize(6),
		borderRadius: normalize(3),
		backgroundColor: COLORS.WHITE,
		marginTop: normalize(5)
	},
	monthMainConatiner: {
		flexDirection: "row",
		alignItems: "center",
		marginTop: normalize(15)
	},
	currentMonthContainer: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		alignItems: "center",
		height: normalize(68),
		width: normalize(64),
		justifyContent: "center",
		borderRadius: normalize(5)
	},
	monthTxt: {
		color: COLORS.WHITE,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(14)
	},
	yearTxt: {
		color: COLORS.WHITE,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(14)
	},
	itemSeparatorContainer: {
		height: normalize(30),
		backgroundColor: COLORS.PRIMARY_COLOR,
		width: normalize(1),
		alignSelf: "center"
	},
	contentContainer: {
		paddingBottom: normalize(120),
		flexGrow: normalize(1)
	},
	profileIconContainer: {
		alignSelf: "center"
	},
	profileIcon: {
		height: normalize(38),
		width: normalize(38),
		borderRadius: normalize(19)
	},
	classroomTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
		marginLeft: normalize(10)
	},
	headerIconContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		width: "100%",
		alignItems: "center",
		marginTop: normalize(10)
	},
	iconContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		width: "100%",
		alignItems: "center",
		marginTop: normalize(10)
	},
	profileImage: {
		height: normalize(38),
		width: normalize(38),
		borderRadius: normalize(19)
	},
	attendanceContainer: {
		alignSelf: "flex-end",
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row"
	},
	absentAttendanceConatiner:{
		marginRight: normalize(10),
		backgroundColor:COLORS.RED60 ,
		alignItems: "center",
		padding: normalize(4),
		borderRadius: normalize(2)
	},
	presentAttendanceConatiner:{
		marginRight: 10,
		backgroundColor: COLORS.GREEN60,
		alignItems: "center",
		padding: normalize(4),
		borderRadius: normalize(2)
	},
	batchTxt:{
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
	}
});
export default styles;
