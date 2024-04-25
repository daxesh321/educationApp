import React from "react";
import {createStackNavigator} from "@react-navigation/stack";
import {
	NavigationContainer,
	NavigationContainerRef
} from "@react-navigation/native";
import {SCREENS} from "@shared/constant/index";
import HomeScreen from "@screens/home";
import Login from "@screens/auth/login";
import LoginOtp from "@screens/auth/loginOtp";
import NavigationService from "@navigation/navigationService";
import VerifyOtp from "@screens/auth/verifyOtp";
import ForgotPassword from "@screens/auth/forgotPassword";

const Stack = createStackNavigator();

const Navigation = () => {
	return (
		<NavigationContainer
			ref={(navigatorRef: NavigationContainerRef<{}>) => {
				NavigationService.setTopLevelNavigator(navigatorRef);
			}}>
			<Stack.Navigator screenOptions={{headerShown: false}}>
				<Stack.Screen name={SCREENS.LOGIN_OTP_SCREEN} component={LoginOtp} />
				<Stack.Screen name={SCREENS.VERIFY_OTP_SCREEN} component={VerifyOtp} />
				<Stack.Screen name={SCREENS.LOGIN_SCREEN} component={Login} />
				<Stack.Screen
					name={SCREENS.FORGOT_PASSWORD}
					component={ForgotPassword}
				/>
				<Stack.Screen name={SCREENS.HOME_SCREEN} component={HomeScreen} />
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default Navigation;
