import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
	titleTxt: TextStyle;
	shadowContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	container: {
		width: "100%",
		padding: normalize(10),
		justifyContent: "center",
		alignItems: "center",
		borderRadius: normalize(5),
		backgroundColor: COLORS.WHITE
	},
	titleTxt: {
		fontSize: normalize(20),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	shadowContainer: {
		shadowColor: COLORS.BLACK,
		shadowOffset: {
			width: 0,
			height: 3
		},
		shadowOpacity: 0.27,
		shadowRadius: 4.65,
		elevation: 6
	}
});
export default styles;
