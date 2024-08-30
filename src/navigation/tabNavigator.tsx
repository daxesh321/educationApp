import React from "react";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import styles from "./styles";
import {useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import {getTabScreens} from "./navigationUtills";
import {LOGIN_ROLE_ID_TYPE} from "@shared/constant/appConfig";
import {createStackNavigator} from "@react-navigation/stack";
import {SCREENS} from "@shared/constant";
import adminDashboard from "@screens/dashboard/adminDashboard";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();
const TabNavigator: React.FC = () => {
	const userRole = useSelector((state: RootState) => state.authSlice.roleName);

	return userRole === LOGIN_ROLE_ID_TYPE.ADMIN ? (
		<Stack.Navigator screenOptions={{headerShown:false}}>
			<Stack.Screen name={SCREENS.ADMIN_DASHBOARD} component={adminDashboard} />
		</Stack.Navigator>
	) : (
		<Tab.Navigator
			screenOptions={{
				tabBarStyle: styles.tabBarContainer,
				headerShown: false,
				tabBarShowLabel: false
			}}>
			{getTabScreens(userRole)}
		</Tab.Navigator>
	);
};

export default TabNavigator;
