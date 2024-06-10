import React, { memo } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import { Asset } from "@assets/images";
import CustomButton from "@shared/components/customButton";
import ProfileDetailsComponent from "@shared/components/profileDetailsComponent";
import { normalize } from "@utils/ResponsiveDimension";
import { SvgIcons } from "@assets/svg/svgIcons";
import NavigatorService from "@navigation/navigationService";
import localStrings from "@shared/localization";

const StudentProfile = () => {
	return (
		<SafeAreaView style={styles.conatiner}>
			<View style={styles.subContainer}>
				<View style={styles.headerContainer}>	
				<TouchableOpacity style={styles.backIconContainer} onPress={()=>NavigatorService.back()}>
					<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(41)}/>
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
				
					<CustomButton
						title={localStrings.stundentProfile.editProfile}
						btnStyle={styles.editBtnContainer}
						onPress={() => {}}
						txtStyle={styles.buttonTxt}
					/>
				
					
			</View>
			<ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
				<ProfileDetailsComponent
						key1="Email"
						value1="johndoe@gmail.com"
						key2="Mobile"
						value2="+91 - 9033056422"
						key3="D.O.B"
						value3="13/08/1992"
					/>
					<ProfileDetailsComponent
						isTitle
						title="Personal Information"
						key1="Registration Date"
						value1="22/05/2024"
						key2="Father Name"
						value2="Sam Doe"
						key3="Mother Name"
						value3="Mother Name"
						isExtraDetails
						key4="+91 - 9033056422"
						value4="+91 - 9033056422"
					/>
					<ProfileDetailsComponent
						isTitle
						title="Academic Details"
						key1="Degree"
						value1="S.S.C"
						key2="School Name"
						value2="Adani Vidya Mandir, Makarba."
						key3="Stream"
						value3="Science"
						isExtraDetails
						key4="Completion Year"
						value4="Completion Year"
					/>
					<ProfileDetailsComponent
						isTitle
						title="Work Experience"
						key1="Company Name"
						value1="Hidden-brains Technology"
						key2="Designation"
						value2="UI/UX Design Head"
						key3="Profile"
						value3="Profile Here"
						isExtraDetails
						key4="Experience"
						value4="8.6 Years"
					/>
					<ProfileDetailsComponent
					isDescription={true}
						isTitle
						title="Course Details"
						key1="Course Expectation"
						value1="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard."
						key2="Branch"
						value2="Maninagar, Ahmedabad"
						key3="Batch"
						value3="US_AT_B08"
						isExtraDetails
						key4="Student Code"
						value4="US_AT_C01_01"
					/>
					</ScrollView>
		</SafeAreaView>
	);
};
export default memo(StudentProfile);
