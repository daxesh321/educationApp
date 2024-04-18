import React from "react";
import {FC} from "react";
import {KeyboardTypeOptions, Text, TextInput, View} from "react-native";
import styles from "./styles";
import {STRINGS} from "@shared/constant/strings";
import {COLORS} from "@shared/theme/colors";

interface CustomTextInputProps {
	value: string;
	placeholder?: string;
	onChangeText: (txt: string) => void;
	keyboardType?: KeyboardTypeOptions;
	maxLength?: number;
	errorMessage?: string | undefined;
	svgIcon?: React.ReactNode;
	isCountryCode?: boolean;
	secureTextEntry?: boolean;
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
	secureTextEntry
}: CustomTextInputProps) => {
	return (
		<>
			<View style={styles.container}>
				<View style={styles.iconContainer}>{svgIcon}</View>
				{isCountryCode && (
					<View style={styles.countryCodeContainer}>
						<Text style={styles.countryCodeTxt}>{STRINGS.COUNTRY_CODE}</Text>
					</View>
				)}
				<View style={styles.inputContainer}>
					<TextInput
						value={value}
						onChangeText={onChangeText}
						placeholder={placeholder}
						placeholderTextColor={COLORS.INPUT_COLOR}
						style={styles.textInputContainer}
						keyboardType={keyboardType}
						maxLength={maxLength}
						secureTextEntry={secureTextEntry}
					/>
				</View>
			</View>
			{errorMessage?.length !== 0 && (
				<View style={styles.errorContainer}>
					<Text style={styles.errorTxt}>{errorMessage}</Text>
				</View>
			)}
		</>
	);
};

export default CustomTextInput;
