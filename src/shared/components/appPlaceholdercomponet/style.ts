import {COLORS} from "@shared/theme/colors";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
}
const styles = StyleSheet.create<Styles>({
	container: {
		position: "absolute",
		right: normalize(0),
		top: normalize(0)
	}
});
export default styles;
