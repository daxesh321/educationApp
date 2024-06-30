import React, {useEffect} from "react";
import {ListRenderItem, Text, TouchableOpacity, View} from "react-native";
import styles from "./styles";
import {SafeAreaView} from "react-native-safe-area-context";
import {normalize} from "@utils/ResponsiveDimension";
import {FlatList} from "react-native-gesture-handler";
import {SvgIcons} from "@assets/svg/svgIcons";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {useDispatch, useSelector} from "react-redux";
import {getStudentCourseDetailsRequest} from "@redux/appState/student/slice";
import {RootState} from "@redux/configureStore";
import localStrings from "@shared/localization";
import { getFormattedDate } from "@utils/dateManager";
import { DATE_FORMAT } from "@shared/constant/appConfig";

interface CourseData {
	area: string;
	batchEndDate:  string;
	batchStartDate: string;
	city:  string;
	courseExamFormat: Array<string>
	courseFees:string;
	courseId:string;
	courseName: string;
	modules: [
		{
			courseModuleId: string;
			courseModuleName:string;
			descriptiveCount: number;
			documentCount: number;
			mcqCount: number;
			topicCount: number;
			topics: Array<object>;
			videoCount: number;
		}
	];
	paymentHistory: Array<object>;
	studentCourseId: string;
	totalDescriptiveCount: number;
	totalDocumentCount: number;
	totalMcqCount:number;
	totalModuleCount:number;
	totalTopicCount:number;
	totalVideoCount:number;
	userStatus: string;
}

const Course: React.FC = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getStudentCourseDetailsRequest());
	}, []);
	const courseDetailsData:any = useSelector(
		(state: RootState) => state.studentSlice.studentCourseDetailsData.result
	);	

	const renderItem: ListRenderItem<CourseData> = ({ item }) => {
		return (
			<TouchableOpacity style={styles.rederContainer}>
				<View style={styles.headerContainer}>
					<View style={styles.mcqContainer}>
						<Text style={styles.mcqTxt}>
							{courseDetailsData[0].courseExamFormat
								? courseDetailsData[0].courseExamFormat.join(", ")
								: ""}
						</Text>
					</View>

					<Text style={styles.activeTxt}>
						{courseDetailsData[0].userStatus}
					</Text>
				</View>
				<Text style={styles.titleTxt}>{item.courseName}</Text>
				<View style={styles.detailsContainer}>
					<SvgIcons.BRACN_ICON height={normalize(13)} width={normalize(14)} />
					<Text style={styles.addressTxt}>{`${item.area}, ${item.city}`}</Text>
				</View>
				<View style={styles.detailsContainer}>
					<SvgIcons.DATE_ICON height={normalize(13)} width={normalize(14)} />
					<Text style={styles.addressTxt}>{getFormattedDate(courseDetailsData[0]?.batchEndDate,DATE_FORMAT.DDMMYYYY)}</Text>
				</View>
				<View style={styles.descriptionContainer}>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalModuleCount}</Text>
						<Text style={styles.nameTxt}>{localStrings.course.modules}</Text>
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalTopicCount}</Text>
						<Text style={styles.nameTxt}>{localStrings.course.topics}</Text>
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalDocumentCount}</Text>
						<Text style={styles.nameTxt}>{localStrings.course.pdf}</Text>
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalMcqCount}</Text>
						<Text style={styles.nameTxt}>{localStrings.course.mcq}</Text>
					</View>
				</View>
			</TouchableOpacity>
		);
	};
	return (
		<SafeAreaView style={styles.safeAreaContiner}>
			<AppPlaceholderIcon />
			<Text style={styles.headerTxt}>{localStrings.course.myCourse}</Text>
			<FlatList
				data={courseDetailsData}
				contentContainerStyle={styles.containContiner}
				renderItem={renderItem}
				keyExtractor={index => index.toString()}
			/>
		</SafeAreaView>
	);
};
export default Course;
