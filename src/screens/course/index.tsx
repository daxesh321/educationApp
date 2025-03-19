import React, {useCallback, useEffect} from "react";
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
import {getFormattedDate} from "@utils/dateManager";
import {DATE_FORMAT} from "@shared/constant/appConfig";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import {useFocusEffect} from "@react-navigation/native";
import {CourseData} from "./interface";

const Course: React.FC = () => {
	const dispatch = useDispatch();
	useFocusEffect(
		useCallback(() => {
			dispatch(getStudentCourseDetailsRequest());
		}, [])
	);

	const courseDetailsData: any = useSelector(
		(state: RootState) => state?.studentSlice?.studentCourseDetailsData?.result
	);
	const renderItem: ListRenderItem<CourseData> = ({item}) => {
		return (
			<TouchableOpacity
				style={styles.rederContainer}
				onPress={() =>
					NavigatorService.navigate(SCREENS.STUDENT_COURSE_DETAILS)
				}>
				<View style={styles.headerContainer}>
					<View style={styles.mcqContainer}>
						<Text style={styles.mcqTxt}>
							{courseDetailsData[0]?.courseExamFormat
								? courseDetailsData[0]?.courseExamFormat.join(", ")
								: ""}
						</Text>
					</View>

					<Text style={styles.activeTxt}>
						{courseDetailsData[0]?.userStatus}
					</Text>
				</View>
				<Text style={styles.titleTxt}>{item?.courseName}</Text>
				{
					<View style={styles.detailsContainer}>
						<SvgIcons.BRACN_ICON height={normalize(13)} width={normalize(14)} />
						<Text style={styles.addressTxt}>
							{`${item?.area ?? "N/A"}, ${item?.city ?? "N/A"}`}
						</Text>
					</View>
				}
				<View style={styles.detailsContainer}>
					<SvgIcons.DATE_ICON height={normalize(13)} width={normalize(14)} />
					<Text style={styles.addressTxt}>
						{localStrings?.course?.end}:{" "}
						{getFormattedDate(
							courseDetailsData[0]?.batchEndDate,
							DATE_FORMAT.DDMMYYYY
						)}
					</Text>
				</View>
				<View style={styles.descriptionContainer}>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item?.totalModuleCount}</Text>
						<Text style={styles.nameTxt}>
							{item.totalModuleCount === 1
								? localStrings.course.module
								: localStrings.course.modules}
						</Text>
						<View style={styles.lineContainer} />
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item?.totalTopicCount}</Text>
						<Text style={styles.nameTxt}>
							{item.totalTopicCount === 1
								? localStrings.course.topic
								: localStrings.course.topics}
						</Text>
						<View style={styles.lineContainer} />
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item?.totalDocumentCount}</Text>
						<Text style={styles.nameTxt}>
							{item.totalDocumentCount === 1
								? localStrings.course.topic
								: localStrings.course.pdf}
						</Text>
						<View style={styles.lineContainer} />
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item?.totalMcqCount}</Text>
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
				showsVerticalScrollIndicator={false}
			/>
		</SafeAreaView>
	);
};
export default Course;
