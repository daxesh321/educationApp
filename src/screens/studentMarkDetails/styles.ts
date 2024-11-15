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
	scrollContainer:ViewStyle,
	renderContainer:ViewStyle
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
    headerContainer: {
		flexDirection: "row",
		alignItems: "center",
	},
	backIconContainer: {
		padding: normalize(10)
	},
	subContainer: {
		paddingHorizontal: normalize(10),
	},
	titleTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
	},
	btnEnable:{
		margin: normalize(20),
		backgroundColor: COLORS.PRIMARY_COLOR,
		width:"60%",
		alignSelf:'center',
		
	},
	btnDisable:{
		margin: normalize(20),
		backgroundColor: COLORS.GRAY,
		width:"60%",
		alignSelf:'center',
	},
	btnTxt:{color: COLORS.WHITE},
	scrollContainer:{
		paddingBottom: normalize(40) 
	},
	renderContainer:{
		paddingHorizontal: normalize(10)
	}
});

export default styles;
