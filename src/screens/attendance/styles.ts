import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	attendanceaContainer: ViewStyle;
	nameTxt: TextStyle;
	attendanceIconContainer: ViewStyle;
	attendanceaMainContainer: ViewStyle;
	headerTxt: TextStyle;
	rightIconContainer: ViewStyle;
	activeRightIconContainer: ViewStyle;
	activeWrongIconContainer: ViewStyle;
	wrongIconContainer: ViewStyle;
	headerContainer: ViewStyle;
  backIconContainer:ViewStyle
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40
	},
	headerContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		width: "65%",
		paddingHorizontal: normalize(5)
	},
  backIconContainer:{
    padding:normalize(10)
  },	
	attendanceaContainer: {
		backgroundColor: COLORS.WHITE,
		marginVertical: normalize(10),
		padding: normalize(20),
		borderRadius: normalize(10),
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row"
	},
	nameTxt: {
		fontSize: normalize(16),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD
	},
	attendanceIconContainer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center"
	},
	attendanceaMainContainer: {
		paddingHorizontal: normalize(15)
	},
	headerTxt: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		marginVertical: normalize(20),
		color:COLORS.BLACK
	},
	rightIconContainer: {
		marginRight: normalize(10),
		opacity: 0.5
	},
	activeRightIconContainer: {
		marginRight: normalize(10),
		opacity: 1
	},
	activeWrongIconContainer: {
		opacity: 1
	},
	wrongIconContainer: {
		opacity: 0.5
	}
});

export default styles;
