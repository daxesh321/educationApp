import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	headerTxt: TextStyle;
	renderContainer: ViewStyle;
	trasectionTxt: TextStyle;
	priceTxt: TextStyle;
	instalmentTxt: TextStyle;
	receiptTxt: TextStyle;
	paidDetailsTxt: TextStyle;
	payNowBtn: ViewStyle;
	payNowDisableBtn: ViewStyle;
	payNowTxt: TextStyle;
	listSepretor: ViewStyle;
	feesContainer: ViewStyle;
	rightIcon: ViewStyle;
	dateContainer: ViewStyle;
	paymentContainer: ViewStyle;
	dueDateTxt: TextStyle;
	containContainer: ViewStyle;
	dowloadReceiptContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		paddingHorizontal: normalize(20),
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
	headerTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		marginTop: normalize(40)
	},
	renderContainer: {
		padding: normalize(10),
		marginTop: normalize(20),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		maxHeight: "79%",
		flex: 1,
		marginBottom: normalize(110)
	},
	trasectionTxt: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
		margin: normalize(10)
	},
	priceTxt: {
		fontSize: normalize(18),
		color: COLORS.PRIMARY_COLOR,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	instalmentTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		marginTop: normalize(5)
	},
	receiptTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK,
		textDecorationLine: "underline"
	},
	paidDetailsTxt: {
		fontSize: normalize(13),
		color: COLORS.GRAY20,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		textTransform: "capitalize"
	},
	dueDateTxt: {
		fontSize: normalize(13),
		color: COLORS.GRAY20,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		textTransform: "capitalize",
		marginTop: normalize(5)
	},
	payNowBtn: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderRadius: normalize(5)
	},
	payNowDisableBtn: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderRadius: normalize(5),
		opacity: 0.5
	},
	payNowTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE
	},
	listSepretor: {
		backgroundColor: COLORS.GRAY_30,
		height: normalize(1),
		margin: normalize(10)
	},
	feesContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center"
	},
	rightIcon: {
		marginRight: normalize(10)
	},
	paymentContainer: {
		marginTop: normalize(20)
	},
	dateContainer: {
		flexDirection: "row",
		marginTop: normalize(5),
		alignItems: "center"
	},
	containContainer: {
		flexGrow: 1
	},
	dowloadReceiptContainer: {
		padding: normalize(10)
	}
});

export default styles;
