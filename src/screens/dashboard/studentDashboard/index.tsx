import React, {useCallback, useEffect, useRef, useState} from "react";
import {FlatList, Image, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {useDispatch, useSelector} from "react-redux";
import {EVENT_TYPE, SCREENS} from "@shared/constant";
import localStrings from "@shared/localization";
import {Asset} from "@assets/images";
import {
	getCurrentDate,
	getDateMonthYear,
	getDaysArray,
	getFormattedDate
} from "@utils/dateManager";
import {
	DATE_FORMAT,
	DATE_MONTH_YEAR_FORMAT_TYPE,
	REG_X
} from "@shared/constant/appConfig";
import moment from "moment";
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";
import CalenderComponet from "@shared/components/calenderComponent";
import NavigatorService from "@navigation/navigationService";
import ListEmptyContainer from "@shared/components/listEmptyContainer";
import ListSeparatorContainer from "@shared/components/listSeparator";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {
	getStudentOnlineExamListRequest,
	getStudentTimeTableRequest
} from "@redux/appState/student/slice";
import {RootState} from "@redux/configureStore";
import {useFocusEffect} from "@react-navigation/native";

interface Batch {
	batchId: string;
	batchNo: string;
}

interface Area {
	area_id: string;
	area_name: string;
	city_id: string;
}

interface City {
	city_id: string;
	city_name: string;
	state_id: string;
}

interface State {
	state_id: string;
	state_name: string;
}

interface Branch {
	branchId: string;
	branchName: string;
	area: Area;
	city: City;
	state: State;
}

interface BranchClassroom {
	branchClassroomId: string;
	className: string;
	classNo: number;
}

interface CourseDetails {
	courseId: string;
	courseName: string;
	course_exam_format: string[][]; // Adjust this type based on actual data structure
}

interface CourseModule {
	courseModuleId: string;
	courseModuleName: string;
}

interface listPayload {
	lectureTimeTableId: string;
	type: string;
	facultyId: string;
	startTime: string;
	endTime: string;
	date: string;
	branch: {
		branchId: string;
		branchName: string;
		state: {
			state_id: string;
			state_name: string;
		};
		city: {
			city_id: string;
			city_name: string;
			state_id: string;
		};
		area: {
			area_id: string;
			area_name: string;
			city_id: string;
		};
	};
	course_modules_topic: {
		course_document_urls: Array<object>;
		course_video_urls: Array<object>;
		topicId: string;
		topicName: string;
		courseDetails: {
			course_exam_format: Array<string>;
			courseName: string;
			courseId: string;
		};
		course_module: {
			courseModuleName: string;
			courseModuleId: string;
		};
	};
	branch_classroom: {
		branchClassroomId: string;
		classNo: 1;
		className: string;
	};
	batch: {
		batchId: string;
		batchNo: string;
	};
	courseModulesCount: number;
	courseModuleTopicsCount: number;
	documentUrlsCount: number;
	videoUrlsCount: number;
}

interface CourseModuleTopicsCount {
	courseModulesCount: number;
	courseModuleTopicsCount: number;
	course_modules_topic: {
		courseDetails: CourseDetails;
		course_module: CourseModule;
		topicId: string;
		topicName: string;
		course_document_urls: string[]; // Adjust based on actual data structure
		course_video_urls: string[]; // Adjust based on actual data structure
	};
}

interface LectureItemProps {
	item: {
		lectureTimeTableId: string;
		type: string;
		date: Date;
		startTime: string;
		endTime: string;
		facultyId: string;
		branch: Branch;
		batch: Batch;
		branch_classroom: BranchClassroom;
		documentUrlsCount: number;
		videoUrlsCount: number;
		course_modules_topic: {
			courseDetails: CourseDetails;
			course_module: CourseModule;
			topicId: string;
			topicName: string;
			course_document_urls: string[]; // Adjust based on actual data structure
			course_video_urls: string[]; // Adjust based on actual data structure
		};
		courseModuleTopicsCount: CourseModuleTopicsCount;
	};
	onPresStartExam: (item: any) => void; 
}

const LectureItem: React.FC<LectureItemProps> = ({
	item,
	onPresStartExam
}: LectureItemProps) => {
	return (
		<View style={styles.eventContainer}>
			<View style={styles.eventTimeContainer}>
				<Text
					style={
						styles.eventTimeTxt
					}>{`${item.startTime} - ${item.endTime}`}</Text>
				{item.type && (
					<View style={styles.lectureContainer}>
						<Text style={styles.lectureTxt}>
							{item.type.replace(REG_X.REG_X_REMOVE_UNDERSCORE, " ")}
						</Text>
					</View>
				)}
			</View>
			<Text style={styles.eventTitle}>
				{item.course_modules_topic.topicName}
			</Text>
			<View style={styles.eventLocationContainer}>
				<Image source={Asset.BRANCH_ICON} style={styles.eventIcon} />
				<Text
					style={
						styles.eventAreaTxt
					}>{`${item.branch.area.area_name}, ${item.branch.city.city_name}`}</Text>
			</View>
			<View style={styles.eventLocationContainer}>
				<SvgIcons.CLASSROOM height={normalize(14)} width={normalize(14)} />
				<Text style={styles.classroomTxt}>Class Room</Text>
			</View>

			{item.type && item.type !== EVENT_TYPE.LECTURE && (
				<TouchableOpacity
					style={styles.attendanceConatiner}
					onPress={onPresStartExam}>
					<Text style={styles.attendanceTxt}>
						{localStrings.dashBoard.startExam}
					</Text>
				</TouchableOpacity>
			)}
		</View>
	);
};

const StudentDashboard = () => {
	const [selectedItem, setSelectedItem] = useState<string>("");
	const [isDatePickerVisible, setIsDatePickerVisible] =
		useState<boolean>(false);
	const [selectedDate, setSelectedDate] = useState<Date>(new Date());
	const dispatch = useDispatch();

	const studentTimeTableData = useSelector(
		(state: RootState) => state.studentSlice?.studentTimeTableData?.result
	);
	const onStartExamPress = (item: any) => {
		dispatch(
		  getStudentOnlineExamListRequest({
			timetableId: item.lectureTimeTableId,
		  })
		);
	  };
	useFocusEffect(
		useCallback(() => {
			dispatch(getStudentTimeTableRequest());
		}, [])
	);

	const eventsMonthData = getDaysArray(
		moment(selectedDate).format(DATE_FORMAT.MMM).toUpperCase(),
		moment(selectedDate).format(DATE_FORMAT.YYYY).toUpperCase()
	);
	const currentDate = getFormattedDate(
		getCurrentDate(),
		DATE_FORMAT.YYYY_MM_DD
	);
	const flatlistRef = useRef<FlatList>(null);

	const [list, setList] = useState<any>(studentTimeTableData);
	useEffect(() => {
		if (currentDate) {
			const index = eventsMonthData.indexOf(currentDate);
			if (index !== -1) {
				const date = eventsMonthData[index];
				setSelectedItem(date);
			}
		}
	}, [currentDate]);

	useEffect(() => {
		const filteredData = studentTimeTableData.filter(
			(item: any) =>
				moment(item.date).format(DATE_FORMAT.YYYY_MM_DD) === selectedItem
		);
		setList(filteredData);
		flatlistRef.current?.scrollToItem({item: selectedItem});
	}, [selectedItem]);

	const renderItem = ({item}: any) => {
		const day = getDateMonthYear(item, DATE_MONTH_YEAR_FORMAT_TYPE.DAY);
		const date = getDateMonthYear(item, DATE_MONTH_YEAR_FORMAT_TYPE.DATE);
		const isSelected = selectedItem === item;
		return (
			<TouchableOpacity
				onPress={() => {
					setSelectedItem(item);
				}}
				style={styles.monthConatiner}>
				<Text style={styles.monthDayTxt}>{day}</Text>
				<View
					style={
						isSelected
							? styles.selectedEventContainer
							: styles.unSelectedEventContainer
					}>
					<Text
						style={
							isSelected ? styles.seletdMonthDateTxt : styles.monthDateTxt
						}>
						{date}
					</Text>
				</View>

				{isSelected && <View style={styles.selectedContainer} />}
				<View />
			</TouchableOpacity>
		);
	};

	const handleDateChange = (date: Date) => {
		setSelectedDate(date);
		const formattedDate = moment(date).format(DATE_FORMAT.YYYY_MM_DD);
		setSelectedItem(formattedDate);
	};

	return (
		<View style={styles.conatiner}>
			<SafeAreaView style={styles.headerContainer}>
				<AppPlaceholderIcon />
				<View style={styles.iconContainer}>
					<SvgIcons.APP_NEW_LOGO
						height={normalize(51)}
						width={normalize(183)}
					/>
					<TouchableOpacity
						style={styles.profileIconContainer}
						onPress={() => NavigatorService.navigate(SCREENS.STUDENT_PROFILE)}>
						<SvgIcons.PROFILE_USER_ICON
							height={normalize(38)}
							width={normalize(38)}
						/>
					</TouchableOpacity>
				</View>
				<View style={styles.monthMainConatiner}>
					<TouchableOpacity
						style={styles.currentMonthContainer}
						onPress={() => setIsDatePickerVisible(true)}>
						<Text style={styles.monthTxt}>
							{moment(selectedDate).format(DATE_FORMAT.MMM)}
						</Text>
						<Text style={styles.yearTxt}>
							{moment(selectedDate).format(DATE_FORMAT.YYYY)}
						</Text>
					</TouchableOpacity>
					<FlatList
						ref={flatlistRef}
						ItemSeparatorComponent={() => {
							return <View style={styles.itemSeparatorContainer} />;
						}}
						data={eventsMonthData}
						renderItem={renderItem}
						showsHorizontalScrollIndicator={false}
						horizontal
						onScrollToIndexFailed={info => {
							const wait = new Promise(resolve => setTimeout(resolve, 500));
							wait.then(() => {
								flatlistRef.current?.scrollToIndex({
									index: info.index,
									animated: true
								});
							});
						}}
						keyExtractor={(item, index) => `${item}-${index}`}
					/>
				</View>
			</SafeAreaView>
			<View style={styles.scheduleContainer}>
				<Text style={styles.scheduleTxt}>
					{localStrings.dashBoard.todaySchedule}
				</Text>
				<FlatList
					ListEmptyComponent={() => (
						<ListEmptyContainer
							title={localStrings.dashBoard.noEventsareAvailable}
							subTitle={localStrings.dashBoard.noEventsareAvailable}
						/>
					)}
					contentContainerStyle={styles.contentContainer}
					showsVerticalScrollIndicator={false}
					data={list}
					ItemSeparatorComponent={() => <ListSeparatorContainer />}
					keyExtractor={(item, index) => index.toString()}
					renderItem={({item}: any) => (
						<LectureItem
						onPresStartExam={(item: any) => onStartExamPress(item)}
						item={item}
					  />
					)}
				/>
			</View>
			<CalenderComponet
				date={selectedDate}
				isDatePickerVisible={isDatePickerVisible}
				onDateChange={handleDateChange}
				onPress={() => {
					flatlistRef.current?.scrollToItem({item: selectedItem});
					setIsDatePickerVisible(false);
				}}
			/>
		</View>
	);
};

export default StudentDashboard;
