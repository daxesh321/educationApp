import React from "react";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {SCREENS, TAB_BAR_ICON} from "@shared/constant";
import Dashboard from "@screens/dashboard";
import Profile from "@screens/profile";
import Report from "@screens/report";
import {Text, View} from "react-native";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import localStrings from "@shared/localization";
import {SvgProps} from "react-native-svg";

const Tab = createBottomTabNavigator();

interface TabBarIconProps {
	focused: boolean;
	icon: {
		active: React.FC<SvgProps>;
		inactive: React.FC<SvgProps>;
	};
	label: string;
}

const TabNavigator: React.FC = () => {
	const isAdmin = false;

	const TabBarIcon: React.FC<TabBarIconProps> = ({
		focused,
		icon,
		label
	}: TabBarIconProps) => (
		<View style={styles.tabBarIconContainer}>
			{focused ? (
				<icon.active height={normalize(20)} width={normalize(20)} />
			) : (
				<icon.inactive height={normalize(20)} width={normalize(20)} />
			)}
			<Text style={focused ? styles.tabBarActiveTxt : styles.tabBarDeactiveTxt}>
				{label}
			</Text>
		</View>
	);

	return (
		<Tab.Navigator
			screenOptions={{
				tabBarStyle: styles.tabBarContainer,
				headerShown: false,
				tabBarShowLabel: false
			}}>
			<Tab.Screen
				name={SCREENS.DASHBOARD}
				component={Dashboard}
				options={({route}) => ({
					tabBarIcon: ({focused}) => (
						<TabBarIcon
							focused={focused}
							icon={TAB_BAR_ICON.DASHBOARD}
							label={localStrings.bottomTabBar.dashboard}
						/>
					)
				})}
			/>
			<Tab.Screen
				name={SCREENS.REPORT_SCREEN}
				component={Report}
				options={({route}) => ({
					tabBarIcon: ({focused}) =>
						<TabBarIcon
							focused={focused}
							icon={TAB_BAR_ICON.Attendance}
							label={localStrings.bottomTabBar.report}
						/>
				})}
			/>
			<Tab.Screen
				name={SCREENS.PROFILE_SCREEN}
				component={Profile}
				options={({route}) => ({
					tabBarIcon: ({focused}) =>
						<TabBarIcon
					focused={focused}
					icon={TAB_BAR_ICON.PROFILE}
					label={localStrings.bottomTabBar.profile}
				/>
				})}
			/>
		</Tab.Navigator>
	);
};

export default TabNavigator;
