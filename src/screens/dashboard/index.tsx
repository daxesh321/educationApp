import React, { FC, memo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import {
	FlatList,
	Image,
	ImageProps,
	ScrollView,
	Text,
	TouchableOpacity,
	View
} from "react-native";
import { Asset } from "@assets/images";
import {
	enrolleeStudentData,
	monthGraphData,
	studentsData,
	todaygraphData,
	weekGraphData
} from "@utils/dataUtils";
import { COLORS } from "@shared/theme/colors";
import localStrings from "@shared/localization";
import { getGreetingMessage } from "@utils/index";
import { SvgIcons } from "@assets/svg/svgIcons";
import CustomLineChart from "@shared/components/customLineChart";
import { normalize } from "@utils/ResponsiveDimension";

interface DashBoardProps {}

interface FilterButtonProps {
	filter: string;
	selectedFilter: string;
	onPress: (filter: string) => void;
}
interface StudentItem {
	color: string;
	title: string;
	value: string;
}

interface StundetContentItems{
	image:ImageProps,
	name:string,
	time:string,
	view:string,
}

const FilterButton = ({filter, selectedFilter, onPress}: FilterButtonProps) => {
	const backgroundColor =
		selectedFilter === filter ? COLORS.PRIMARY_COLOR : COLORS.WHITE;
	const textColor =
		backgroundColor === COLORS.WHITE ? COLORS.PRIMARY_COLOR : COLORS.WHITE;

	return (
		<TouchableOpacity
			onPress={() => onPress(filter)}
			style={[styles.filterBtnContainer, {backgroundColor: backgroundColor}]}>
			<Text style={[styles.filterTxt, {color: textColor}]}>{filter}</Text>
		</TouchableOpacity>
	);
};

const DashBoard: FC<DashBoardProps> = () => {
	const [feesFilter, setFeesFilter] = useState<string>(
		localStrings.dashBoard.today
	);

	const renderStudentItem = ({item}: {item: StudentItem}) => {
		return (
			<View style={[styles.studentItemContainer, {shadowColor: item.color}]}>
				<View
					style={[
						styles.privacyLockIconContainer,
						{backgroundColor: item.color}
					]}>
					<Image source={Asset.PRIVACY_LOCK} style={styles.privacyLockIcon} />
				</View>
				<Text style={styles.studentDataListTitleTxt}>{item.title}</Text>
				<Text style={[styles.studentDataListValueTxt, {color: item.color}]}>
					{item.value}
				</Text>
			</View>
		);
	};

	const renderStudentsContentItem = ({item}:{item:StundetContentItems}) => {
		return (
			<View style={styles.studentContainer}>
				<View style={styles.studentDetailsMainContiner}>
					<Image
						source={item.image}
						style={styles.studentsContentProfileImg}
					/>
					<View style={styles.studentDetailsContainer}>
						<Text numberOfLines={1} style={styles.studentNameTxt}>
						{item.name}
						</Text>
						<Text style={styles.studentTimeTxt}>{item.time}</Text>
					</View>
				</View>
				<TouchableOpacity>
					<Text style={styles.detailsTxt}>{item.view}</Text>
					
				</TouchableOpacity>
			</View>
		);
	};

	const getGraphData = (value: string) => {
		switch (value) {
			case localStrings.dashBoard.today:
				return todaygraphData || {labels: [], datasets: []}; // Return empty dataset if data is null
			case localStrings.dashBoard.thisWeek:
				return weekGraphData || {labels: [], datasets: []}; // Return empty dataset if data is null
			case localStrings.dashBoard.thisMonth:
				return monthGraphData || {labels: [], datasets: []}; // Return empty dataset if data is null
			default:
				return {labels: [], datasets: []}; // Return empty dataset for unknown cases
		}
	};
	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.headerContainer}>
				<View>
					<Text style={styles.headerTitleTxt}>
						{localStrings.dashBoard.dashboard}
					</Text>
					<View style={styles.greetingContainer}>
						<Text style={styles.headerSubTitleTxt}>{getGreetingMessage()}</Text>
						<SvgIcons.HAND height={normalize(15)} width={normalize(15)} />
					</View>
				</View>
				<View>
					<Image source={Asset.AVATAR} style={styles.profileIcon} />
				</View>
			</View>
			<View style={styles.subContainer}>
				<ScrollView
					showsVerticalScrollIndicator={false}
					contentContainerStyle={styles.scrollContainer}>
					<View>
						<FlatList
							horizontal
							data={studentsData}
							renderItem={renderStudentItem}
							showsHorizontalScrollIndicator={false}
							keyExtractor={(item, index) => index.toString()}
						/>
					</View>
					<View style={styles.studentsContentContainer}>
						<View style={styles.studentsContentTitleContainer}>
							<Text style={styles.studentsContentTitleTxt}>
								{localStrings.dashBoard.latestEnrolleeStudent}
							</Text>
						</View>
						<FlatList
							ItemSeparatorComponent={() => (
								<View style={styles.listSeprator} />
							)}
							showsVerticalScrollIndicator={false}
							data={enrolleeStudentData}
							renderItem={renderStudentsContentItem}
							nestedScrollEnabled
							keyExtractor={(item, index) => index.toString()}
						/>
					</View>

					<View style={styles.feesGraphContentContainer}>
						<View style={styles.studentsContentTitleContainer}>
							<Text style={styles.studentsContentTitleTxt}>
								{localStrings.dashBoard.feesCollection}
							</Text>
						</View>
						<View style={styles.graphContainer}>
							<View style={styles.graphDetailsContainer}>
								<FilterButton
									filter={localStrings.dashBoard.today}
									selectedFilter={feesFilter}
									onPress={setFeesFilter}
								/>
								<FilterButton
									filter={localStrings.dashBoard.thisWeek}
									selectedFilter={feesFilter}
									onPress={setFeesFilter}
								/>
								<FilterButton
									filter={localStrings.dashBoard.thisMonth}
									selectedFilter={feesFilter}
									onPress={setFeesFilter}
								/>
							</View>
							<CustomLineChart data={getGraphData(feesFilter)}/>
							<View style={styles.feesCategoryMainContainer}>
								<View style={styles.feesCategoryContainer}>
									<View style={styles.redRoundContainer} />
									<Text style={styles.feesCategoryTxt}>
										{localStrings.dashBoard.studentFees}
									</Text>
								</View>
								<View style={styles.feesCategoryContainer}>
									<View style={styles.yellowRoundContainer} />
									<Text style={styles.feesCategoryTxt}>
										{localStrings.dashBoard.facultiesFees}
									</Text>
								</View>
							</View>
						</View>
					</View>
				</ScrollView>
			</View>
		</SafeAreaView>
	);
};

export default memo(DashBoard);
