import {StyleSheet, ViewStyle} from "react-native";

interface Styles {
	conatiner: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
	conatiner: {
		justifyContent: "center",
		alignItems: "center",
		flex: 1
	}
});
export default styles;
