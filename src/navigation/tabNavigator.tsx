import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SCREENS, TAB_BAR_ICON } from "@shared/constant";
import Dashboard from "@screens/dashboard";
import { Text, View } from "react-native";
import styles from "./styles";
import { normalize } from "@utils/ResponsiveDimension";
import localStrings from "@shared/localization";
import { SvgProps } from "react-native-svg";
import Attendance from "@screens/attendance";
import FacultyProfile from "@screens/profile/facultyProfile";
import { useSelector } from "react-redux";
import { RootState } from "@redux/configureStore";
import StudentProfile from "@screens/profile/studentProfile";
import StudentDashboard from "@screens/dashboard/studentDashboard";
import Course from "@screens/course";
import Mcqs from "@screens/mcqs";
import studentFees from "@screens/studentFees";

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
	const userRole: any = useSelector((state: RootState) => state.authSlice.roleName);
console.log("usrRole",userRole);

	const TabBarIcon: React.FC<TabBarIconProps> = ({ focused, icon, label }: TabBarIconProps) => (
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
				tabBarShowLabel: false,
			}}
		>
			{userRole === "faculty" ? (
				<>
					<Tab.Screen
						name={SCREENS.DASHBOARD}
						component={Dashboard}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.DASHBOARD}
									label={localStrings.bottomTabBar.dashboard}
								/>
							),
						})}
					/>
					<Tab.Screen
						name={SCREENS.ATTENDANCE_SCREEN}
						component={Attendance}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.Attendance}
									label={localStrings.bottomTabBar.attendance}
								/>
							),
						})}
					/>
					<Tab.Screen
						name={SCREENS.FACULTY_PROFILE}
						component={FacultyProfile}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.PROFILE}
									label={localStrings.bottomTabBar.profile}
								/>
							),
						})}
					/>
				</>
			) : userRole === "student" ? (
				<>
					<Tab.Screen
						name={SCREENS.STUDENT_DASHBOARD}
						component={StudentDashboard}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.DASHBOARD}
									label={localStrings.bottomTabBar.dashboard}
								/>
							),
						})}
					/>
					<Tab.Screen
						name={SCREENS.COURSE}
						component={Course}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.Attendance}
									label={localStrings.bottomTabBar.myCourse}
								/>
							),
						})}
					/>
		
					<Tab.Screen
						name={SCREENS.STUDENT_FEES}
						component={studentFees}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.FEES}
									label={localStrings.bottomTabBar.fees}
								/>
							),
						})}
					/>
					<Tab.Screen
						name={SCREENS.MCQS}
						component={Mcqs}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.MCQ}
									label={localStrings.bottomTabBar.mcq}
								/>
							),
						})}
					/>

				</>
			) : (
				// Default fallback, can be customized or redirected to an error screen
				<>
					<Tab.Screen
						name={SCREENS.STUDENT_DASHBOARD}
						component={StudentDashboard}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.DASHBOARD}
									label={localStrings.bottomTabBar.dashboard}
								/>
							),
						})}
					/>
					<Tab.Screen
						name={SCREENS.ATTENDANCE_SCREEN}
						component={Attendance}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.Attendance}
									label={localStrings.bottomTabBar.attendance}
								/>
							),
						})}
					/>
					<Tab.Screen
						name={SCREENS.PROFILE_SCREEN}
						component={StudentProfile}
						options={({ route }) => ({
							tabBarIcon: ({ focused }) => (
								<TabBarIcon
									focused={focused}
									icon={TAB_BAR_ICON.PROFILE}
									label={localStrings.bottomTabBar.profile}
								/>
							),
						})}
					/>
				</>
			)}
		</Tab.Navigator>
	);
};

export default TabNavigator;
