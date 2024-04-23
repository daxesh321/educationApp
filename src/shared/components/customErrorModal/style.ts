import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet} from "react-native";

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.TRANSPARENT
	},
	innerContainer: {
		position: "absolute",
		bottom: 0,
		right: 0,
		left: 0,
		padding: normalize(16),
		backgroundColor: COLORS.WHITE,
		borderTopLeftRadius: normalize(10),
		borderTopRightRadius: normalize(10)
	},
	circle: {
		justifyContent: "center",
		alignSelf: "center",
		alignItems: "center",
		width: normalize(130),
		height: normalize(130),
		borderRadius: normalize(130) / 2,
		backgroundColor: COLORS.RED10
	},
	messageTextStyle: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.BLACK,
		alignSelf: "center",
		fontSize: normalize(20),
		marginTop: normalize(24),
		lineHeight: normalize(28),
		textAlign: "center"
	},
	contentTextStyle: {
		fontFamily: FONT_FAMILY.MONTSERRAT_REGULAR,
		color: COLORS.NEUTRAL80,
		alignSelf: "center",
		fontSize: normalize(14),
		marginTop: normalize(8),
		lineHeight: normalize(22)
	},
	okayButtonStyle: {
		alignItems: "center",
		marginTop: normalize(24),
		borderRadius: normalize(4),
		backgroundColor: COLORS.PRIMARY_COLOR,
		borderStyle: "solid",
		borderWidth: normalize(1),
		borderColor: COLORS.WHITE
	},
	okayTextStyle: {
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.WHITE,
		fontSize: normalize(14),
		lineHeight: normalize(20),
		padding: normalize(12)
	},

	failureIcon: {height: normalize(55), width: normalize(55)}
});

export default styles;
