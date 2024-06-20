import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { SCREENS } from "@shared/constant";
import Dashboard from "@screens/dashboard";
import AdminDashboard from "@screens/dashboard/adminDashboard";
import FacultyDashboard from "@screens/dashboard/facultyDashboard";
import StudentDashboard from "@screens/dashboard/studentDashboard";
import Attendance from "@screens/attendance";

const Stack = createStackNavigator()

const DashboardStack = ()=>{
    return(
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen component={Dashboard} name={SCREENS.DASHBOARD}/>
            <Stack.Screen component={AdminDashboard} name={SCREENS.ADMIN_DASHBOARD}/>
            <Stack.Screen component={FacultyDashboard} name={SCREENS.FAULATY_DASHBOARD}/>
            <Stack.Screen component={StudentDashboard} name={SCREENS.STUDENT_DASHBOARD}/>
            <Stack.Screen component={Attendance} name={SCREENS.ATTENDANCE_SCREEN}/>
        </Stack.Navigator>
    )
}

export default DashboardStack