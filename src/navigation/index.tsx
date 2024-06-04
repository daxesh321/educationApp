import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {
	NavigationContainer,
	NavigationContainerRef
} from "@react-navigation/native";
import {SCREENS} from "@shared/constant";
import TabNavigator from "./tabNavigator";
import LoginOtp from "@screens/auth/loginOtp";
import VerifyOtp from "@screens/auth/verifyOtp";
import Login from "@screens/auth/login";
import ForgotPassword from "@screens/auth/forgotPassword";
import NavigationService from "@navigation/navigationService";
import {useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import dashboard from "@screens/dashboard";

export type RootStackParamList = {
	LoginOtp: undefined;
	VerifyOtp: {mobileNo: string};
	Login: undefined;
	ForgotPassword: undefined;
	Dashboard: undefined;
	Calender: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const Navigation = () => {
	const verifyOtpToken = useSelector(
		(state: RootState) => state.authSlice?.verifyOtpData?.result?.accessToken
	);
	const verifyEmailToken = useSelector(
		(state: RootState) => state.authSlice?.verifyEmailData?.result?.accessToken
	);

	const roleName = useSelector((state: RootState) => state.authSlice?.roleName);

	
	const initialRouteName: keyof RootStackParamList =
		verifyOtpToken || verifyEmailToken
			? roleName !== "admin"
				? SCREENS.DASHBOARD
				: SCREENS.CALENDER_SCREEN
			: SCREENS.LOGIN_OTP_SCREEN;

	return (
		<NavigationContainer
			ref={(navigatorRef: NavigationContainerRef<{}>) => {
				NavigationService.setTopLevelNavigator(navigatorRef);
			}}>
			<Stack.Navigator
				initialRouteName={initialRouteName}
				screenOptions={{headerShown: false}}>
				 <Stack.Screen name={SCREENS.LOGIN_OTP_SCREEN} component={LoginOtp} />
				<Stack.Screen name={SCREENS.VERIFY_OTP_SCREEN} component={VerifyOtp} />
				<Stack.Screen name={SCREENS.LOGIN_SCREEN} component={Login} />
				<Stack.Screen
					name={SCREENS.FORGOT_PASSWORD}
					component={ForgotPassword}
				/> 
				<Stack.Screen name={SCREENS.DASHBOARD} component={TabNavigator} />
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default Navigation;
