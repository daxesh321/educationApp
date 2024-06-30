import React, {memo} from "react";
import {useSelector} from "react-redux";
import AdminDashboard from "./adminDashboard";
import FacultyDashboard from "./facultyDashboard";
import StudentDashboard from "./studentDashboard";
import {RootState} from "@redux/configureStore";
import { LOGIN_ROLE_ID_TYPE } from "@shared/constant/appConfig";

const Dashboard = () => {
	const userRole: string = useSelector(
		(state: RootState) => state.authSlice.roleName
	);
	const renderDashboard = () => {
		switch (userRole) {
			case LOGIN_ROLE_ID_TYPE.ADMIN:
				return <AdminDashboard />;

			case LOGIN_ROLE_ID_TYPE.FACULTY:
				return <FacultyDashboard />;

			case LOGIN_ROLE_ID_TYPE.STUDENT:
				return <StudentDashboard />;

			default:
				return <StudentDashboard />;
		}
	};
	return renderDashboard();
};
export default memo(Dashboard);
