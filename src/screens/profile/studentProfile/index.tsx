import React, {memo, useState} from "react";
import {Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {Asset} from "@assets/images";
import ProfileDetailsComponent from "@shared/components/profileDetailsComponent";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";
import NavigatorService from "@navigation/navigationService";
import localStrings from "@shared/localization";
import StudentEditDetailsModel from "@shared/components/studentEditDetailsModel";
import {useDispatch} from "react-redux";
import {requestLogout} from "@redux/appState/auth/slice";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";

interface AcademicDetails {
	degree: string;
	schoolName: string;
	stream: string;
	completionYear: string;
	percentage: string;
}
const StudentProfile = () => {
	const [visible, setVisible] = useState(false);
	const [academicInfo, setAcademicInfo] = useState({
		degree: "S.S.C",
		schoolName: "Adani Vidya Mandir, Makarba.",
		stream: "Science",
		completionYear: "2011",
		percentage: "86%"
	});
	const dispatch = useDispatch();

	const handleAcademicInfo = (newAcademicInfo: AcademicDetails) => {
		setAcademicInfo(newAcademicInfo);
		setVisible(false);
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon/>
			<View style={styles.subContainer}>
				<View style={styles.headerContainer}>
					<TouchableOpacity
						style={styles.backIconContainer}
						onPress={() => NavigatorService.back()}>
						<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(41)} />
					</TouchableOpacity>
					<Text style={styles.titleTxt}>{localStrings.profile.profile}</Text>
				</View>
				<View style={styles.profileContainer}>
				<SvgIcons.PROFILE_USER_ICON height={normalize(76)} width={normalize(76)}/>
					<View style={styles.userContainer}>
						<Text style={styles.userNameTxt}>John Doe</Text>
						<Text style={styles.userRoleTxt}>Faculty</Text>
					</View>
				</View>
				<TouchableOpacity
					onPress={() => dispatch(requestLogout())}
					style={styles.logoutContainer}>
					<SvgIcons.LOGOUT_ICON height={normalize(22)} width={normalize(22)} />
					<Text style={styles.logoutTxt}>Log out</Text>
				</TouchableOpacity>
			</View>
			<ScrollView
				contentContainerStyle={styles.scrollContainer}
				showsVerticalScrollIndicator={false}>
				<ProfileDetailsComponent
					key1="Email"
					value1="johndoe@gmail.com"
					key2="Mobile"
					value2="+91 - 9033056422"
					key3="D.O.B"
					value3="13/08/1992"
				/>
				<ProfileDetailsComponent
					isTitle
					title="Personal Information"
					key1="Registration Date"
					value1="22/05/2024"
					key2="Father Name"
					value2="Sam Doe"
					key3="Mother Name"
					value3="Mother Name"
					isExtraDetails
					key4="Parent Mobile No"
					value4="+91 - 9033056422"
				/>
				<ProfileDetailsComponent
					EditIcon
					isTitle
					title="Academic Details"
					key1="Degree"
					value1={academicInfo.degree}
					key2="School Name"
					value2={academicInfo.schoolName}
					key3="Stream"
					value3={academicInfo.stream}
					isExtraDetails
					key4="Completion Year"
					value4={academicInfo.completionYear}
					additionalKey
					key5="Percentage"
					value5={academicInfo.percentage}
					onPress={() => setVisible(true)}
				/>
				<ProfileDetailsComponent
					isTitle
					title="Work Experience"
					key1="Company Name"
					value1="Hidden-brains Technology"
					key2="Designation"
					value2="UI/UX Design Head"
					key3="Profile"
					value3="Profile Here"
					isExtraDetails
					key4="Experience"
					value4="8.6 Years"
				/>
				<ProfileDetailsComponent
					isDescription={true}
					isTitle
					title="Course Details"
					key1="Course Expectation"
					value1="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard."
					key2="Branch"
					value2="Maninagar, Ahmedabad"
					key3="Batch"
					value3="US_AT_B08"
					isExtraDetails
					key4="Student Code"
					value4="US_AT_C01_01"
				/>
				<StudentEditDetailsModel
					onSave={handleAcademicInfo}
					onClose={() => setVisible(false)}
					visible={visible}
					academicInfo={academicInfo}
					onPressOutside={() => setVisible(false)}
				/>
			</ScrollView>
		</SafeAreaView>
	);
};

export default memo(StudentProfile);
