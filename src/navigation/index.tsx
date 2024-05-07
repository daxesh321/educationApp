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

const Stack = createStackNavigator();

const Navigation = () => {
	const verifyOtpToken = useSelector(
		(state: RootState) => state.authSlice?.verifyOtpData?.result?.accessToken
	);
	const verifyEmailToken = useSelector(
		(state: RootState) => state.authSlice?.verifyEmailData?.result?.accessToken
	);
	const initialRouteName =
		verifyOtpToken || verifyEmailToken
			? SCREENS.DASHBOARD
			: SCREENS.LOGIN_OTP_SCREEN;
	return (
		<NavigationContainer
			ref={(navigatorRef: NavigationContainerRef<{}>) => {
				NavigationService.setTopLevelNavigator(navigatorRef);
			}}>
			<Stack.Navigator
				initialRouteName={initialRouteName}
				screenOptions={{headerShown: false}}>
					<Stack.Screen name={SCREENS.DASHBOARD} component={TabNavigator} />
				<Stack.Screen name={SCREENS.LOGIN_OTP_SCREEN} component={LoginOtp} />
				<Stack.Screen name={SCREENS.VERIFY_OTP_SCREEN} component={VerifyOtp} />
				<Stack.Screen name={SCREENS.LOGIN_SCREEN} component={Login} />
				<Stack.Screen
					name={SCREENS.FORGOT_PASSWORD}
					component={ForgotPassword}
				/>
			
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default Navigation;
