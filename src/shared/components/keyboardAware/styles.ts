
import { COLORS } from "@shared/theme/colors";
import {StyleSheet, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
	keyboardContainer: ViewStyle;
}
const styles = StyleSheet.create<Styles>({
	container: {
		flexGrow: 1
	},
	keyboardContainer: {
		flexGrow: 1,
		backgroundColor: COLORS.WHITE
	}
});
export default styles;
