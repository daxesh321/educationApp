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
import {getFacultyAttendanceListRequest, getFacultyAttendanceUpdateListRequest, getTakeAttendenceRequest } from "@redux/appState/faculty/slice";
import ListEmptyContainer from "@shared/components/listEmptyContainer";

interface RouteParams {
	timetableId: string;
	batchId:string
}

interface Student {
	studentId: string;
	studentName: string;
	isPresent?: boolean; 
}

interface AttendanceProps {
	route: {
	  params: RouteParams;
	};
}

const Attendance = ({ route }: AttendanceProps) => {
	const { timetableId, batchId } = route.params;
  
	const [submitting, setSubmitting] = useState(false);
	const [changedAttendance, setChangedAttendance] = useState<{ studentId: string; isPresent: boolean }[]>([]);
  
	const originalAttendanceList = useSelector((state: RootState) => state?.facultySlice?.facultyAttendanceListData?.result?.studentList);
  
	const takeAttendance = useSelector((state: RootState) => state?.facultySlice?.facultyAttendanceListData?.result?.takeAttendance);
  
	const [attendanceList, setAttendanceList] = useState<Student[]>([]);
  
	useEffect(() => {
	  if (originalAttendanceList) {
		const updatedList = originalAttendanceList.map((student: Student) => ({
		  ...student,
		  isPresent: takeAttendance ? student.isPresent : true,
		}));
		setAttendanceList(updatedList);
	  }
	}, [originalAttendanceList, takeAttendance]);
  
	const dispatch = useDispatch();
  
	const handlePresentClick = (id: string) => {
	  if (takeAttendance) {
		setChangedAttendance([...changedAttendance, { studentId: id, isPresent: true }]);
		dispatch(getFacultyAttendanceUpdateListRequest({ timetableId, studentId: id, isPresent: true }));
  
		setTimeout(() => {
		  dispatch(getFacultyAttendanceListRequest({ timeTableId: timetableId, batchId }));
		}, 500);
	  } else {
		setAttendanceList(prev =>
		  prev.map(student => (student.studentId === id ? { ...student, isPresent: true } : student))
		);
	  }
	};
  
	const handleAbsentClick = (id: string) => {
	  if (takeAttendance) {
		setChangedAttendance([...changedAttendance, { studentId: id, isPresent: false }]);
		dispatch(getFacultyAttendanceUpdateListRequest({ timetableId, studentId: id, isPresent: false }));
  
		setTimeout(() => {
		  dispatch(getFacultyAttendanceListRequest({ timeTableId: timetableId, batchId }));
		}, 500);
	  } else {
		setAttendanceList(prev =>
		  prev.map(student => (student.studentId === id ? { ...student, isPresent: false } : student))
		);
	  }
	};
  
	const handleTakeAttendance = () => {
	  setSubmitting(true);
	  const data = {
		timetableId,
		absentStudentIds: attendanceList.filter(student => !student.isPresent).map(student => student.studentId),
		presentStudentIds: attendanceList.filter(student => student.isPresent).map(student => student.studentId),
	  };
	  dispatch(getTakeAttendenceRequest(data));
	};
  
	const renderItem = ({ item }: { item: Student }) => (
	  <View style={styles.attendanceaContainer}>
		<View style={styles.nameContainer}>
		  <Text numberOfLines={1} style={styles.nameTxt}>{item.studentName}</Text>
		</View>
		<View style={styles.attendanceIconContainer}>
		  <TouchableOpacity
			style={item.isPresent ? styles.activeRightIconContainer : styles.rightIconContainer}
			onPress={() => handlePresentClick(item.studentId)}
		  >
			<SvgIcons.RIGHT_ICON height={normalize(30)} width={normalize(30)} />
		  </TouchableOpacity>
		  <TouchableOpacity
			style={!item.isPresent ? styles.activeWrongIconContainer : styles.wrongIconContainer}
			onPress={() => handleAbsentClick(item.studentId)}
		  >
			<SvgIcons.WRONG_ICON height={normalize(30)} width={normalize(30)} />
		  </TouchableOpacity>
		</View>
	  </View>
	);
  
	return (
	  <SafeAreaView style={styles.conatiner}>
		<AppPlaceholderIcon />
		<View style={styles.headerContainer}>
		  <TouchableOpacity style={styles.backIconContainer} onPress={() => NavigatorService.back()}>
			<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(41)} />
		  </TouchableOpacity>
		  <Text style={styles.headerTxt}>{localStrings.attendance.attendance}</Text>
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
		  {attendanceList?.length > 0 && (
			<CustomButton
			  onPress={takeAttendance ? () => NavigatorService.back() : handleTakeAttendance}
			  title={localStrings.attendance.submit}
			  btnStyle={submitting ? styles.disableBtn : styles.attedanceBtn}
			  txtStyle={styles.attedanceTxt}
			
			/>
		  )}
		</View>
	  </SafeAreaView>
	);
  };
  
  export default memo(Attendance);
  