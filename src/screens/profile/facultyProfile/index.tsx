import React, {memo, useState} from "react";
import {Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {Asset} from "@assets/images";
import styles from "./styles";
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";
import EditBankDetailsModel from "@shared/components/bankEditDetailsModel";
import localStrings from "@shared/localization";
import NavigatorService from "@navigation/navigationService";
import { useDispatch } from "react-redux";
import { requestLogout } from "@redux/appState/auth/slice";

const FacultyProfile = () => {
	const dispatch = useDispatch();

	const [visible, setVisible] = useState(false);
	const [bankInfo, setBankInfo] = useState({
		bankName: "ICICI Bank",
		accountNumber: "123456789100202",
		branchCode: "B000123",
		branchAddress: "Navrangpura, Ahmedabad"
	});

	const handleSaveBankInfo = (newBankInfo: any) => {
		setBankInfo(prevInfo => ({...prevInfo, ...newBankInfo}));
		setVisible(false);
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<View style={styles.subContainer}>
				<View style={styles.headerContainer}>
					<TouchableOpacity onPress={()=>NavigatorService.back()} style={{padding:normalize(10)}}>
						<SvgIcons.BACK_ICON height={30} width={30} />
					</TouchableOpacity>
					<Text style={styles.titleTxt}>{localStrings.profile.profile}</Text>
				</View>

				<View style={styles.profileContainer}>
					<Image source={Asset.AVATAR} style={styles.profileIcon} />
					<View style={styles.userContainer}>
						<Text style={styles.userNameTxt}>John Doe</Text>
						<Text style={styles.userRoleTxt}>Faculty</Text>
					</View>
				</View>
				<TouchableOpacity
					onPress={() => dispatch(requestLogout())}
					style={styles.logoutContainer}>
					<SvgIcons.LOGOUT_ICON height={normalize(22)} width={normalize(22)} />
					<Text style={styles.logoutTxt}>Log out</Text>
				</TouchableOpacity>
			</View>
			<ScrollView
				contentContainerStyle={styles.scrollContainer}
				style={styles.userDetailsContainer}
				showsVerticalScrollIndicator={false}>
				<View style={styles.userPersonalDetailsContainer}>
					<View style={styles.userDetailsSubContainer}>
						<Text style={styles.userMainTxt}>+91-9033056422</Text>
						<Text style={styles.userDetailTxt}>Phone</Text>
					</View>
					<View style={styles.userDetailsSubContainer}>
						<Text style={styles.userMainTxt}>₹ 25,000.00</Text>
						<Text style={styles.userDetailTxt}>Total Earnings</Text>
					</View>
				</View>
				<View style={styles.userEmailDetailsContainer}>
					<Text style={styles.userMainTxt}>pratik@gmail.com</Text>
					<Text style={styles.userDetailTxt}>Email</Text>
				</View>
				<View style={styles.userEmailDetailsContainer}>
					<Text style={styles.aboutMeTxt}>
						Lorem ipsum dolor sit amet consectetur. In id nulla non suspendisse
						nulla volutpat tristique. Id felis quam odio aliquam.
					</Text>
					<Text style={styles.userDetailTxt}>About Me</Text>
				</View>
				<View style={styles.userEmailDetailsContainer}>
					<Text style={styles.userMainTxt}>Billing Information</Text>
					<Text style={styles.userDetailTxt}>₹500.00/hour</Text>
					<Text style={styles.userDetailTxt}>Applicable from 12/05/2024</Text>
				</View>
				<View style={styles.userEmailDetailsContainer}>
					<Text style={styles.userMainTxt}>Bank Information</Text>
					<Text style={styles.userDetailTxt}>{bankInfo.bankName}</Text>
					<Text style={styles.userDetailTxt}>{bankInfo.accountNumber}</Text>
					<Text style={styles.userDetailTxt}>{bankInfo.branchCode}</Text>
					<Text style={styles.userDetailTxt}>{bankInfo.branchAddress}</Text>
					<TouchableOpacity
						style={styles.editIconContainer}
						onPress={() => setVisible(true)}>
						<SvgIcons.EDIT_ICON height={normalize(20)} width={normalize(19)} />
					</TouchableOpacity>
				</View>
				<EditBankDetailsModel
					visible={visible}
					bankInfo={bankInfo}
					onSave={handleSaveBankInfo}
					onClose={() => setVisible(false)}
					onPressOutside={()=> setVisible(false)}
				/>
			</ScrollView>
		</SafeAreaView>
	);
};
export default memo(FacultyProfile);
