import React, {memo, useState, useEffect} from "react";
import {FlatList, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {SvgIcons} from "@assets/svg/svgIcons";
import localStrings from "@shared/localization";
import {normalize} from "@utils/ResponsiveDimension";
import NavigatorService from "@navigation/navigationService";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {RootState} from "@redux/configureStore";
import {useDispatch, useSelector} from "react-redux";
import CustomButton from "@shared/components/customButton";
import {getTakeAttendenceRequest} from "@redux/appState/faculty/slice";
import ListEmptyContainer from "@shared/components/listEmptyContainer";

const Attendance = ({route}: any) => {
	const {timetableId} = route.params;
	const attendanceList = useSelector(
		(state: RootState) =>
			state.facultySlice.facultyAttendanceListData.result.studentList
	);
	const [presentData, setPresentData] = useState<any[]>([]);
	const [absentData, setAbsentData] = useState<any[]>([]);
	const dispatch = useDispatch();

	useEffect(() => {
		if (attendanceList && attendanceList) {
			setPresentData(attendanceList.map((item: any) => item.studentId));
		}
	}, [attendanceList]);

	const handlePresentClick = (id: any) => {
		setAbsentData(absentData.filter((absentId: any) => absentId !== id));
		if (!presentData.includes(id)) {
			setPresentData([...presentData, id]);
		}
	};

	const handleAbsentClick = (id: any) => {
		setPresentData(presentData.filter((presentId: any) => presentId !== id));
		if (!absentData.includes(id)) {
			setAbsentData([...absentData, id]);
		}
	};

	const handleTakeAttendance = () => {
		const data = {
			timetableId: timetableId,
			absentStudentIds: absentData,
			presentStudentIds: presentData
		};
		dispatch(getTakeAttendenceRequest(data));
	};

	const renderItem = ({item}: any) => {
		const isPresent = presentData.includes(item.studentId);
		return (
			<View style={styles.attendanceaContainer}>
				<View style={styles.nameContainer}>
					<Text numberOfLines={1} style={styles.nameTxt}>{item.studentName}</Text>
				</View>
				<View style={styles.attendanceIconContainer}>
					<TouchableOpacity
						style={
							isPresent
								? styles.activeRightIconContainer
								: styles.rightIconContainer
						}
						onPress={() => handlePresentClick(item.studentId)}>
						<SvgIcons.RIGHT_ICON height={normalize(30)} width={normalize(30)} />
					</TouchableOpacity>
					<TouchableOpacity
						style={
							isPresent
								? styles.wrongIconContainer
								: styles.activeWrongIconContainer
						}
						onPress={() => handleAbsentClick(item.studentId)}>
						<SvgIcons.WRONG_ICON height={normalize(30)} width={normalize(30)} />
					</TouchableOpacity>
				</View>
			</View>
		);
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			<View style={styles.headerContainer}>
				<TouchableOpacity
					style={styles.backIconContainer}
					onPress={() => NavigatorService.back()}>
					<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(41)} />
				</TouchableOpacity>
				<Text style={styles.headerTxt}>
					{localStrings.attendance.attendance}
				</Text>
			</View>
			<FlatList
				contentContainerStyle={styles.attendanceaMainContainer}
				data={attendanceList}
				renderItem={renderItem}
				keyExtractor={item => item.studentId}
				ListEmptyComponent={() => (
					<ListEmptyContainer
						title={localStrings.attendance.noStudentsAvailable}
						subTitle={localStrings.attendance.looksLikeYouDoNotHaveAnyStudentsForTheLecture}
					/>
				)}
			/>
			<View style={styles.attendanceContainer}>
				<CustomButton
					onPress={handleTakeAttendance}
					title={localStrings.attendance.submit}
					btnStyle={styles.attedanceBtn}
					txtStyle={styles.attedanceTxt}
				/>
			</View>
		</SafeAreaView>
	);
};

export default memo(Attendance);
