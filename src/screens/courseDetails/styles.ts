import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	safeAreaContiner: ViewStyle;
	headerContainer: ViewStyle;
	headerTxt: TextStyle;
	courseDetailsMainContiner: ViewStyle;
	contentTxt: TextStyle;
	mainTopicContainer: ViewStyle;
	mainTopicTxt: TextStyle;
	listSepretorContainer: ViewStyle;
	topicNameTxt: TextStyle;
	topicmaterialContainer: ViewStyle;
	topicmaterialsubContainer: ViewStyle;
	topicMaterialTxt: TextStyle;
	roundContainer: ViewStyle;
	detailsMainContainer: ViewStyle;
	topicMainContainer: ViewStyle;
	topicContainer: ViewStyle;
	moduleTopicNameTxt: TextStyle;
	moduleTopicTiminingTxt: TextStyle;
	videoMainContainer: ViewStyle;
	videoTxt: TextStyle;
	videoContainer: ViewStyle;
	topicCountDetailsContainer: ViewStyle;
	topicVideoConatiner: ViewStyle;
	videoViewContainer: ViewStyle;
	mainExapandTopicContainer: ViewStyle;
	upIconContainer: ImageStyle;
	downIconConatiner: ImageStyle;
	listIconContainer: ViewStyle;
	topicDetailsContainer: ViewStyle;
	topicDetailsSubContainer: ViewStyle;
	videoDisplayContainer: ViewStyle;
	videoDisplaysubContainer: ViewStyle;
	videoExpireContainer: ViewStyle;
	pdfDispalayContainer: ViewStyle;
	pdfDispalaySubContainer: ViewStyle;
	backIconContainer: ViewStyle;
	topicNameContainer: ViewStyle;
	lockOpenImage: ImageStyle;
	lockOpenContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	safeAreaContiner: {
		flex: 1,
		backgroundColor: COLORS.WHITE_40,
		paddingHorizontal: normalize(20)
	},
	headerContainer: {
		flexDirection: "row",
		alignItems: "center"
	},
	headerTxt: {
		fontSize: normalize(20),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		marginLeft: normalize(20)
	},
	courseDetailsMainContiner: {
		marginTop: normalize(10),
		backgroundColor: COLORS.WHITE,
		borderRadius: normalize(10),
		padding: normalize(10),
		marginBottom:60
	},
	contentTxt: {
		fontSize: normalize(16),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK
	},
	mainTopicContainer: {
		flexDirection: "row",
		width: "100%",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: normalize(30)
	},
	mainTopicTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		fontSize: normalize(14),
		color: COLORS.PRIMARY_COLOR,
		textTransform: "capitalize"
	},
	listSepretorContainer: {
		height: normalize(1),
		width: "100%",
		backgroundColor: COLORS.LIGHT_PRIMARY_COLOR,
		marginVertical: normalize(10)
	},
	topicNameTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.BLACK,
		textTransform: "capitalize"
	},
	topicmaterialContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center"
	},
	topicmaterialsubContainer: {
		flexDirection: "row",
		alignItems: "center"
	},
	topicMaterialTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20
	},
	roundContainer: {
		height: normalize(4),
		width: normalize(4),
		borderRadius: normalize(2),
		backgroundColor: COLORS.GRAY20,
		margin: normalize(10),
		alignSelf: "center"
	},
	detailsMainContainer: {
		marginLeft: normalize(20),
		marginTop: normalize(20)
	},
	topicMainContainer: {
		width: "100%"
	},
	topicContainer: {
		flexDirection: "row",
		alignItems: "center"
	},
	moduleTopicNameTxt: {
		fontSize: normalize(14),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.BLACK,
		marginLeft: normalize(20),
		width: "65%"
	},
	moduleTopicTiminingTxt: {
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		fontSize: normalize(14),
		color: COLORS.GRAY20
	},
	videoMainContainer: {
		marginLeft: normalize(40)
	},
	videoTxt: {
		fontSize: normalize(12),
		fontFamily: FONT_FAMILY.MONTSERRAT_SEMI_BOLD,
		color: COLORS.GRAY20,
		textAlign: "center",
		marginLeft: normalize(10)
	},
	videoContainer: {
		flexDirection: "row",
		alignItems: "center",
		width: "100%",
		justifyContent: "space-between"
	},
	topicCountDetailsContainer: {
		flexDirection: "row",
		alignItems: "center"
	},
	topicVideoConatiner: {
		position: "absolute"
	},
	videoViewContainer: {
		height: normalize(96),
		width: normalize(155)
	},
	mainExapandTopicContainer: {
		padding: normalize(10)
	},
	downIconConatiner: {
		transform: [{rotate: "0deg"}]
	},
	upIconContainer: {
		transform: [{rotate: "180deg"}]
	},
	listIconContainer: {
		padding: normalize(10)
	},
	topicDetailsContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		width: "100%",
		position: "absolute",
		top: 70,
		right: 10
	},
	topicDetailsSubContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center"
	},
	videoDisplayContainer: {
		marginLeft: normalize(40),
		margin: normalize(10),
		flexDirection: "row",
		width: "80%",
		justifyContent: "space-between"
	},
	videoDisplaysubContainer: {
		justifyContent: "center",
		alignItems: "center",
		alignSelf: "flex-start",
		borderRadius: normalize(5)
	},
	videoExpireContainer: {
		height: normalize(100),
		width: normalize(180),
		backgroundColor: COLORS.GRAY_30,
		opacity: 1,
		alignItems: "center",
		justifyContent: "center",
		alignSelf: "flex-start",
		borderRadius: normalize(10)
	},
	pdfDispalayContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
		width: "100%"
	},
	pdfDispalaySubContainer: {
		flexDirection: "row"
	},
	backIconContainer: {
		padding: normalize(10)
	},
	topicNameContainer: {
		width: "85%"
	},
	lockOpenImage: {
		marginRight: normalize(10)
	},
	lockOpenContainer: {
		flexDirection: "row",
		width: "80%"
	}
});

export default styles;
