import React from "react";
import {Text, TouchableOpacity, View} from "react-native";
import styles from "./styles";
import {SafeAreaView} from "react-native-safe-area-context";
import {normalize} from "@utils/ResponsiveDimension";
import {FlatList} from "react-native-gesture-handler";
import {courseData} from "@utils/mockdata";
import {SvgIcons} from "@assets/svg/svgIcons";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";

const Course: React.FC = () => {
	const renderItem = ({item}: any) => {
		return (
			<TouchableOpacity style={styles.rederContainer}>
				<View style={styles.headerContainer}>
					<View style={styles.mcqContainer}>
						<Text style={styles.mcqTxt}>MCQ</Text>
					</View>

					<Text style={styles.activeTxt}>ACTIVE</Text>
				</View>
				<Text style={styles.titleTxt}>{item.courseName}</Text>
				<View style={styles.detailsContainer}>
					<SvgIcons.BRACN_ICON height={normalize(13)} width={normalize(14)} />
					<Text
						style={
							styles.addressTxt
						}>{`${item.area}, ${item.city}`}</Text>
				</View>
				<View style={styles.detailsContainer}>
					<SvgIcons.DATE_ICON height={normalize(13)} width={normalize(14)} />
					<Text style={styles.addressTxt}>End: 20/06/2024</Text>
				</View>
				<View style={styles.descriptionContainer}>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalModuleCount}</Text>
						<Text style={styles.nameTxt}>Modules</Text>
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalTopicCount}</Text>
						<Text style={styles.nameTxt}>Topics</Text>
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalDocumentCount}</Text>
						<Text style={styles.nameTxt}>PDF</Text>
					</View>
					<View style={styles.moduleContainer}>
						<Text style={styles.totalTxt}>{item.totalMcqCount}</Text>
						<Text style={styles.nameTxt}>MCQ</Text>
					</View>
				</View>
			</TouchableOpacity>
		);
	};
	return (
		<SafeAreaView style={styles.safeAreaContiner}>
			<AppPlaceholderIcon/>
			<Text style={styles.headerTxt}>My Course</Text>
			<FlatList
				data={courseData}
				contentContainerStyle={styles.containContiner}
				renderItem={renderItem}
				keyExtractor={(index) => index.toString()}
			/>
		</SafeAreaView>
	);
};
export default Course;
