import React, {memo, useEffect, useMemo} from "react";
import {ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import NavigatorService from "@navigation/navigationService";
import ProfileDetailsComponent from "@shared/components/profileDetailsComponent";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import {getStudentMarkRequest} from "@redux/appState/student/slice";
import localStrings from "@shared/localization";
import ListEmptyContainer from "@shared/components/listEmptyContainer";

interface AcademicDetails {
	courseId: string;
	courseModuleId: string;
	courseModuleName: string;
	courseName: string;
	date: string;
	facultyName: string;
	marks: number;
	resultStatus: string;
	studentExamResultId: string;
	studentId: string;
	timetableId: string;
	type: string;
	userId: string;
}

const StudentMarkDetails = () => {
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getStudentMarkRequest());
	}, [dispatch]);

	const studentMarkData = useSelector(
		(state: RootState) => state?.studentSlice?.studentMarkData?.result
	);

	const renderAcademicDetails = useMemo(
		() =>
			studentMarkData?.map((detail: AcademicDetails, index: number) => (
				<ProfileDetailsComponent
					isTitle
					title={localStrings.studentMarkDetails.marks}
					key1={localStrings.studentMarkDetails.course}
					value1={detail.courseName} // Use detail.courseName instead of studentMarkData.courseName
					key2={localStrings.studentMarkDetails.type}
					value2={detail.type}
					key3={localStrings.studentMarkDetails.date}
					value3={detail.date}
					isExtraDetails
					key4={localStrings.studentMarkDetails.checkedBy}
					value4={detail.facultyName}
					additionalKey
					key5={localStrings.studentMarkDetails.marks}
					value5={detail.marks.toString()} // Convert marks to string
					result
					key6={localStrings.studentMarkDetails.result}
					value6={detail.resultStatus}
					key={index}
				/>
			)),
		[studentMarkData]
	);

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			<View style={styles.headerContainer}>
				<TouchableOpacity
					style={styles.backIconContainer}
					onPress={() => NavigatorService.back()}>
					<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(22)} />
				</TouchableOpacity>
				<Text style={styles.titleTxt}>
					{localStrings.studentMarkDetails.studentMarkDetails}
				</Text>
			</View>
			<ScrollView
				style={styles.scrollContainer}
				contentContainerStyle={{
					flexGrow: 1,
					justifyContent: "center",
					alignItems: "center"
				}}>
				{studentMarkData?.length === 0 ? (
					<ListEmptyContainer title="student marks  details no available" />
				) : (
					<View style={styles.renderContainer}>{renderAcademicDetails}</View>
				)}
			</ScrollView>
		</SafeAreaView>
	);
};

export default memo(StudentMarkDetails);
