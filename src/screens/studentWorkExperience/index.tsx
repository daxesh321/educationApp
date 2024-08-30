import React, {memo} from "react";
import {Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import NavigatorService from "@navigation/navigationService";
import ProfileDetailsComponent from "@shared/components/profileDetailsComponent";
import {useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import localStrings from "@shared/localization";

const StudentWorkExperience = () => {
	const workExperienceDetails = useSelector(
		(state: RootState) =>
			state?.studentSlice?.studentDetailsData?.result[0]?.workExperienceDetails
	);

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			<View style={styles.headerContainer}>
				<TouchableOpacity
					style={styles.backIconContainer}
					onPress={() => NavigatorService.back()}>
					<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(22)} />
				</TouchableOpacity>
				<Text style={styles.titleTxt}>
					{localStrings.studentWorkExperience.workExperience}
				</Text>
			</View>
			<View style={{paddingHorizontal:normalize(10)}}>
			{workExperienceDetails.map((detail, index) => (
	<ProfileDetailsComponent
		key={`work-${index}`}
		key1={localStrings.studentWorkExperience.companyName}
		value1={detail?.companyName || "N/A"}  
		key2={localStrings.studentWorkExperience.designation}
		value2={detail?.designation || "N/A"} 
		key3={localStrings.studentWorkExperience.profile}
		value3={detail?.profile || "N/A"} 
		isExtraDetails
		key4={localStrings.studentWorkExperience.experience}
		value4={`${detail?.years ? detail.years : "N/A"} ${localStrings.studentWorkExperience.years}`} // Display "N/A years" if years is empty or undefined
	/>
))}

			</View>
			
		</SafeAreaView>
	);
};
export default memo(StudentWorkExperience);
