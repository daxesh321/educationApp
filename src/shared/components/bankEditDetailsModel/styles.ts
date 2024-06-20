import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import GlobalStyles from "@shared/theme/globalStyle";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	modalContainer: ViewStyle;
	modalContent: ViewStyle;
	modalTitle: TextStyle;
	input: ViewStyle;
	saveButton: ViewStyle;
	saveButtonText: TextStyle;
	closeButton: ViewStyle;
	textInputContainer: ViewStyle;
	titleTxt: TextStyle;
	inputContainer: ViewStyle;
	scrollContainer: ViewStyle;
	headerContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	modalContainer: {
		flex: 1,
		justifyContent: "flex-end",
		alignItems: "center",
		backgroundColor: COLORS.COLOR_RGBA_00005
	},
	modalContent: {
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		width: "100%",
		maxHeight: "80%"
	},
	modalTitle: {
		fontSize: normalize(18),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	input: {
		borderWidth: normalize(1),
		borderColor: COLORS.GRAY_30,
		borderRadius: normalize(5),
		padding: normalize(10),
		marginBottom: normalize(10)
	},
	saveButton: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderRadius: normalize(5),
		padding: normalize(10),
		alignItems: "center",
		marginTop: normalize(10)
	},
	saveButtonText: {
		color: COLORS.WHITE,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	closeButton: {
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderRadius: normalize(5),
		padding: normalize(10),
		alignItems: "center",
		marginTop: normalize(10)
	},
	closeButtonText: {
		color: COLORS.WHITE,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	titleTxt: {
		color: COLORS.BLACK20,
		paddingVertical: normalize(5),
		marginTop: normalize(10)
	},
	inputContainer: {
		borderWidth: normalize(1),
		flexDirection: "row",
		borderColor: COLORS.BORDER_COLOR,
		borderRadius: normalize(5),
		height: normalize(40),
		marginTop: normalize(0),
		backgroundColor: COLORS.WHITE,
		...GlobalStyles.shadow
	},
	textInputContainer: {
		width: "95%"
	},
	scrollContainer: {
		flexGrow: 1,
		padding: normalize(20)
	},
	headerContainer: {
		justifyContent: "space-between",
		width: "100%",
		flexDirection: "row",
		paddingTop: normalize(20),
		paddingHorizontal: normalize(20),
		alignItems: "center"
	}
});

export default styles;
