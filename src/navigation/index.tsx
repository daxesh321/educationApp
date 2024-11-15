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
import AdminDashboard from "@screens/dashboard/adminDashboard";
import StudentDashboard from "@screens/dashboard/studentDashboard";
import FacultyDashboard from "@screens/dashboard/facultyDashboard";
import StudentProfile from "@screens/profile/studentProfile";
import FacultyProfile from "@screens/profile/facultyProfile";
import Course from "@screens/course";
import McqExam from "@screens/mcqsExam";
import OnlineMcqExam from "@screens/onlineExam";
import Attendance from "@screens/attendance";
import StudentAcademicDetails from "@screens/studentAcademicDetails";
import StudentMarkDetails from "@screens/studentMarkDetails"
import StudentWorkExperience from "@screens/studentWorkExperience";
import CourseDetails from "@screens/courseDetails";
import DocumentOpen from "@screens/documentOpen";
import TopicVideo from "@screens/topicsVideo";

export type RootStackParamList = {
	LoginOtp: undefined;
	VerifyOtp: {emailId: string};
	Login: undefined;
	ForgotPassword: undefined;
	Dashboard: undefined;
	Calender: undefined;
	Profile: undefined;
	AdminDashboard: undefined;
	FacultyDashboard: undefined;
	StudentDashboard: undefined;
	StudentProfile: undefined;
	FacultyProfile: undefined;
	Course: undefined;
	McqExam: {title: string};
	OnlineMcqExam: {currentTime: string; endTime: string; title: string};
	Attendance: {
		timetableId: string;
	};
	StudentAcademicDetails: undefined;
	StudentWorkExperience: undefined;
	CourseDetails: undefined;
	DocumentOpen: {
		documentName: string;
		shortId: string;
	};
	TopicVideo: undefined;
	StudentMarkDetails:undefined
};

const Stack = createStackNavigator<RootStackParamList>();

const Navigation = () => {
	const verifyOtpToken = useSelector(
		(state: RootState) => state.authSlice?.verifyOtpData?.result?.accessToken
	);
	const verifyEmailToken = useSelector(
		(state: RootState) => state.authSlice?.verifyEmailData?.result?.accessToken
	);
	const initialRouteName: keyof RootStackParamList =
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
				<Stack.Screen name={SCREENS.LOGIN_OTP_SCREEN} component={LoginOtp} />
				<Stack.Screen name={SCREENS.VERIFY_OTP_SCREEN} component={VerifyOtp} />
				<Stack.Screen name={SCREENS.LOGIN_SCREEN} component={Login} />
				<Stack.Screen
					name={SCREENS.FORGOT_PASSWORD}
					component={ForgotPassword}
				/>
				<Stack.Screen name={SCREENS.DASHBOARD} component={TabNavigator} />
				<Stack.Screen
					name={SCREENS.ADMIN_DASHBOARD}
					component={AdminDashboard}
				/>
				<Stack.Screen
					name={SCREENS.FAULATY_DASHBOARD}
					component={FacultyDashboard}
				/>
				<Stack.Screen
					name={SCREENS.STUDENT_DASHBOARD}
					component={StudentDashboard}
				/>
				<Stack.Screen
					name={SCREENS.STUDENT_PROFILE}
					component={StudentProfile}
				/>
				<Stack.Screen
					name={SCREENS.FACULTY_PROFILE}
					component={FacultyProfile}
				/>
				<Stack.Screen name={SCREENS.COURSE} component={Course} />

				<Stack.Screen name={SCREENS.MCQ_EXAM} component={McqExam} />
				<Stack.Screen
					name={SCREENS.ONLINE_MCQ_EXAM}
					component={OnlineMcqExam}
				/>
				<Stack.Screen name={SCREENS.ATTENDANCE_SCREEN} component={Attendance} />
				<Stack.Screen
					name={SCREENS.STUNDET_DETAILS}
					component={StudentAcademicDetails}
				/>
				<Stack.Screen
					name={SCREENS.STUDENT_WORK_EXPERIENCE}
					component={StudentWorkExperience}
				/>
				<Stack.Screen
					name={SCREENS.STUDENT_COURSE_DETAILS}
					component={CourseDetails}
				/>
				<Stack.Screen name={SCREENS.DOCUMENT_OPEN} component={DocumentOpen} />
				<Stack.Screen name={SCREENS.TOPIC_VIDEO} component={TopicVideo} />
				<Stack.Screen name={SCREENS.STUDENT_MARK_DETAILS} component={StudentMarkDetails} />
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default Navigation;
