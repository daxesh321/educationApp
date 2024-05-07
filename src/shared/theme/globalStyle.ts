import {StyleSheet, ViewStyle} from "react-native";
import {COLORS} from "./colors";
import {normalize} from "@utils/ResponsiveDimension";

interface Style {
	shadow: ViewStyle;
	dark_shadow:ViewStyle;
	shadow_10:ViewStyle;
}
const GlobalStyles = StyleSheet.create<Style>({
	shadow: {
		shadowColor: COLORS.PRIMARY_COLOR,
		shadowOffset: {width: 0, height: normalize(8)},
		shadowRadius: normalize(17),
		shadowOpacity: 0.1,
		elevation: 5
	},
	shadow_10: {
		shadowColor: COLORS.PRIMARY_COLOR,
		shadowOffset: {width: 0, height: normalize(8)},
		shadowRadius: normalize(17),
		shadowOpacity: 0.2,
		elevation: 8
	},
	dark_shadow: {
		shadowColor: COLORS.BLACK,
		shadowOffset: {width: 0, height: normalize(5)},
		shadowRadius: 3.5,
		shadowOpacity: 0.25,
		elevation: 5
	}
});

export default GlobalStyles;
