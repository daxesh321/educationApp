import React, {useState, memo, useEffect} from "react";
import {
	Text,
	View,
	TouchableOpacity,
	FlatList,
	ListRenderItem} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {SvgIcons} from "@assets/svg/svgIcons";
import styles from "./styles";
import CustomCheckBox from "@shared/components/customCheckBox";
import {normalize} from "@utils/ResponsiveDimension";
import CustomButton from "@shared/components/customButton";
import localStrings from "@shared/localization";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {useDispatch, useSelector} from "react-redux";
import {
	getStudentCourseDetailsRequest,
	getStudentPracticeExamListRequest
} from "@redux/appState/student/slice";
import {RootState} from "@redux/configureStore";

interface Course {
	studentCourseId: string;
	courseFees: string;
	courseName: string;
	courseExamFormat: string[];
	userStatus: string;
	courseId: string;
	area: string;
	city: string;
	batchEndDate: string;
	totalModuleCount: number;
	totalTopicCount: number;
	totalDocumentCount: number;
	totalVideoCount: number;
	totalMCQCount?: number; // make this optional
	paymentHistory: any[];
	modules: Module[];
}

interface Module {
	courseModuleId: string;
	courseModuleName: string;
	topics: Topic[];
	topicCount: number;
	documentCount: number;
	videoCount: number;
	mcqCount: number;
}

interface SelectedCourse {
	courseModuleIds: string[];
	courseModuleTopicIds: string[];
}

interface Topic {
	courseModuleTopicId: string;
	courseModuleTopicName: string;
	courseDocumentUrls: string[];
	courseVideoUrls: string[];
}
const Mcqs: React.FC = () => {
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getStudentCourseDetailsRequest());
	}, [dispatch]);
	
	const courseDetailsData = useSelector(
		(state: RootState) => state.studentSlice.studentCourseDetailsData.result
	) as Course[];

	const [selectedItems, setSelectedItems] = useState<SelectedCourse>({
		courseModuleIds: [] as string[],
		courseModuleTopicIds: [] as string[]
	});

	const handleTopicPress = (topic: string, module: Module) => {
		const {courseModuleIds} = selectedItems;
		const newModuleIds = courseModuleIds.includes(module.courseModuleId)
			? courseModuleIds.filter(id => id !== module.courseModuleId)
			: [...courseModuleIds, module.courseModuleId];

		setSelectedItems({
			...selectedItems,
			courseModuleIds: newModuleIds,
			courseModuleTopicIds: []
		});
	};

	const handleMainCheckboxPress = (module: Module) => {
		const allTopicIds = module.topics.map(topic => topic.courseModuleTopicId);
		const {courseModuleTopicIds} = selectedItems;

		setSelectedItems({
			...selectedItems,
			courseModuleTopicIds:
				courseModuleTopicIds.length === allTopicIds.length ? [] : allTopicIds
		});
	};

	const handleCheckBoxPress = (topic: Topic, module: Module) => {
		const {courseModuleTopicIds} = selectedItems;
		const newTopicIds = courseModuleTopicIds.includes(topic.courseModuleTopicId)
			? courseModuleTopicIds.filter(id => id !== topic.courseModuleTopicId)
			: [...courseModuleTopicIds, topic.courseModuleTopicId];

		setSelectedItems({
			...selectedItems,
			courseModuleTopicIds: newTopicIds
		});
	};

	const renderSubtopics = ({
		item: topic,
		module
	}: {
		item: Topic;
		module: Module;
	}) => (
		<View key={topic.courseModuleTopicId} style={styles.subTopicContainer}>
			<Text style={styles.subTopicText}>{topic.courseModuleTopicName}</Text>
			<CustomCheckBox
				isChecked={selectedItems.courseModuleTopicIds.includes(
					topic.courseModuleTopicId
				)}
				onPress={() => handleCheckBoxPress(topic, module)}
			/>
		</View>
	);

	const renderTopics: ListRenderItem<Module> = ({item: module}) => (
		<View key={module.courseModuleName}>
			<View style={styles.topicHeader}>
				<TouchableOpacity
					onPress={() => handleTopicPress(module.courseModuleName, module)}
					style={styles.topicContainer}>
					<SvgIcons.COURSE_LIST_ICON
						height={normalize(10)}
						width={normalize(20)}
						style={
							selectedItems.courseModuleIds.includes(module.courseModuleId)
								? styles.listIcon
								: styles.selectedIcon
						}
					/>
					<Text style={styles.topicText}>{module.courseModuleName}</Text>
				</TouchableOpacity>
				<CustomCheckBox
					isChecked={
						selectedItems.courseModuleIds.includes(module.courseModuleId) &&
						selectedItems.courseModuleTopicIds.length === module.topics.length
					}
					onPress={() => handleMainCheckboxPress(module)}
				/>
			</View>
			{selectedItems.courseModuleIds.includes(module.courseModuleId) && (
				<FlatList
					data={module.topics}
					renderItem={({item}) => renderSubtopics({item, module})}
					keyExtractor={topic => topic.courseModuleTopicId}
					style={styles.subTopicList}
				/>
			)}
		</View>
	);

	const handleStartPractice = () => {
		dispatch(getStudentPracticeExamListRequest(selectedItems))
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			<Text style={styles.headerText}>{localStrings.mcqs.mcq}</Text>
			<View style={styles.moduleContainer}>
				<Text style={styles.allModulesText}>
					{localStrings.mcqs.allModules}
				</Text>
				<FlatList
					data={courseDetailsData.flatMap(course => course.modules)}
					renderItem={renderTopics}
					keyExtractor={module => module.courseModuleId}
				/>
			</View>
			<CustomButton
				title={localStrings.mcqs.startPractice}
				btnStyle={styles.startBtn}
				onPress={handleStartPractice}
				txtStyle={styles.startTxt}
			/>
		</SafeAreaView>
	);
};

export default memo(Mcqs);
