import React from "react";
import {useColorScheme} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import {createStackNavigator} from "@react-navigation/stack";
import {NavigationContainer} from "@react-navigation/native";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
/**
 * ? Local & Shared Imports
 */
import {SCREENS} from "@shared/constant/index";
import {LightTheme, DarkTheme, palette} from "@theme/themes";
import HomeScreen from "@screens/home";
import SearchScreen from "@screens/search/SearchScreen";
import ProfileScreen from "@screens/profile/ProfileScreen";
import LoginScreen from "@screens/auth/login";
import Login from "@screens/auth/login";
import LoginOtp from "@screens/auth/loginOtp";
import NavigationService from "@navigation/navigationService";
import VerifyOtp from "@screens/auth/verifyOtp";
import ForgotPassword from "@screens/auth/forgotPassword";

// ? Screens

// ? If you want to use stack or tab or both
// const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const Navigation = () => {
	// const renderTabIcon = (
	// 	route: any,
	// 	focused: boolean,
	// 	color: string,
	// 	size: number
	// ) => {
	// 	let iconName = "home";
	// 	switch (route.name) {
	// 		case SCREENS.HOME:
	// 			iconName = focused ? "home" : "home-outline";
	// 			break;
	// 		case SCREENS.SEARCH:
	// 			iconName = focused ? "search" : "search-outline";
	// 			break;
	// 		case SCREENS.NOTIFICATION:
	// 			iconName = focused ? "notifications" : "notifications-outline";
	// 			break;
	// 		case SCREENS.PROFILE:
	// 			iconName = focused ? "person" : "person-outline";
	// 			break;
	// 		default:
	// 			iconName = focused ? "home" : "home-outline";
	// 			break;
	// 	}
	// 	return <Icon name={iconName} size={size} color={color} />;
	// };

	// const RenderTabNavigation = () => {
	// 	return (
	// 		<Tab.Navigator
	// 			screenOptions={({route}) => ({
	// 				headerShown: false,
	// 				tabBarIcon: ({focused, color, size}) =>
	// 					renderTabIcon(route, focused, color, size),
	// 				tabBarActiveTintColor: palette.primary,
	// 				tabBarInactiveTintColor: "gray",
	// 				tabBarStyle: {
	// 					backgroundColor: isDarkMode ? palette.black : palette.white
	// 				}
	// 			})}>
	// 			<Tab.Screen name={SCREENS.HOME} component={HomeScreen} />
	// 			<Tab.Screen name={SCREENS.SEARCH} component={SearchScreen} />
	// 			<Tab.Screen name={SCREENS.PROFILE} component={ProfileScreen} />
	// 		</Tab.Navigator>
	// 	);
	// };

	return (
		<NavigationContainer
			ref={(navigatorRef: any) => {
				NavigationService.setTopLevelNavigator(navigatorRef);
			}}>
			<Stack.Navigator screenOptions={{headerShown: false}}>
				<Stack.Screen name={SCREENS.LOGIN_SCREEN} component={Login} />
				<Stack.Screen name={SCREENS.LOGIN_OTP_SCREEN} component={LoginOtp} />
				<Stack.Screen name={SCREENS.VERIFY_OTP_SCREEN} component={VerifyOtp} />
				<Stack.Screen name={SCREENS.HOME_SCREEN} component={HomeScreen} />
				<Stack.Screen
					name={SCREENS.FORGOT_PASSWORD}
					component={ForgotPassword}
				/>
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default Navigation;
