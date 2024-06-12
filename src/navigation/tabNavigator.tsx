import React from "react";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import styles from "./styles";
import {useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import {getTabScreens} from "./navigationUtills";

const Tab = createBottomTabNavigator();

const TabNavigator: React.FC = () => {
	const userRole = useSelector((state: RootState) => state.authSlice.roleName);

	return (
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
