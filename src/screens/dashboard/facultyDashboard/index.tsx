import React, {useCallback, useEffect, useRef, useState} from "react";
import {FlatList, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {useDispatch, useSelector} from "react-redux";
import {EVENT_TYPE, SCREENS} from "@shared/constant";
import localStrings from "@shared/localization";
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
import {RootState} from "@redux/configureStore";
import {useFocusEffect} from "@react-navigation/native";
import {
	getFacultyAttendanceListRequest,
	getFacultyTimeTableByIdRequest
} from "@redux/appState/faculty/slice";
import {getProfileImageUrlRequest} from "@redux/appState/user/slice";
import {LectureItemProps} from "./inteface";
import {COLORS} from "@shared/theme/colors";

const FacultyDashboard = () => {
	const [selectedItem, setSelectedItem] = useState<string>("");
	const [isDatePickerVisible, setIsDatePickerVisible] =
		useState<boolean>(false);
	const [selectedDate, setSelectedDate] = useState<Date>(new Date());
	const [isButtonEnabled, setIsButtonEnabled] = useState(false);
	const dispatch = useDispatch();
	const flatlistRef = useRef<FlatList>(null);
	const facultyTimeTableData = useSelector(
		(state: RootState) => state.facultySlice?.facultyTimeTableData?.result
	);
	const [list, setList] = useState<any>(facultyTimeTableData);

	useFocusEffect(
		useCallback(() => {
			dispatch(getFacultyTimeTableByIdRequest());
			dispatch(getProfileImageUrlRequest());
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

	useEffect(() => {
		if (currentDate) {
			const index = eventsMonthData?.indexOf(currentDate);
			if (index !== -1) {
				const date = eventsMonthData[index];
				setSelectedItem(date);
			}
		}
	}, [currentDate]);

	useEffect(() => {
		const filteredData = facultyTimeTableData?.filter(
			item => moment(item.date)?.format(DATE_FORMAT.YYYY_MM_DD) === selectedItem
		);
		setList(filteredData);
		flatlistRef.current?.scrollToItem({item: selectedItem});
	}, [selectedItem, facultyTimeTableData]);

	const handleTakeAttendance = (item: any) => {
		dispatch(
			getFacultyAttendanceListRequest({
				timeTableId: item?.lectureTimeTableId,
				batchId: item?.batch?.batchId
			})
		);
		NavigatorService.navigate(SCREENS.ATTENDANCE_SCREEN, {
			timetableId: item?.lectureTimeTableId,
			batchId: item?.batch?.batchId
		});
	};

	const LectureItem: React.FC<LectureItemProps> = ({
		item
	}: LectureItemProps) => {
		const currentDate = moment().format(DATE_FORMAT.YYYY_MM_DD);

		useEffect(() => {
			const itemDate = moment(item.date); // Parse item.date into a moment object

			const checkTime = () => {
				const now = moment();
				const isSameDate = now.isSame(itemDate, "day");
				setIsButtonEnabled(isSameDate);
			};

			checkTime();
			const interval = setInterval(checkTime, 1000);
			return () => clearInterval(interval);
		}, [item.date]);

		return (
			<View style={styles.eventContainer}>
				<View style={styles.eventTimeContainer}>
					<Text style={styles.eventTimeTxt}>
						{`${item?.startTime} - ${item?.endTime}`}
					</Text>
					{item?.type && (
						<View style={styles.lectureContainer}>
							<Text style={styles.lectureTxt}>
								{item?.type?.replace(REG_X.REG_X_REMOVE_UNDERSCORE, " ")}
							</Text>
						</View>
					)}
				</View>
				<Text style={styles.eventTitle}>{item?.courseModule?.moduleName}</Text>
				<View style={styles.eventLocationContainer}>
					<SvgIcons.BRACN_ICON height={normalize(13)} width={normalize(14)} />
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
					<Text style={styles.batchTxt}>{item?.batch?.batchNo}</Text>
				</View>
				{item?.type === EVENT_TYPE?.LECTURE && currentDate && (
					<TouchableOpacity
						style={
							isButtonEnabled
								? styles.attendanceConatiner
								: styles.disableContainer
						}
						onPress={() => handleTakeAttendance(item)}
						disabled={!isButtonEnabled}>
						<Text
							style={[
								styles.attendanceTxt,
								{color: isButtonEnabled ? COLORS.PRIMARY_COLOR : COLORS.WHITE}
							]}>
							{localStrings.dashBoard.takeAttendance}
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
				<View style={styles.iconConatiner}>
					<SvgIcons.APP_NEW_LOGO
						height={normalize(51)}
						width={normalize(183)}
					/>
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
						ItemSeparatorComponent={() => (
							<View style={styles.itemSeparatorContainer} />
						)}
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
						showsVerticalScrollIndicator={false}
					/>
				</View>
			</SafeAreaView>
			<View style={styles.scheduleContainer}>
				{list.length !== 0 && (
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
					keyExtractor={(item, index) => index.toString()}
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

export default FacultyDashboard;
