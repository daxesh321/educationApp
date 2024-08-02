import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	headerContainer: ViewStyle;
	backIconContainer: ViewStyle;
	headerTxt: TextStyle;
	timeTxt: TextStyle;
	editBtnTxt: TextStyle;
	editBtn: ViewStyle;
	detailsContainer: ViewStyle;
	titleTxt: TextStyle;
	renderContainer: ViewStyle;
	opationsMainContainer: ViewStyle;
	optionContainer: ViewStyle;
	optionIndexTxt: TextStyle;
	OptionsContainer: ViewStyle;
	rightOptionsContainer: ViewStyle;
	wrongOptionsContainer: ViewStyle;
	optionsTxt: TextStyle;
	buttonContainer: ViewStyle;
	previousBtnTxt: TextStyle;
	previousBtn: ViewStyle;
	nextBtnTxt: TextStyle;
	nextBtn: ViewStyle;
	questionTxt: TextStyle;
	questionContainer: ViewStyle;
	questionRoundContainer: ViewStyle;
	questionNumberTxt: TextStyle;
	totalQuestionContainer: ViewStyle;
	currentQuestionTxt: TextStyle;
	totalTxt: TextStyle;
	timeContainer: ViewStyle;
	scrollContainer: ViewStyle;
	nextButton: ViewStyle;
	btnContiner: ViewStyle;
	seletedOptionsContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
	headerContainer: {
		justifyContent: "space-between",
		paddingHorizontal: 15,
		width: "100%",
		padding: normalize(10),
		flexDirection: "row"
	},
	backIconContainer: {
		alignSelf: "flex-start",
		padding: normalize(10)
	},
	headerTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(20),
		color: COLORS.BLACK,
		textTransform: "capitalize"
	},
	timeTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		fontSize: normalize(20),
		color: COLORS.BLACK
	},
	editBtnTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.WHITE,
		padding: normalize(1)
	},
	editBtn: {
		padding: normalize(10),
		backgroundColor: COLORS.BLACK,
		borderRadius: normalize(20)
	},
	detailsContainer: {
		paddingHorizontal: normalize(20),
		marginTop: normalize(20)
	},
	titleTxt: {
		fontSize: normalize(34),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	renderContainer: {},
	opationsMainContainer: {
		width: "100%",
		height: normalize(1),
		backgroundColor: COLORS.GRAY_30,
		marginVertical: normalize(10)
	},
	optionContainer: {
		flexDirection: "row",
		padding: normalize(10),
		alignItems: "center",
		width: "100%",
		justifyContent: "space-between"
	},
	optionIndexTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	OptionsContainer: {
		backgroundColor: COLORS.LIGHT_PINK_10,
		width: "90%",
		padding: normalize(20),
		borderRadius: normalize(5),
		borderWidth: normalize(1),
		borderColor: COLORS.GRAY_30,
		flexDirection: "row",
		justifyContent: "space-between"
	},
	selectedOptionsContainer:{
		backgroundColor: COLORS.LIGHT_PINK_10,
		width: "90%",
		padding: normalize(20),
		borderRadius: normalize(5),
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		flexDirection: "row",
		justifyContent: "space-between"
	},
	
	rightOptionsContainer: {
		backgroundColor: COLORS.LIGHT_PINK_10,
		width: "90%",
		padding: normalize(20),
		borderRadius: normalize(5),
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		flexDirection: "row"
	},
	wrongOptionsContainer: {
		backgroundColor: COLORS.LIGHT_PINK_10,
		width: "90%",
		padding: normalize(20),
		borderRadius: normalize(5),
		borderColor: COLORS.RED70,
		borderWidth: normalize(1),
		flexDirection: "row"
	},
	optionsTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK,
		marginLeft: normalize(10),
		width: "85%"
	},
	buttonContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		width: "90%",
		marginTop: normalize(10),
		alignSelf: "center",
		marginBottom: normalize(10)
	},
	btnContiner: {
		flexDirection: "row",
		marginTop: normalize(10),
		alignSelf: "center",
		marginBottom: normalize(10)
	},
	previousBtnTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	previousBtn: {
		width: "45%",
		backgroundColor: COLORS.LIGHT_PINK_20,
		padding: normalize(20),
		justifyContent: "center",
		alignItems: "center"
	},
	nextBtnTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE
	},
	nextBtn: {
		width: "45%",
		backgroundColor: COLORS.PRIMARY_COLOR,
		padding: normalize(20)
	},
	nextButton: {
		width: "45%",
		alignSelf: "center",
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: COLORS.PRIMARY_COLOR
	},
	questionTxt: {
		fontSize: normalize(18),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.BLACK,
		fontWeight: "600",
		marginBottom: normalize(10)
	},
	questionContainer: {
		width: "100%",
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row",
		marginVertical: normalize(40)
	},
	questionRoundContainer: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		height: normalize(34),
		width: normalize(34),
		borderRadius: normalize(17),
		alignItems: "center",
		justifyContent: "center"
	},
	questionNumberTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE,
		textAlign: "center"
	},
	totalQuestionContainer: {
		flexDirection: "row"
	},
	currentQuestionTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(20),
		color: COLORS.BLACK
	},
	totalTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		fontSize: normalize(20),
		color: COLORS.BLACK
	},
	timeContainer: {
		flexDirection: "row"
	},
	scrollContainer: {
		flex: 1,
		paddingBottom: normalize(100)
	},
	seletedOptionsContainer: {
		width: "90%",
		padding: normalize(20),
		borderRadius: normalize(5),
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		flexDirection: "row",
		justifyContent: "space-between"
	}
});
export default styles;
