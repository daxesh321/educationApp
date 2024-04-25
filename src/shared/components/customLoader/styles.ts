import {COLORS} from "@shared/theme/colors";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, ViewStyle} from "react-native";

interface Style {
	container: ViewStyle;
	lottieContainer: ViewStyle;
}
const styles = StyleSheet.create<Style>({
	container: {
		flex: 1,
		backgroundColor: COLORS.TRANSPARENT,
		position: "absolute",
		top: 0,
		bottom: 0,
		left: 0,
		right: 0,
		justifyContent: "center",
		alignItems: "center"
	},
	lottieContainer: {height: '100%', width: '100%'}
});

export default styles;
