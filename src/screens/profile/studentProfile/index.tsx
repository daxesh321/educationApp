import React, { memo, useEffect } from "react";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import styles from "./styles";
import { Asset } from "@assets/images";
import { getFacultyDetailsRequest } from "@redux/appState/faculty/slice";
import { RootState } from "@redux/configureStore";

const StudentProfile = () => {
	// const dispatch = useDispatch();
	// const FacultyDetailsData=useSelector((state:RootState)=> state.facultySlice.facultyDetailsData)
	// useEffect(() => {
	// 	dispatch(getFacultyDetailsRequest({facultyId: "b1034460-45cd-451a-b832-3c24cb0b7600"}));
	// }, []);
	return (
		<SafeAreaView style={styles.conatiner}>
			<View style={styles.subContainer}>
				<Text style={styles.titleTxt}>Profile</Text>
				<View style={styles.profileContainer}>
					<Image source={Asset.AVATAR} style={styles.profileIcon} />
					<View style={styles.userContainer}>
						<Text style={styles.userNameTxt}>John Doe</Text>
						<Text style={styles.userRoleTxt}>Faculty</Text>
					</View>
				</View>
				
			</View>
		</SafeAreaView>
	);
};
export default memo(StudentProfile);