import React, {useState} from "react";
import {Text} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import CustomTextInput from "@shared/components/customTextInput";

interface HomeScreenProps {}

const HomeScreen: React.FC<HomeScreenProps> = () => {
	const [mobileNumber, setMobileNumber] = useState("");

	return (
		<SafeAreaView style={{flex: 1}}>
			<Text style={styles.titleTextStyle}>Home Screen</Text>
			<CustomTextInput
				value={mobileNumber}
				placeholder="enter mobile number"
				onChangeText={(txt: string) => {
					setMobileNumber(txt);
				}}
				errorMessage={"enter valid "}
			/>
		</SafeAreaView>
	);
};

export default HomeScreen;
