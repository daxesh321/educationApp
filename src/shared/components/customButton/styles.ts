import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";
import GlobalStyles from '@shared/theme/globalStyle'

interface Styles {
	container: ViewStyle;
	titleTxt: TextStyle;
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
	}
});
export default styles;
