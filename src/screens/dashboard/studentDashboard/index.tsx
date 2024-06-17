import React, {memo, useEffect, useRef, useState} from "react";
import {FlatList, Image, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {useDispatch} from "react-redux";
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
import {StudentTimeTableData} from "@utils/mockdata";
import NavigatorService from "@navigation/navigationService";

const LectureItem = ({item}: any) => {
	return (
		<View style={styles.eventContainer}>
			<View style={styles.eventTimeContainer}>
				<Text
					style={
						styles.eventTimeTxt
					}>{`${item.startTime} - ${item.endTime}`}</Text>
				{item.type && (
					<View style={styles.lectureContainer}>
					<Text style={styles.lectureTxt}>{item.type.replace(REG_X.REG_X_REMOVE_UNDERSCORE, ' ')}</Text>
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
					onPress={() => NavigatorService.navigate(SCREENS.ONLINE_MCQ_EXAM)}>
					<Text style={styles.attendanceTxt}>
						{localStrings.dashBoard.startExam}
					</Text>
				</TouchableOpacity>
			)}
		</View>
	);
};

const Dashboard = () => {
	const [selectedItem, setSelectedItem] = useState<string>("");
	const [isDatePickerVisible, setIsDatePickerVisible] =
		useState<boolean>(false);
	const [selectedDate, setSelectedDate] = useState<Date>(new Date());
	const dispatch = useDispatch();
	const eventsMonthData = getDaysArray(
		moment(selectedDate).format(DATE_FORMAT.MMM).toUpperCase(),
		moment(selectedDate).format(DATE_FORMAT.YYYY).toUpperCase()
	);
	const currentDate = getFormattedDate(
		getCurrentDate(),
		DATE_FORMAT.YYYY_MM_DD
	);
	const flatlistRef = useRef<FlatList>(null);

	const [list, setList] = useState<Array<object>>(StudentTimeTableData);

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
		const filteredData = StudentTimeTableData.filter(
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
				<View style={styles.iconContainer}>
					<SvgIcons.APP_NEW_LOGO
						height={normalize(51)}
						width={normalize(183)}
					/>
					<TouchableOpacity
						style={styles.profileIconContainer}
						onPress={() => NavigatorService.navigate(SCREENS.STUDENT_PROFILE)}>
						<Image source={Asset.AVATAR} style={styles.profileIcon} />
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
					ListEmptyComponent={() => {
						return (
							<View style={styles.emtyContainer}>
								<SvgIcons.EMPTY_EVENT
									height={normalize(113)}
									width={normalize(342)}
								/>
								<Text style={styles.emtyTxt}>
									{localStrings.dashBoard.noEventsareAvailable}
								</Text>
								<Text style={styles.ematyLooKTxt}>
									{localStrings.dashBoard.noEventsareAvailable}
								</Text>
							</View>
						);
					}}
					contentContainerStyle={styles.contentContainer}
					showsVerticalScrollIndicator={false}
					data={list}
					ItemSeparatorComponent={() => {
						return <View style={styles.listSperetorContainer} />;
					}}
					keyExtractor={(item, index) => index.toString()}
					renderItem={({item}) => <LectureItem item={item} />}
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

export default memo(Dashboard);
