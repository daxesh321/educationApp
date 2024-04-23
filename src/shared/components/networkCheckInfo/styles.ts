import { COLORS } from "@shared/theme/colors";
import { FONT_FAMILY } from "@shared/theme/fontFamily";
import { normalize } from "@utils/ResponsiveDimension";
import {StyleSheet, ViewStyle, TextStyle, ImageStyle} from "react-native";
interface style {
	container: ViewStyle;
	textStyle: TextStyle;
	subTextStyle: TextStyle;
	img: ImageStyle;
	mainView: ViewStyle;
	btnView: ViewStyle;
	btnTxt: TextStyle;
}
const styles = StyleSheet.create<style>({
	container: {
		flex: 1,
		backgroundColor:COLORS.WHITE,
		padding: normalize(10),
		justifyContent: "center",
		alignItems: "center"
	},
	textStyle: {
		marginTop: normalize(60),
		fontSize: normalize(34),
		textAlign: "center",
		color: COLORS.BLACK,
		fontFamily:FONT_FAMILY.MONTSERRAT_BOLD
	},
	subTextStyle: {
		marginTop: normalize(10),
		fontSize: normalize(18),
		textAlign: "center",
		color: COLORS.GRAY10,
		lineHeight: normalize(28),
		fontFamily:FONT_FAMILY.MONTSERRAT_BOLD
	},
	img: {height:normalize(200), width: normalize(200), alignSelf: "center"},
	mainView: {height: "100%", width: "100%"},
	btnView: {
		backgroundColor: COLORS.LIGHT_PINK,
		height: normalize(50),
		justifyContent: "center",
		alignItems: "center",
		width: "85%",
		borderRadius: normalize(50),
		marginTop: normalize(30)
	},
	btnTxt: {
		color: COLORS.WHITE,
		fontFamily:FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(22),
		letterSpacing: normalize(2)
	}
});

export default styles;
