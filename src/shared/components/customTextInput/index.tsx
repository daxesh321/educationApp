import React, {useState, FC} from "react";
import {
	KeyboardTypeOptions,
	Text,
	TextInput,
	TouchableOpacity,
	View,
	ViewStyle
} from "react-native";
import styles from "./styles";
import {COLORS} from "@shared/theme/colors";
import {SvgIcons} from "@assets/svg/svgIcons";
import localStrings from "@shared/localization";

interface CustomTextInputProps {
	value: string;
	placeholder?: string;
	onChangeText: (txt: string) => void;
	keyboardType?: KeyboardTypeOptions;
	maxLength?: number;
	errorMessage?: string | undefined;
	svgIcon?: React.ReactNode;
	isCountryCode?: boolean;
	isEyeIconVisible?: boolean;
	onBlur?: (str: string | undefined | unknown) => void;
	inputMainContainerStyle?: ViewStyle;
	inputContainer?: ViewStyle;
	textInputContainer?: ViewStyle;
}

const CustomTextInput: FC<CustomTextInputProps> = ({
	value,
	placeholder,
	onChangeText,
	keyboardType,
	maxLength,
	errorMessage,
	svgIcon,
	isCountryCode,
	isEyeIconVisible = false,
	onBlur,
	inputMainContainerStyle,
	inputContainer,
	textInputContainer
}: CustomTextInputProps) => {
	const [isPasswordSecure, setIsPasswordSecure] = useState<boolean>(
		isEyeIconVisible ? true : false
	);
	const isError = errorMessage?.length !== 0 && errorMessage !== undefined;

	return (
		<>
			<View
				style={
					isError
						? styles.errorMainContainer
						: [styles.mainContainer, inputMainContainerStyle]
				}>
				<View style={styles.iconContainer}>{svgIcon}</View>
				{isCountryCode && (
					<View style={styles.countryCodeContainer}>
						<Text style={styles.countryCodeTxt}>
							{localStrings.customTextInput.indiaCode}
						</Text>
					</View>
				)}
				<View style={[styles.inputContainer, inputContainer]}>
					<TextInput
						onBlur={onBlur}
						autoCorrect={false}
						value={value}
						onChangeText={onChangeText}
						placeholder={placeholder}
						placeholderTextColor={COLORS.INPUT_COLOR}
						style={[styles.textInputContainer, textInputContainer]}
						keyboardType={keyboardType}
						maxLength={maxLength}
						secureTextEntry={isPasswordSecure ? true : false}
					/>
				</View>
				{isEyeIconVisible && (
					<TouchableOpacity
						activeOpacity={0.1}
						onPress={() =>
							isPasswordSecure
								? setIsPasswordSecure(false)
								: setIsPasswordSecure(true)
						}
						style={styles.eyeIconContainer}>
						{isPasswordSecure ? <SvgIcons.EYE_CLOSE /> : <SvgIcons.EYE_OPEN />}
					</TouchableOpacity>
				)}
			</View>
			{isError && (
				<View style={styles.errorContainer}>
					<Text style={styles.errorTxt}>{errorMessage}</Text>
				</View>
			)}
		</>
	);
};

export default CustomTextInput;
