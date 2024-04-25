import React from "react";
import {
	StyleProp,
	Text,
	TextStyle,
	TouchableOpacity,
	ViewStyle,
} from "react-native";
import styles from "./styles";
import GlobalStyles from "@shared/theme/globalStyle";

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
		<TouchableOpacity
			style={containerStyle}
			onPress={onPress}
			disabled={disabled}>
			<Text style={[styles.titleTxt, txtStyle]}>{title}</Text>
		</TouchableOpacity>
	);
};
export default CustomButton;
