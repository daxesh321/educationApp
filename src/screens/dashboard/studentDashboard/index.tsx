import React, {useState} from "react";
import {FlatList, Image, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {eventMonthsData} from "@utils/mockdata";
import {EVENT_TYPE, SCREENS} from "@shared/constant";
import localStrings from "@shared/localization";
import {SvgIcons} from "@assets/svg/svgIcons";
import NavigatorService from "@navigation/navigationService";
import { normalize } from "@utils/ResponsiveDimension";

const LectureItem = ({item}: any) => {
	return (
		<View style={styles.eventContainer}>
			<View style={styles.eventTimeContainer}>
				<Text style={styles.eventTimeTxt}>{item.time}</Text>
				{item.type && (
					<View style={styles.lectureContainer}>
						<Text style={styles.lectureTxt}>{item.type}</Text>
					</View>
				)}
			</View>
			<Text style={styles.eventTitle}>{item.eventName}</Text>
			<View style={styles.eventLocationContainer}>
				<Image source={item.icon} style={styles.eventIcon} />
				<Text style={styles.eventAreaTxt}>{item.areaName}</Text>
				<Text style={styles.eventCityTXt}>{item.cityName}</Text>
			</View>
			{item.type && item.type === EVENT_TYPE.LECTURE && (
				<TouchableOpacity style={styles.attendanceConatiner}>
					<Text style={styles.attendanceTxt}>
						{localStrings.dashBoard.startExam}
					</Text>
				</TouchableOpacity>
			)}
		</View>
	);
};

const StudentDashboard = () => {
	const [selectedItem, setSelectedItem] = useState<Array<object>>(
		eventMonthsData[0].data
	);
	const [selectedIndex, setSelectedIndex] = useState<number>(0);

	const renderItem = ({item, index}: any) => {
		const isSelected = selectedIndex === index;
		return (
			<TouchableOpacity
				onPress={() => {
					setSelectedItem(item.data);
					setSelectedIndex(index);
				}}
				style={styles.monthConatiner}>
				<Text style={styles.monthNameTxt}>{item.name}</Text>
				<View style={isSelected && styles.selectedEventContainer}>
					<Text
						style={
							isSelected ? styles.seletdMonthDateTxt : styles.monthDateTxt
						}>
						{item.date}
					</Text>
				</View>
				<Text style={styles.monthDayTxt}>{item.day}</Text>
				{isSelected && <View style={styles.selectedContainer} />}
			</TouchableOpacity>
		);
	};

	return (
		<View style={styles.conatiner}>
			<SafeAreaView style={styles.headerContainer}>
				<TouchableOpacity
					onPress={() => NavigatorService.navigate(SCREENS.STUDENT_PROFILE)}
					style={styles.profileContainer}>
					<SvgIcons.PROFILE_ACTIVE_ICON height={normalize(31)} width={normalize(32)} />
				</TouchableOpacity>
				<FlatList
					data={eventMonthsData}
					renderItem={renderItem}
					horizontal
					keyExtractor={index => index.toString()}
				/>
			</SafeAreaView>
			<View style={styles.scheduleContainer}>
				<Text style={styles.scheduleTxt}>
					{localStrings.dashBoard.todaySchedule}
				</Text>
				<FlatList
					data={selectedItem}
					ItemSeparatorComponent={() => {
						return <View style={styles.listSperetorContainer} />;
					}}
					keyExtractor={index => index.toString()}
					renderItem={({item}) => <LectureItem item={item} />}
				/>
			</View>
		</View>
	);
};

export default StudentDashboard;
