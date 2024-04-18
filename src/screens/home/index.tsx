import React, {memo} from "react";
import {Text} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";

interface HomeScreenProps {}

const HomeScreen: React.FC<HomeScreenProps> = () => {
	return (
		<SafeAreaView
			style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
			<Text style={styles.titleTextStyle}>Home Screen</Text>
			<CustomButton
				title="Sign Out"
				shadow
				onPress={() => NavigatorService.reset(SCREENS.LOGIN_SCREEN)}
			/>
		</SafeAreaView>
	);
};

export default memo(HomeScreen);
