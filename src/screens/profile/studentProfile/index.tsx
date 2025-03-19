import {SvgIcons} from "@assets/svg/svgIcons";
import NavigatorService from "@navigation/navigationService";
import {requestUserLogout} from "@redux/appState/auth/slice";
import {
	getStudentDetailsRequest,
	getStudentMarkRequest
} from "@redux/appState/student/slice";
import {
	getProfileImageUrlRequest,
	uploadProfileImageRequest
} from "@redux/appState/user/slice";
import {RootState} from "@redux/configureStore";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import ProfileDetailsComponent from "@shared/components/profileDetailsComponent";
import UploadProfileImage from "@shared/components/uploadProfileImage";
import {SCREENS} from "@shared/constant";
import {DATE_FORMAT} from "@shared/constant/appConfig";
import localStrings from "@shared/localization";
import {normalize} from "@utils/ResponsiveDimension";
import {getFormattedDate} from "@utils/dateManager";
import React, {memo, useEffect, useState} from "react";
import {Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useDispatch, useSelector} from "react-redux";
import styles from "./styles";

const StudentProfile = () => {
	const dispatch = useDispatch();
	const profileUrl = useSelector(
		(state: RootState) =>
			state.userSlice.getProfileImageUrl?.result?.userPhotoUrl
	);
	const studentDetailsData = useSelector(
		(state: RootState) => state?.studentSlice?.studentDetailsData?.result[0]
	);
	const [profileVisible, setProfileVisible] = useState(false);
	const [profileImage, setProfileImage] = useState(profileUrl);

	useEffect(() => {
		dispatch(getStudentDetailsRequest());
	}, [dispatch]);

	useEffect(() => {
		dispatch(getProfileImageUrlRequest());
	}, [profileImage]);

	useEffect(() => {
		if (profileUrl) {
			setProfileImage(profileUrl);
		}
	}, [profileUrl]);

	const handleProfileImageChange = (imagePath: string) => {
		setProfileVisible(false);
		setProfileImage(imagePath);
		dispatch(uploadProfileImageRequest({imagePath}));
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			<View style={styles.subContainer}>
				<View style={styles.headerContainer}>
					<TouchableOpacity
						style={styles.backIconContainer}
						onPress={() => NavigatorService.navigate(SCREENS.DASHBOARD)}>
						<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(10)} />
					</TouchableOpacity>

					<Text style={styles.titleTxt}>{localStrings.profile.profile}</Text>
				</View>
				<View style={styles.profileContainer}>
					<View style={styles.profileSubContainer}>
						<TouchableOpacity onPress={() => setProfileVisible(true)}>
							{profileImage ? (
								<Image style={styles.profileImg} source={{uri: profileImage}} />
							) : (
								<SvgIcons.PROFILE_USER_ICON
									height={normalize(76)}
									width={normalize(76)}
								/>
							)}
							<TouchableOpacity
								style={styles.editIconContainer}
								onPress={() => setProfileVisible(true)}>
								<SvgIcons.EDIT_ICON
									height={normalize(20)}
									width={normalize(20)}
								/>
							</TouchableOpacity>
						</TouchableOpacity>

						<View style={styles.userContainer}>
							<Text style={styles.userNameTxt} numberOfLines={1}>
								{studentDetailsData?.user?.userName}
							</Text>
							<Text style={styles.userRoleTxt}>
								{localStrings.stundentProfile.student}
							</Text>
						</View>
					</View>
				</View>
			</View>
			<View style={{padding: 10}}>
				<TouchableOpacity
					onPress={() => dispatch(requestUserLogout())}
					style={styles.logoutContainer}>
					<SvgIcons.LOGOUT_ICON height={normalize(22)} width={normalize(22)} />
					<Text style={styles.logoutTxt}>
						{localStrings.stundentProfile.logout}
					</Text>
				</TouchableOpacity>
			</View>

			<ScrollView
				contentContainerStyle={styles.scrollContainer}
				showsVerticalScrollIndicator={false}>
				<ProfileDetailsComponent
					key1={localStrings.stundentProfile.email}
					value1={studentDetailsData?.user?.email}
					key2={localStrings.stundentProfile.mobile}
					value2={`${localStrings.profile.indiaCode}${studentDetailsData?.user?.phone}`}
					key3={localStrings.stundentProfile.dob}
					value3={getFormattedDate(
						studentDetailsData?.user.birthDate,
						DATE_FORMAT.DDMMYYYY
					)}
				/>
				<ProfileDetailsComponent
					isTitle
					title={localStrings.stundentProfile.personalInformation}
					key1={localStrings.stundentProfile.registrationDate}
					value1={getFormattedDate(
						studentDetailsData?.enrollmentDate,
						DATE_FORMAT.DDMMYYYY
					)}
					key2={localStrings.stundentProfile.fatherName}
					value2={studentDetailsData?.fatherName}
					key3={localStrings.stundentProfile.motherName}
					value3={studentDetailsData?.motherName}
					isExtraDetails
					key4={localStrings.stundentProfile.parentMobileNo}
					value4={`${localStrings.profile.indiaCode}${studentDetailsData?.parentPhone}`}
				/>
				<TouchableOpacity
					onPress={() => NavigatorService.navigate(SCREENS.STUNDET_DETAILS)}
					style={styles.academicDetails}>
					<Text style={styles.acdemicTxt}>
						{localStrings.stundentProfile.academicDetails}
					</Text>

					<SvgIcons.LEFT_ICON height={normalize(23)} width={normalize(23)} />
				</TouchableOpacity>

				<TouchableOpacity
					onPress={() =>
						NavigatorService.navigate(SCREENS.STUDENT_WORK_EXPERIENCE)
					}
					style={styles.academicDetails}>
					<Text style={styles.acdemicTxt}>
						{localStrings.stundentProfile.workExperience}
					</Text>

					<SvgIcons.LEFT_ICON height={normalize(23)} width={normalize(23)} />
				</TouchableOpacity>

				<ProfileDetailsComponent
					isDescription
					isTitle
					title={localStrings.stundentProfile.courseDetails}
					key1={localStrings.stundentProfile.courseExpectation}
					value1={studentDetailsData?.courseDetails[0].courseExpectation}
					key2={localStrings.stundentProfile.branch}
					value2={studentDetailsData?.user.branch.branchName}
					key3={localStrings.stundentProfile.batch}
					value3={studentDetailsData?.courseDetails[0].batch.batchNo}
					isExtraDetails
					key4={localStrings.stundentProfile.studentCode}
					value4={studentDetailsData?.studentCode}
				/>
				<TouchableOpacity
					onPress={() =>
						NavigatorService.navigate(SCREENS.STUDENT_MARK_DETAILS)
					}
					style={styles.academicDetails}>
					<Text style={styles.acdemicTxt}>
						{localStrings.stundentProfile.studentMark}
					</Text>
					<SvgIcons.LEFT_ICON height={normalize(23)} width={normalize(23)} />
				</TouchableOpacity>

				<UploadProfileImage
					getProfileImagePath={handleProfileImageChange}
					onPressOutside={() => setProfileVisible(false)}
					visible={profileVisible}
					onClosePress={() => setProfileVisible(false)}
				/>
			</ScrollView>
		</SafeAreaView>
	);
};

export default memo(StudentProfile);
