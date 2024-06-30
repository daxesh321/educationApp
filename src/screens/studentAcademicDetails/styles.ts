import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
    headerContainer:ViewStyle
	backIconContainer:ViewStyle
	subContainer: ViewStyle;
    titleTxt:TextStyle;
	btnEnable:ViewStyle;
	btnDisable:ViewStyle;
	btnTxt:TextStyle;

}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		paddingHorizontal: normalize(20),
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
    headerContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		width: "90%"
	},
	backIconContainer: {
		padding: normalize(10)
	},
	subContainer: {
		paddingHorizontal: normalize(10),
	},
	titleTxt: {
		fontSize: normalize(25),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		textAlign: "center"
	},
	btnEnable:{
		marginTop: normalize(20),
		backgroundColor: COLORS.PRIMARY_COLOR
	},
	btnDisable:{
		marginTop: normalize(20),
		backgroundColor: COLORS.GRAY
	},
	btnTxt:{color: COLORS.WHITE}
});

export default styles;
