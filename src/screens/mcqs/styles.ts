import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import { isAndroid } from "@utils/deviceInfo";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
	headerText: TextStyle;
	allTopicContainer: ViewStyle;
	allModulesText: TextStyle;
	moduleContainer: ViewStyle;
	topicHeader: ViewStyle;
	topicContainer: ViewStyle;
	topicText: TextStyle;
	subTopicList: ViewStyle;
	subTopicContainer: ViewStyle;
	subTopicText: TextStyle;
	backIcon:ImageStyle;
	listIcon:ImageStyle;
	selectedIcon:ImageStyle;
	startBtn:ViewStyle;
	startTxt:TextStyle;
}
const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40,
		paddingHorizontal: normalize(20)
	},
	headerText: {
		fontSize: normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		marginVertical: normalize(20)
	},
	allModulesText: {
		fontSize: normalize(13),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.PRIMARY_COLOR,
		marginVertical: normalize(10)
	},
	moduleContainer: {
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		paddingHorizontal:normalize(10),
		height:isAndroid()?"70%":"75%"
	},
	topicHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	topicContainer: {
		flexDirection: "row",
		alignItems: "center",
		margin: normalize(10)
	},
	topicText: {
		fontSize: normalize(18),
		fontFamily:FONT_FAMILY.MONTSERRAT_BOLD,
		marginLeft: normalize(20),
		width: "80%",
		color:COLORS.BLACK,
		textTransform:'capitalize',
	},
	subTopicList: {
		paddingLeft: normalize(30),
		paddingTop: normalize(5)
	},
	subTopicContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		marginBottom: normalize(5),
		marginLeft: normalize(20),
		width:'93%',
		marginTop:normalize(10)
	},
	subTopicText: {
		fontSize: normalize(16),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		textTransform:'capitalize',
		width:'83%',
	},
	allTopicContainer: {
		flexDirection: "row",
		width: "99%",
		alignItems: "center",
		paddingHorizontal: normalize(15)
	},
	backIcon:{
		padding:normalize(10),
		marginLeft:normalize(10)
	},
	listIcon: {
		transform: [{ rotate: "0deg" }],
	  },
	  selectedIcon: {
		transform: [{ rotate: "180deg" }],
	  },
	  startBtn:{
		width: "100%",
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderRadius: 5,
		marginTop: normalize(20),
		position: "absolute",
		bottom: normalize(100),
		marginHorizontal:normalize(20)
	  },
	  startTxt:{
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE
	  }
});
export default styles;
