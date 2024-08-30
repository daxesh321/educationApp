import React, {memo, useMemo, useState} from "react";
import {ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";
import CustomButton from "@shared/components/customButton";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import NavigatorService from "@navigation/navigationService";
import ProfileDetailsComponent from "@shared/components/profileDetailsComponent";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import {COLORS} from "@shared/theme/colors";
import StudentEditDetailsModel from "@shared/components/studentEditDetailsModel";
import {
	setStudentDetailsResponse,
	updateStudentAcademicDetailsDataRequest
} from "@redux/appState/student/slice";
import {StudentProfileResponse} from "@redux/appState/student/reaponseModel";
import localStrings from "@shared/localization";

interface AcademicDetails {
	studentAcademicId?: string;
	degree: string;
	institution: string;
	stream: string;
	completionYear: string;
	percentage: string;
}

interface ResultDetails {
	studentId: string;
	enrollmentDate: string;
	fatherName: string;
	motherName: string;
	parentPhone: string;
	studentCode: string;
	user: {
		userName: string;
		phone: string;
		email: string;
		birthDate: null;
		branch: {
			branchId: string;
			branchName: string;
		};
	};
	academicDetails: [
		{
			studentAcademicId: string;
			degree: string;
			institution: string;
			stream: string;
			completionYear: string;
			percentage: string;
		},
		{
			studentAcademicId: string;
			degree: string;
			institution: string;
			stream: string;
			completionYear: string;
			percentage: string;
		}
	];
	workExperienceDetails: [
		{
			workExperienceId: string;
			companyName: string;
			designation: string;
			profile: string;
			years: string;
			months: string;
		},
		{
			workExperienceId: string;
			companyName: string;
			designation: string;
			profile: string;
			years: string;
			months: string;
		}
	];
	courseDetails: [
		{
			studentCourseId: string;
			courseId: string;
			courseExpectation: string;
			courseFees: string;
			discount: string;
			totalFees: string;
			feesStructure: string;
			batch: {
				batchId: string;
				batchNo: string;
			};
		}
	];
}

const StudentAcademicDetails = () => {
	const [visible, setVisible] = useState<boolean>(false);
	const [hasModifed, setHasModified] = useState<boolean>(true);
	const studentAcademicData: StudentProfileResponse = useSelector(
		(state: RootState) => state?.studentSlice?.studentDetailsData
	);
	const {result} = studentAcademicData;
	const studentData = result[0]?.academicDetails;
	const [acedemicInfo, setAcedemicInfo] = useState<AcademicDetails>();
	const dispatch = useDispatch();

	const handleEditPress = (detail: AcademicDetails) => {
		setVisible(true);
		setAcedemicInfo(detail);
	};

	const handleSaveDetails = (data: AcademicDetails) => {
		const mappedData = studentData.map((item: AcademicDetails) => {
			if (item.studentAcademicId === data.studentAcademicId) {
				return {
					...item,
					degree: data.degree,
					institution: data.institution,
					stream: data.stream,
					percentage: data.percentage,
					completionYear: data.completionYear
				};
			}
			return item;
		});
		const updatedResult = result.map((res: ResultDetails) =>
			res?.academicDetails ? {...res, academicDetails: mappedData} : res
		);
		dispatch(
			setStudentDetailsResponse({
				...studentAcademicData,
				result: updatedResult
			})
		);
		setHasModified(false);
		setVisible(false);
	};

	const handleOnSaveDetails = () => {
		const reqObj = {
			academicDetails: studentData
		};
		dispatch(updateStudentAcademicDetailsDataRequest(reqObj));
	};

	const renderAcademicDetails = useMemo(
		() =>
			studentData.map((detail: AcademicDetails, index: number) => (
				<ProfileDetailsComponent
					onPressEdit={() => handleEditPress(detail)}
					isEditIcon
					key={`academic-${index}`}
					key1={localStrings.stundentAcademicDetails.degree}
					value1={detail.degree || "N/A"}
					key2={localStrings.stundentAcademicDetails.schoolName}
					value2={detail.institution || "N/A"}
					key3={localStrings.stundentAcademicDetails.stream}
					value3={detail.stream || "N/A"}
					isExtraDetails
					key4={localStrings.stundentAcademicDetails.completionYear}
					value4={detail.completionYear || "N/A"}
					additionalKey
					key5={localStrings.stundentAcademicDetails.percentage}
					value5={detail?.percentage ? `${detail.percentage}%` : "N/A"}
				/>
			)),
		[studentData]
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
					{localStrings.stundentAcademicDetails.academicDetails}
				</Text>
			</View>
			<ScrollView style={{paddingBottom:40}} >
			<View style={{paddingHorizontal:normalize(10)}}>
			{renderAcademicDetails}
			
			</View>		
			{visible && acedemicInfo &&  (
				<StudentEditDetailsModel
					title={localStrings.stundentAcademicDetails.editAcedemicDetails}
					onSave={data => handleSaveDetails(data)}
					onClose={() => setVisible(false)}
					visible={visible}
					academicInfo={acedemicInfo}
					onPressOutside={() => setVisible(false)}		
				/>
			)}
			</ScrollView>
			<CustomButton
				title={localStrings.stundentAcademicDetails.saveDetails}
				btnStyle={!hasModifed ? styles.btnEnable : styles.btnDisable}
				disabled={hasModifed}
				txtStyle={styles.btnTxt}
				onPress={handleOnSaveDetails}
				shadow={!hasModifed ?true:false}
			/>
		</SafeAreaView>
	);
};

export default memo(StudentAcademicDetails);
