import { SCREENS, TAB_BAR_ICON } from "@shared/constant";
import React from "react";
import DashboardStack from "./bottomTabStacks/dashboardStack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import localStrings from "@shared/localization";
import { Text, View } from "react-native";
import styles from "./styles";
import { normalize } from "@utils/ResponsiveDimension";
import { SvgProps } from "react-native-svg";
import facultyProfile from "@screens/profile/facultyProfile";
import course from "@screens/course";
import studentFees from "@screens/studentFees";
import mcqs from "@screens/mcqs";
import studentProfile from "@screens/profile/studentProfile";
import { LOGIN_ROLE_ID_TYPE } from "@shared/constant/appConfig";

interface TabBarIconProps {
    focused: boolean;
    icon: {
        active: React.FC<SvgProps>;
        inactive: React.FC<SvgProps>;
    };
    label: string;
}

const Tab = createBottomTabNavigator();

const TabBarIcon: React.FC<TabBarIconProps> = ({ focused, icon, label }) => (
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


export const getTabScreens = (userRole:string) => {

    switch (userRole) {
        case LOGIN_ROLE_ID_TYPE.ADMIN:
            return (
                <Tab.Screen
                    name={SCREENS.ADMIN_DASHBOARD}
                    component={DashboardStack}
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <TabBarIcon
                                focused={focused}
                                icon={TAB_BAR_ICON.DASHBOARD}
                                label={localStrings.bottomTabBar.dashboard}
                            />
                        )
                    }}
                />
            );
        case LOGIN_ROLE_ID_TYPE.FACULTY:
            return (
                <>
                    <Tab.Screen
                        name={SCREENS.FAULATY_DASHBOARD}
                        component={DashboardStack}
                        options={{
                            tabBarIcon: ({ focused }) => (
                                <TabBarIcon
                                    focused={focused}
                                    icon={TAB_BAR_ICON.DASHBOARD}
                                    label={localStrings.bottomTabBar.dashboard}
                                />
                            )
                        }}
                    />
                    <Tab.Screen
                        name={SCREENS.FACULTY_PROFILE}
                        component={facultyProfile}
                        options={{
                            tabBarIcon: ({ focused }) => (
                                <TabBarIcon
                                    focused={focused}
                                    icon={TAB_BAR_ICON.PROFILE}
                                    label={localStrings.bottomTabBar.profile}
                                />
                            )
                        }}
                    />
                </>
            );
        case LOGIN_ROLE_ID_TYPE.STUDENT:
            return (
                <>
                    <Tab.Screen
                        name={SCREENS.STUDENT_DASHBOARD}
                        component={DashboardStack}
                        options={{
                            tabBarIcon: ({ focused }) => (
                                <TabBarIcon
                                    focused={focused}
                                    icon={TAB_BAR_ICON.DASHBOARD}
                                    label={localStrings.bottomTabBar.dashboard}
                                />
                            )
                        }}
                    />
                    <Tab.Screen
                        name={SCREENS.COURSE}
                        component={course}
                        options={{
                            tabBarIcon: ({ focused }) => (
                                <TabBarIcon
                                    focused={focused}
                                    icon={TAB_BAR_ICON.Attendance}
                                    label={localStrings.bottomTabBar.myCourse}
                                />
                            )
                        }}
                    />
                    <Tab.Screen
                        name={SCREENS.STUDENT_FEES}
                        component={studentFees}
                        options={{
                            tabBarIcon: ({ focused }) => (
                                <TabBarIcon
                                    focused={focused}
                                    icon={TAB_BAR_ICON.FEES}
                                    label={localStrings.bottomTabBar.fees}
                                />
                            )
                        }}
                    />
                    <Tab.Screen
                        name={SCREENS.MCQS}
                        component={mcqs}
                        options={{
                            tabBarIcon: ({ focused }) => (
                                <TabBarIcon
                                    focused={focused}
                                    icon={TAB_BAR_ICON.MCQ}
                                    label={localStrings.bottomTabBar.mcq}
                                />
                            )
                        }}
                    />
                    <Tab.Screen
                        name={SCREENS.STUDENT_PROFILE}
                        component={studentProfile}
                        options={{
                            tabBarIcon: ({ focused }) => (
                                <TabBarIcon
                                    focused={focused}
                                    icon={TAB_BAR_ICON.PROFILE}
                                    label={localStrings.bottomTabBar.profile}
                                />
                            )
                        }}
                    />
                </>
            );
        default:
            return (
                <Tab.Screen
                    name={SCREENS.DASHBOARD}
                    component={DashboardStack}
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <TabBarIcon
                                focused={focused}
                                icon={TAB_BAR_ICON.DASHBOARD}
                                label={localStrings.bottomTabBar.dashboard}
                            />
                        )
                    }}
                />
            );
    }
};