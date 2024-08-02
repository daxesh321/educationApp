import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
	rederContainer: ViewStyle;
	headerContainer: ViewStyle;
	mcqContainer: ViewStyle;
	mcqTxt: TextStyle;
	activeTxt: TextStyle;
	titleTxt: TextStyle;
	detailsContainer: ViewStyle;
	addressTxt: TextStyle;
	descriptionContainer: ViewStyle;
	moduleContainer: ViewStyle;
	totalTxt: TextStyle;
	nameTxt: TextStyle;
	safeAreaContiner: ViewStyle;
	headerTxt: TextStyle;
	containContiner: ViewStyle;
	lineContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center"
	},
	safeAreaContiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40,
		paddingHorizontal: normalize(20)
	},
	headerTxt: {
		fontSize: normalize(20),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	rederContainer: {
		backgroundColor: COLORS.WHITE,
		borderWidth: normalize(1),
		borderColor: COLORS.PRIMARY_COLOR,
		padding: normalize(10),
		marginTop: normalize(20),
		borderRadius: normalize(5)
	},
	headerContainer: {
		width: "100%",
		padding: normalize(2),
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row"
	},
	mcqContainer: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		padding: normalize(4),
		justifyContent: "center",
		alignItems: "center",
		borderRadius: normalize(2)
	},
	mcqTxt: {
		fontSize: normalize(10),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE,
		textTransform:'uppercase'
	},
	activeTxt: {
		fontSize: normalize(12),
		color: COLORS.PRIMARY_COLOR,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		textTransform: "uppercase"
	},
	titleTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		marginTop: normalize(10)
	},
	detailsContainer: {
		alignItems: "center",
		flexDirection: "row",
		width: "50%",
		marginTop: normalize(10)
	},
	addressTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
		marginLeft: normalize(10)
	},
	descriptionContainer: {
		flexDirection: "row",
		marginTop: normalize(30),
		alignItems: "center"
	},
	moduleContainer: {
		flexDirection: "row"
	},
	nameTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
		marginLeft: normalize(5)
	},
	totalTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	containContiner: {
		paddingBottom: normalize(100)
	},
	lineContainer: {
		height: normalize(20),
		width: normalize(1),
		backgroundColor: COLORS.GRAY20,
		alignSelf: "center",
		marginHorizontal: normalize(10)
	}
});

export default styles;
