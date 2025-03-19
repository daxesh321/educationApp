import React, {memo, useEffect, useState} from "react";
import {Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";
import localStrings from "@shared/localization";
import {useDispatch, useSelector} from "react-redux";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {
	getFacultyBillingRequest,
	getFacultyDetailsRequest
} from "@redux/appState/faculty/slice";
import {RootState} from "@redux/configureStore";
import {requestUserLogout} from "@redux/appState/auth/slice";
import {
	getProfileImageUrlRequest,
	uploadProfileImageRequest
} from "@redux/appState/user/slice";
import DropDownPicker from "react-native-dropdown-picker";
import UploadProfileImage from "@shared/components/uploadProfileImage";
import {COLORS} from "@shared/theme/colors";
import moment from "moment";
import {monthOptionsList} from "@shared/constant";

const BankDetailsComponent = ({title}: {title: string}) => {
	return <Text style={styles.userDetailTxt}>{title}</Text>;
};

const FacultyProfile = () => {
	const dispatch = useDispatch();
	const FacultyDetailsData = useSelector(
		(state: RootState) => state?.facultySlice?.facultyDetailsData?.result
	);
	const profileUrl = useSelector(
		(state: RootState) =>
			state.userSlice.getProfileImageUrl?.result?.userPhotoUrl
	);

	const facultyBillingData = useSelector(
		(state: RootState) =>
			state?.facultySlice?.facultyBillingData?.result?.timeTable || []
	);

	const totals = facultyBillingData?.reduce(
		(acc, lecture) => {
			acc.totalHours += lecture.totalHours;
			acc.lectureCount += lecture.lectureCount;
			acc.totalAmountForMonth += lecture.totalAmountForMonth;
			return acc;
		},
		{totalHours: 0, lectureCount: 0, totalAmountForMonth: 0}
	);

	const [profileVisible, setProfileVisible] = useState(false);
	const [profileImage, setProfileImage] = useState(profileUrl);
	const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

	const [selectedYear, setSelectedYear] = useState<number>(
		new Date().getFullYear()
	);
	const [monthlyData, setMonthlyData] = useState({
		totalLectures: 0,
		totalHours: 0,
		totalAmount: 0
	});
	const [open, setOpen] = useState(false);
	const [monthOptions, setMonthOptions] = useState(monthOptionsList);

	useEffect(() => {
		dispatch(getFacultyDetailsRequest());
		dispatch(getProfileImageUrlRequest());
	}, [dispatch]);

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

	const handleMonthChange = (value: string | null) => {
		setSelectedMonth(value);
		if (value) {
			const data = {
				month: value,
				year: selectedYear
			};

			dispatch(getFacultyBillingRequest(data));
			setMonthlyData({
				totalLectures: 0,
				totalHours: 0,
				totalAmount: 0
			});
		}
	};

	useEffect(() => {
		// Update monthly data when facultyBillingData is available
		if (facultyBillingData && facultyBillingData.length > 0) {
			const billingInfo = facultyBillingData[0]; // Assume we're dealing with one month at a time
			setMonthlyData({
				totalLectures: billingInfo.lectureCount,
				totalHours: billingInfo.totalHours,
				totalAmount: billingInfo.totalAmount
			});
		}
	}, [facultyBillingData]);

	const billingDate = moment(
		FacultyDetailsData?.faculty_billings[0]?.billingDate
	).format("DD/MM/YYYY");
	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			<View style={styles.subContainer}>
				<View style={styles.headerContainer}>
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
							<Text numberOfLines={1} style={styles.userNameTxt}>
								{FacultyDetailsData?.userName}
							</Text>
							<Text style={styles.userRoleTxt}>
								{localStrings.profile.Faculty}
							</Text>
						</View>
					</View>
				</View>
				<TouchableOpacity
					onPress={() => dispatch(requestUserLogout())}
					style={styles.logoutContainer}>
					<SvgIcons.LOGOUT_ICON height={normalize(18)} width={normalize(18)} />
					<Text style={styles.logoutTxt}>{localStrings.profile.logOut}</Text>
				</TouchableOpacity>
			</View>

			<ScrollView
				contentContainerStyle={[
					styles.scrollContainer,
					{paddingBottom: normalize(300)}
				]}
				style={styles.userDetailsContainer}
				showsVerticalScrollIndicator={false}>
				<View style={styles.userPersonalDetailsContainer}>
					<View style={styles.userDetailsSubContainer}>
						<Text style={styles.userMainTxt}>
							{`${localStrings.profile.indiaPhoneCode}${FacultyDetailsData?.userPhone}`}
						</Text>
						<Text style={styles.userDetailTxt}>
							{localStrings.profile.phone}
						</Text>
					</View>
					<View style={styles.userDetailsSubContainer}>
						<Text style={styles.userMainTxt}>
							₹{FacultyDetailsData?.totalBillingAmount}
						</Text>
						<Text style={styles.userDetailTxt}>
							{localStrings.profile.totalEarnings}
						</Text>
					</View>
				</View>

				<View style={styles.userEmailDetailsContainer}>
					<Text style={styles.userMainTxt}>
						{FacultyDetailsData?.userEmail}
					</Text>
					<Text style={styles.userDetailTxt}>{localStrings.profile.email}</Text>
				</View>

				{FacultyDetailsData?.faculty_billings?.length > 0 && (
					<View style={styles.userEmailDetailsContainer}>
						<Text style={styles.userMainTxt}>
							{localStrings.profile.billingInformation}
						</Text>
						<Text style={styles.userDetailTxt}>
							{`₹${FacultyDetailsData?.faculty_billings[0]?.amount}${localStrings.profile.hour}`}
						</Text>
						<Text style={styles.userDetailTxt}>
							{`${localStrings.profile.applicableFrom} ${billingDate}`}
						</Text>
					</View>
				)}

				<View style={styles.userEmailDetailsContainer}>
					<Text style={styles.userMainTxt}>
						{localStrings.profile.bankInformation}
					</Text>
					<BankDetailsComponent title={FacultyDetailsData?.bankName} />
					<BankDetailsComponent title={FacultyDetailsData?.accountNo} />
					<BankDetailsComponent title={FacultyDetailsData?.ifscCode} />
					<BankDetailsComponent title={FacultyDetailsData?.branchName} />
				</View>

				<DropDownPicker
					open={open}
					value={selectedMonth}
					items={monthOptions}
					setOpen={setOpen}
					setValue={setSelectedMonth}
					setItems={setMonthOptions}
					onChangeValue={handleMonthChange}
					placeholder="Select a month"
					style={styles.dropDown}
					containerStyle={styles.dropDownContainer}
					onOpen={() => {
						setOpen(true);
					}}
					onClose={() => {
						setOpen(false);
					}}
					listMode="SCROLLVIEW" // Ensures proper scrolling in the dropdown
					scrollViewProps={{
						nestedScrollEnabled: true // Enable nested scrolling for Android
					}}
				/>

				{selectedMonth &&
					(monthlyData.totalLectures > 0 ||
					monthlyData.totalHours > 0 ||
					monthlyData.totalAmount > 0 ? (
						<View style={styles.userEmailDetailsContainer}>
							<Text style={styles.userMainTxt}>
								{localStrings.profile.totalLectures} {totals.lectureCount}
							</Text>
							<Text style={styles.userMainTxt}>
								{localStrings.profile.totalHours} {totals.totalHours}
							</Text>
							<Text style={styles.userMainTxt}>
								{localStrings.profile.totalAmount} ₹{totals.totalAmountForMonth}
							</Text>
						</View>
					) : (
						<Text
							style={[
								styles.userMainTxt,
								{marginTop: 10, color: COLORS.PRIMARY_COLOR}
							]}>
							{localStrings.profile.thereIsNoDataForThisMonth}
						</Text>
					))}
			</ScrollView>
			<UploadProfileImage
				getProfileImagePath={handleProfileImageChange}
				onPressOutside={() => setProfileVisible(false)}
				visible={profileVisible}
				onClosePress={() => setProfileVisible(false)}
			/>
		</SafeAreaView>
	);
};

export default memo(FacultyProfile);
