import {COLORS} from "@shared/theme/colors";
import {FONT_FAMILY} from "@shared/theme/fontFamily";
import {normalize} from "@utils/ResponsiveDimension";
import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
	headerContainer: ViewStyle;
	safeAreaContiner:ViewStyle
	headerTxt: TextStyle;
	fullScreenVideo:ViewStyle;
	fullScreen:ViewStyle;
	fullScreenButton:ViewStyle;
	videoContainer:ViewStyle;
	video:ViewStyle;
	backIconContainer:ViewStyle
}

const styles = StyleSheet.create<Styles>({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center"
	},
	safeAreaContiner: {
		flex: 1,
	},
	headerTxt: {
		fontSize: normalize(34),
		color: COLORS.BLACK,
		fontFamily: FONT_FAMILY.MONTSERRAT_BOLD,
	},
	headerContainer: {
		width: "100%",
		padding: normalize(2),
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row"
	},
	fullScreenVideo: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullScreen: {
        width: '100%',
        height: '100%',
    },
    fullScreenButton: {
        position: 'absolute',
        top: normalize(10),
        right: normalize(10),
        zIndex: 1,
    },
	videoContainer: {
        flex: 1,
    },
	video: {
       flex:1
    },
	backIconContainer:{
		padding:normalize(10)
	}
});

export default styles;
