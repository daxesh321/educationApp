import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	headerTxt: TextStyle;
	scrollContainer: ViewStyle;
	detailsMainContainer: ViewStyle;
	countTxt: TextStyle;
	detailsTxt: TextStyle;
	leftIconContainer: ViewStyle;
	userContainer: ViewStyle;
	iconContainer: ViewStyle;
	barchartContainer: ViewStyle;
	titleTxt: TextStyle;
	monthlyCountTxt: TextStyle;
	monthlyTopicTxt: TextStyle;
	monthlyContainer: ViewStyle;
	inquireManiContainer: ViewStyle;
	descriptioTxt: TextStyle;
	renderTitleContainer: ViewStyle;
	renderTitleSubConatiner: ViewStyle;
	descriptionContainer: ViewStyle;
	container: ViewStyle;
	xAxisLabelTextStyle: TextStyle;
	monthGraphContainer: ViewStyle;
	monthContaier: ViewStyle;
	collectionContainer: ViewStyle;
	adminListContainer: ViewStyle;
	logoutContainer: ViewStyle;
	graphTxt: TextStyle;
	yAxisTxt: TextStyle;
	logoutTxt: TextStyle;
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40,
		paddingHorizontal: normalize(10)
	},
	headerTxt: {
		fontSize: normalize(22),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	scrollContainer: {flexGrow: 1, paddingBottom: 40},
	detailsMainContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		width: "100%",
		backgroundColor: COLORS.WHITE,
		padding: normalize(10),
		borderRadius: normalize(10),
		margin: normalize(5)
	},
	countTxt: {
		fontSize: normalize(24),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	detailsTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.GRAY20
	},
	leftIconContainer: {
		padding: normalize(10),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(5),
		borderWidth: normalize(1),
		borderColor: COLORS.GRAY_30,
		marginRight: normalize(5)
	},
	userContainer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center"
	},
	iconContainer: {
		marginRight: normalize(20),
		width: normalize(59),
		height: normalize(59),
		backgroundColor: COLORS.PRIMARY_COLOR_20,
		borderRadius: normalize(30),
		alignItems: "center",
		justifyContent: "center"
	},
	barchartContainer: {
		marginTop: normalize(5),
		alignSelf: "center"
	},
	titleTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		fontSize: normalize(22),
		marginTop: normalize(20)
	},
	monthlyCountTxt: {
		fontSize: normalize(24),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	monthlyTopicTxt: {
		color: COLORS.GRAY20,
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		marginTop: normalize(5)
	},
	monthlyContainer: {
		backgroundColor: COLORS.WHITE,
		margin: normalize(10),
		padding: normalize(10),
		width: "45%",
		height: "80%",
		borderRadius: normalize(10)
	},
	inquireManiContainer: {
		backgroundColor: COLORS.WHITE,
		paddingBottom: 40,
		borderRadius: 10,
		padding: 10
	},
	descriptioTxt: {
		fontSize: normalize(10),
		color: COLORS.INPUT_COLOR,
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR
	},
	renderTitleContainer: {
		flexDirection: "row",
		padding: 5,
		width: "100%",
		justifyContent: "space-between"
	},
	renderTitleSubConatiner: {
		flexDirection: "row",
		alignItems: "center"
	},
	descriptionContainer: {
		height: 12,
		width: 12,
		borderRadius: 6,
		marginRight: 8
	},
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center"
	},
	xAxisLabelTextStyle: {
		color: "black",
		textAlign: "center",
		transform: [{rotate: "90deg"}]
	},
	monthGraphContainer: {
		height: normalize(450),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		marginTop: normalize(20)
	},
	monthContaier: {
		backgroundColor: COLORS.WHITE,
		justifyContent: "center",
		alignItems: "center",
		padding: normalize(5)
	},
	collectionContainer: {
		height: normalize(700),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		marginTop: normalize(20)
	},
	adminListContainer: {
		marginTop: normalize(10)
	},
	graphTxt: {
		color: COLORS.BLACK,
		fontSize: normalize(8)
	},
	yAxisTxt: {
		color: COLORS.BLACK,
		fontSize: 8,
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR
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
