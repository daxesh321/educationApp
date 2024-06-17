import React, {useState, memo} from "react";
import {
	Text,
	View,
	TouchableOpacity,
	FlatList,
	ListRenderItem
} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {SvgIcons} from "@assets/svg/svgIcons";
import styles from "./styles";
import {topics} from "@utils/mockdata";
import CustomCheckBox from "@shared/components/customCheckBox";
import {normalize} from "@utils/ResponsiveDimension";
import NavigatorService from "@navigation/navigationService";
import CustomButton from "@shared/components/customButton";
import {SCREENS} from "@shared/constant";
import localStrings from "@shared/localization";

interface CheckedSubtopicsType {
	[key: string]: {[key: string]: boolean} & {allChecked?: boolean};
}

const Mcqs: React.FC = () => {
	const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
	const [checkedSubtopics, setCheckedSubtopics] =
		useState<CheckedSubtopicsType>({});

	const handleTopicPress = (topic: string) => {
		setSelectedTopic(topic === selectedTopic ? null : topic);
	};

	const handleMainCheckboxPress = (topic: string) => {
		setCheckedSubtopics(prevState => {
			const newState: CheckedSubtopicsType = {...prevState};
			const allChecked = !newState[topic]?.allChecked;

			if (allChecked) {
				newState[topic] = {
					allChecked,
					...Object.fromEntries(
						(topics[topic as keyof typeof topics] as string[]).map(subTopic => [
							subTopic,
							true
						])
					)
				};
			} else {
				newState[topic] = {allChecked};
			}

			return newState;
		});
	};

	const handleCheckBoxPress = (topic: string, subTopic?: string) => {
		setCheckedSubtopics(prevState => {
			const newState = {...prevState};
			if (!newState[topic]) newState[topic] = {};
			if (subTopic) {
				newState[topic][subTopic] = !newState[topic][subTopic];
			} else {
				const allChecked = !newState[topic]?.allChecked;
				newState[topic] = {
					allChecked,
					...Object.fromEntries(
						(topics[topic as keyof typeof topics] as string[]).map(st => [
							st,
							allChecked
						])
					)
				};
			}
			if (subTopic) {
				newState[topic].allChecked = (
					topics[topic as keyof typeof topics] as string[]
				).every(st => newState[topic][st]);
			}
			return newState;
		});
	};

	const renderSubtopics = ({
		item: subTopic,
		topic
	}: {
		item: string;
		topic: string;
	}) => (
		<View key={subTopic} style={styles.subTopicContainer}>
			<Text style={styles.subTopicText}>{subTopic}</Text>
			<CustomCheckBox
				isChecked={checkedSubtopics[topic]?.[subTopic] || false}
				onPress={() => handleCheckBoxPress(topic, subTopic)}
			/>
		</View>
	);

	const renderTopics: ListRenderItem<string> = ({item: topic}) => (
		<View key={topic}>
			<View style={styles.topicHeader}>
				<TouchableOpacity
					onPress={() => handleTopicPress(topic)}
					style={styles.topicContainer}>
					<SvgIcons.COURSE_LIST_ICON
						height={normalize(10)}
						width={normalize(20)}
						style={
							selectedTopic === topic ? styles.listIcon : styles.selectedIcon
						}
					/>

					<Text style={styles.topicText}>{topic}</Text>
				</TouchableOpacity>
				<CustomCheckBox
					isChecked={checkedSubtopics[topic]?.allChecked || false}
					onPress={() => handleMainCheckboxPress(topic)}
				/>
			</View>
			{selectedTopic === topic && (
				<FlatList
					data={topics[topic as keyof typeof topics]}
					renderItem={({item}) => renderSubtopics({item, topic})}
					keyExtractor={subTopic => subTopic}
					style={styles.subTopicList}
				/>
			)}
		</View>
	);

	return (
		<SafeAreaView style={styles.conatiner}>
			<TouchableOpacity
				onPress={() => NavigatorService.back()}
				style={styles.backIcon}>
				<SvgIcons.BACK_ICON height={normalize(22)} width={normalize(41)} />
			</TouchableOpacity>
			<View style={{paddingHorizontal: normalize(20)}}>
				<Text style={styles.headerText}>{localStrings.mcqs.selectModule}</Text>
				<View style={styles.moduleContainer}>
					<Text style={styles.allModulesText}>
						{localStrings.mcqs.allModules}
					</Text>
					<FlatList
						data={Object.keys(topics)}
						renderItem={renderTopics}
						keyExtractor={topic => topic}
					/>
				</View>
				<CustomButton
					title={localStrings.mcqs.startPractice}
					btnStyle={styles.startBtn}
					onPress={() => NavigatorService.navigate(SCREENS.MCQ_EXAM)}
					txtStyle={styles.startTxt}
				/>
			</View>
		</SafeAreaView>
	);
};

export default memo(Mcqs);
