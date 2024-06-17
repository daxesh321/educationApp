import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import { normalize } from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
	modelContainer: ViewStyle;
	doneTxt: TextStyle;
}

const styles = StyleSheet.create<Styles>({
	container: {
		flex: 1,
		backgroundColor: COLORS.TRANSPARENT,
		justifyContent: "flex-end"
	},
	modelContainer: {
		backgroundColor: COLORS.WHITE,
		padding:normalize(10),
		borderTopLeftRadius: normalize(10),
		borderTopRightRadius:normalize(10),
	},
	doneTxt: {
		alignSelf: "flex-end",
		fontSize:normalize(20),
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
		color: COLORS.PRIMARY_COLOR
	}
});

export default styles;
