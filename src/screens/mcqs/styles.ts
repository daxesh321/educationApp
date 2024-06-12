import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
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
	backIcon:ImageStyle
}
const styles = StyleSheet.create<Styles>({
	conatiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE20,
		paddingHorizontal: normalize(20)
	},
	headerText: {
		fontSize: normalize(34),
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
		paddingHorizontal:normalize(10)
	},
	topicHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		width: "90%",
	},
	topicContainer: {
		flexDirection: "row",
		alignItems: "center",
		margin: normalize(10)
	},
	topicText: {
		fontSize: normalize(18),
		fontWeight: "bold",
		marginLeft: normalize(20),
		width: "80%"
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
		width:'85%'
	},
	subTopicText: {
		fontSize: normalize(16),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD
	},
	allTopicContainer: {
		flexDirection: "row",
		width: "99%",
		alignItems: "center",
		paddingHorizontal: normalize(15)
	},
	backIcon:{
		padding:normalize(10)
	}
});
export default styles;
