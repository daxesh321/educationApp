import {COLORS} from "@shared/theme/colors";
import {normalize} from "@utils/ResponsiveDimension";
import {
	ViewStyle,
	StyleSheet,
	TextStyle,
	ImageStyle,
	Dimensions
} from "react-native";

interface Style {
	container: ViewStyle;
	titleTextStyle: TextStyle;
}
const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create<Style>({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center"
	},
	titleTextStyle: {
		fontSize: normalize(20),
		color: COLORS.BLACK
	}
});
export default styles;
