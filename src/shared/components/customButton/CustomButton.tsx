import React from "react";
import {
	StyleProp,
	Text,
	TextStyle,
	TouchableOpacity,
	ViewStyle,
	Platform
} from "react-native";
import styles from "./CustomButton.styles";

interface CustomButtonProps {
	title: string;
	btnStyle?: StyleProp<ViewStyle> | Array<StyleProp<ViewStyle>>;
	onPress?: () => void;
	txtStyle?: TextStyle;
	disabled?: boolean;
	shadow?: boolean; // Add shadow prop
}

const CustomButton: React.FC<CustomButtonProps> = ({
	onPress,
	title,
	disabled,
	btnStyle,
	txtStyle,
	shadow // Receive shadow prop
}) => {
	// Conditionally apply shadow style
	const containerStyle = [
		styles.container,
		btnStyle,
		shadow && styles.shadowContainer
	];

	return (
		<TouchableOpacity
			style={containerStyle}
			onPress={onPress}
			disabled={disabled}>
			<Text style={[styles.titleTxt, txtStyle]}>{title}</Text>
		</TouchableOpacity>
	);
};
export default CustomButton;
