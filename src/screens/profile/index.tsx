import NavigatorService from "@navigation/navigationService";
import {
	setVerifyEmailResponse,
	setVerifyOtpResponse
} from "@redux/appState/auth/slice";
import CustomButton from "@shared/components/customButton";
import {SCREENS} from "@shared/constant";
import React, {memo} from "react";
import {Text} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useDispatch} from "react-redux";
import styles from "./styles";

const Profile = () => {
	const dispatch = useDispatch();
	return (
		<SafeAreaView style={styles.conatiner}>
			<Text>Profile</Text>
			<CustomButton
				title="Sing Out"
				onPress={() => {
					dispatch(setVerifyEmailResponse({}));
					dispatch(setVerifyOtpResponse({}));
					NavigatorService.reset(SCREENS.LOGIN_OTP_SCREEN);
				}}
			/>
		</SafeAreaView>
	);
};
export default memo(Profile);
