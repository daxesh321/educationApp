import React from "react";
import {
	StyleProp,
	Text,
	TextStyle,
	ViewStyle,
} from "react-native";
import styles from "./styles";
import GlobalStyles from "@shared/theme/globalStyle";
import RNBounceable from "@freakycoder/react-native-bounceable";

interface CustomButtonProps {
	title: string;
	btnStyle?: StyleProp<ViewStyle> | Array<StyleProp<ViewStyle>>;
	onPress?: () => void;
	txtStyle?: TextStyle;
	disabled?: boolean;
	shadow?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
	onPress,
	title,
	disabled,
	btnStyle,
	txtStyle,
	shadow = true
}) => {
	
	const containerStyle = [
		styles.container,
		btnStyle,
		shadow && GlobalStyles.shadow
	];

	return (
		<RNBounceable style={containerStyle} disabled={disabled} onPress={onPress}>
			<Text style={[styles.titleTxt, txtStyle]}>{title}</Text>
		</RNBounceable>
	);
};
export default CustomButton;
