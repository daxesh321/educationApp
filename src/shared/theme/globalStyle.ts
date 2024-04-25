import {StyleSheet, ViewStyle} from "react-native";
import {COLORS} from "./colors";
import {normalize} from "@utils/ResponsiveDimension";

interface Style {
	shadow: ViewStyle;
}
const GlobalStyles = StyleSheet.create<Style>({
	shadow: {
		shadowColor: COLORS.PRIMARY_COLOR,
		shadowOffset: {width: 0, height: normalize(8)},
		shadowRadius: normalize(17),
		shadowOpacity: 0.1,
		elevation: 8
	}
});

export default GlobalStyles;
