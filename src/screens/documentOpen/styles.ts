import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
	headerContainer: ViewStyle;
	headerTxt: TextStyle;
	safeAreaContiner: ViewStyle;
	headerIconContainer: ViewStyle;
	pdfContainer: ViewStyle;
	loaderContainer: ViewStyle;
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
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		width: "50%"
	},
	headerContainer: {
		width: "100%",
		padding: normalize(2),
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row"
	},
	headerIconContainer: {
		padding: normalize(10)
	},
	pdfContainer: {
		flex: 1
	},
	loaderContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center"
	}
});

export default styles;
