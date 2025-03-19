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
	REG_X,
	TIME_FORMAT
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
	getStudentMarkRequest,
	getStudentOnlineExamListRequest,
	getStudentTimeTableRequest
} from "@redux/appState/student/slice";
import {RootState} from "@redux/configureStore";
import {useFocusEffect} from "@react-navigation/native";
import {getProfileImageUrlRequest} from "@redux/appState/user/slice";
import {LectureItemProps} from "./interface";
import {COLORS} from "@shared/theme/colors";
import {formatCustomTime} from "@utils/index";

const StudentDashboard = () => {
	const [selectedItem, setSelectedItem] = useState<string>("");
	const [isDatePickerVisible, setIsDatePickerVisible] =
		useState<boolean>(false);
	const [selectedDate, setSelectedDate] = useState<Date>(new Date());
	const dispatch = useDispatch();

	const studentTimeTableData = useSelector(
		(state: RootState) => state?.studentSlice?.studentTimeTableData?.result
	);

	const profileUrl = useSelector(
		(state: RootState) =>
			state?.userSlice?.getProfileImageUrl?.result?.userPhotoUrl
	);

	const onStartExamPress = (item: any) => {
		dispatch(
			getStudentOnlineExamListRequest({
				timetableId: item?.lectureTimeTableId,
				endTime: item?.endTime,
				title: item?.course_modules_topic.topicName
			})
		);
	};

	useFocusEffect(
		useCallback(() => {
			dispatch(getProfileImageUrlRequest());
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
	}, [selectedItem, studentTimeTableData]);

	const LectureItem: React.FC<LectureItemProps> = ({item}) => {
		const isPresent = item.student_attendances?.[0]?.is_present;

		const startTimeWithDate = moment(
			`${item.date} ${item.startTime}`,
			`${DATE_FORMAT.YYYY_MM_DD} ${TIME_FORMAT.HHMM_AM_PM}`
		);
		const endTimeWithDate = moment(
			`${item.date} ${item.endTime}`,
			`${DATE_FORMAT.YYYY_MM_DD} ${TIME_FORMAT.HHMM_AM_PM}`
		);
		return (
			<View style={styles.eventContainer}>
				<View style={styles.eventTimeContainer}>
					<Text
						style={
							styles.eventTimeTxt
						}>{`${item?.startTime} - ${item?.endTime}`}</Text>
					<View style={styles.attendanceConatiner}>
						<View
							style={
								isPresent
									? styles.presentAttendanceConatiner
									: styles.absentAttendanceConatiner
							}>
							{isPresent ? (
								<Text style={styles.lectureTxt}>Present</Text>
							) : (
								<Text style={styles.lectureTxt}>Absent</Text>
							)}
						</View>
						{item?.type && (
							<View style={styles.lectureContainer}>
								<Text style={styles.lectureTxt}>
									{item?.type?.replace(REG_X.REG_X_REMOVE_UNDERSCORE, " ")}
								</Text>
							</View>
						)}
					</View>
				</View>
				<Text style={styles.eventTitle}>
					{item?.courseModule?.courseModuleName}
				</Text>
				<View style={styles.eventLocationContainer}>
					<Image source={Asset.BRANCH_ICON} style={styles.eventIcon} />
					<Text style={styles.eventAreaTxt}>
						{`${item?.branch?.area?.area_name}, ${item?.branch?.city?.city_name}`}
					</Text>
				</View>
				<View style={styles.eventLocationContainer}>
					<SvgIcons.CLASSROOM height={14} width={14} />
					<Text style={styles.classroomTxt}>
						{item?.branch_classroom?.className}
					</Text>
				</View>
				<View style={styles.eventLocationContainer}>
					<SvgIcons.CLASSROOM height={14} width={14} />
					<Text style={styles.classroomTxt}>
						{item.faculty?.user?.userName}
					</Text>
				</View>
				<View style={styles.eventLocationContainer}>
					<Text style={styles.batchTxt}>{item?.batch?.batchNo}</Text>
				</View>
				{item?.type === EVENT_TYPE.ONLINE_EXAM && (
					<TouchableOpacity
						style={
							item.end_exam ||
							!moment().isBetween(
								startTimeWithDate,
								endTimeWithDate,
								null,
								"[]"
							)
								? styles.disableContainer
								: styles.onlineExamContiner
						}
						onPress={() => onStartExamPress(item)}
						disabled={
							item.end_exam ||
							!moment().isBetween(
								startTimeWithDate,
								endTimeWithDate,
								null,
								"[]"
							)
						}>
						<Text
							style={
								item.end_exam ||
								!moment().isBetween(
									startTimeWithDate,
									endTimeWithDate,
									null,
									"[]"
								)
									? styles.disableTxt
									: styles.attendanceTxt
							}>
							{localStrings.dashBoard.startExam}
						</Text>
					</TouchableOpacity>
				)}
			</View>
		);
	};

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
						onPress={() => NavigatorService.navigate(SCREENS.STUDENT_PROFILE)}>
						{!profileUrl ? (
							<SvgIcons.PROFILE_USER_ICON
								height={normalize(38)}
								width={normalize(38)}
							/>
						) : (
							<Image source={{uri: profileUrl}} style={styles.profileImage} />
						)}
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
									index: info?.index,
									animated: true
								});
							});
						}}
						keyExtractor={(item, index) => `${item}-${index}`}
						showsVerticalScrollIndicator={false}
					/>
				</View>
			</SafeAreaView>
			<View style={styles.scheduleContainer}>
				{list?.length > 0 && (
					<Text style={styles.scheduleTxt}>
						{localStrings.dashBoard.todaySchedule}
					</Text>
				)}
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
					keyExtractor={(item, index) => index?.toString()}
					renderItem={({item}: any) => <LectureItem item={item} />}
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
