import {StyleSheet, TextStyle, ViewStyle} from "react-native";

interface Styles {
	container: ViewStyle;
	titleTxt: TextStyle;
	shadowContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	container: {
		width: "100%",
		padding: 15,
		justifyContent: "center",
		alignItems: "center",
		borderRadius: 8,
		backgroundColor: "white"
	},
	titleTxt: {
		fontSize: 20,
		color: "black"
	},
	shadowContainer: {
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 3
		},
		shadowOpacity: 0.27,
		shadowRadius: 4.65,
		elevation: 6
	}
});
export default styles;
