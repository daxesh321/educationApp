import React, { memo, useEffect } from "react";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import styles from "./styles";
import { Asset } from "@assets/images";
import { getFacultyDetailsRequest } from "@redux/appState/faculty/slice";
import { RootState } from "@redux/configureStore";

const Profile = () => {
	const dispatch = useDispatch();
	const FacultyDetailsData=useSelector((state:RootState)=> state.facultySlice.facultyDetailsData)
	useEffect(() => {
		dispatch(getFacultyDetailsRequest({facultyId: "b1034460-45cd-451a-b832-3c24cb0b7600"}));
	}, []);
	return (
		<SafeAreaView style={styles.conatiner}>
			<View style={styles.subContainer}>
				<Text style={styles.titleTxt}>Profile</Text>
				<View style={styles.profileContainer}>
					<Image source={Asset.AVATAR} style={styles.profileIcon} />
					<View style={styles.userContainer}>
						<Text style={styles.userNameTxt}>{FacultyDetailsData.result.userName}</Text>
						<Text style={styles.userRoleTxt}>Faculty</Text>
					</View>
				</View>
				<View style={styles.userDetailsContainer}>
					<View style={styles.userPersonalDetailsContainer}>
						<View style={styles.userDetailsSubContainer}>
							<Text style={styles.userMainTxt}>{FacultyDetailsData.result.userPhone}</Text>
							<Text style={styles.userDetailTxt}>Phone</Text>
						</View>
						<View style={styles.userDetailsSubContainer}>
							<Text style={styles.userMainTxt}>₹ 25,000.00</Text>
							<Text style={styles.userDetailTxt}>Total Earnings</Text>
						</View>
					</View>
					<View style={styles.userEmailDetailsContainer}>
						<Text style={styles.userMainTxt}>{FacultyDetailsData.result.userEmail}</Text>
						<Text style={styles.userDetailTxt}>Email</Text>
					</View>
					<View style={styles.userEmailDetailsContainer}>
						<Text style={styles.aboutMeTxt}>
							Lorem ipsum dolor sit amet consectetur. In id nulla non
							suspendisse nulla volutpat tristique. Id felis quam odio aliquam.{" "}
						</Text>
						<Text style={styles.userDetailTxt}>About Me</Text>
					</View>
				</View>
			</View>
		</SafeAreaView>
	);
};
export default memo(Profile);