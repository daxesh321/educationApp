import React, {useEffect, useState, useRef} from "react";
import {FlatList, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import NavigatorService from "@navigation/navigationService";
import ExamModel from "@shared/components/examModel";
import localStrings from "@shared/localization";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import moment from "moment";
import {
	getStudentOnlineExamSubmitRequest,
	setOnlineStudnetEndExamRequest
} from "@redux/appState/student/slice";
import ListEmptyContainer from "@shared/components/listEmptyContainer";
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";
import {COLORS} from "@shared/theme/colors";
import {REG_X, TIME_FORMAT} from "@shared/constant/appConfig";
import {convertToHHMMSS, optionLabels} from "@utils/index";
import {BackHandler, Alert, AppState} from "react-native";

interface Option {
	option: string;
	correct: boolean;
}

interface Question {
	student_online_exam_paper_id: string;
	timetableId: string;
	studentId: string;
	question: string;
	option1: string;
	option2: string;
	option3: string;
	option4: string;
	answer: string | null;
	total_time: string;
}

const OnlineMcqExam = (props: {
	route: {params: {currentTime: string; endTime: string; title: string}};
}) => {
	const {title} = props.route.params;
	const total_Time = useSelector(
		(state: RootState) =>
			state.studentSlice.studentOnlineExamListData.result.remainingTime
	);
	const result = useSelector(
		(state: RootState) => state.studentSlice.studentOnlineExamListData.result
	);

	const questionsData = useSelector(
		(state: RootState) =>
			state.studentSlice.studentOnlineExamListData.result.studentExamList || []
	);
	const data = useSelector(
		(state: RootState) => state.studentSlice.studentOnlineExamListData.result
	);
	const [timeInSeconds, setTimeInSeconds] = useState(total_Time);
	const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
	const [selectedOption, setSelectedOption] = useState<Option | null>(null);
	const [showModal, setShowModal] = useState(false);
	const [selectedAnswers, setSelectedAnswers] = useState<{
		[questionId: string]: Option | null;
	}>({});
	const TOTAL_QUESTIONS = questionsData.length;
	const intervalRef = useRef<NodeJS.Timeout | null>(null);
	const dispatch = useDispatch();

	useEffect(() => {
		const interval = setInterval(() => {
			setTimeInSeconds(prevTime => {
				if (prevTime <= 0) {
					clearInterval(interval);
					return 0;
				}
				return prevTime - 1;
			});
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	const handleNext = () => {
		const currentQuestion = questionsData[currentQuestionIndex];
		const formattedTimeSpent = moment().format(TIME_FORMAT.HHMM_AM_PM);

		const answerLog = {
			timetableId: currentQuestion?.student_online_exam_paper_id,
			remainingTime: timeInSeconds,
			answerTime: formattedTimeSpent,
			answer: selectedOption ? selectedOption.option.toString() : ""
		};
		dispatch(getStudentOnlineExamSubmitRequest(answerLog));

		if (currentQuestionIndex < questionsData.length - 1) {
			setSelectedOption(null);
			setCurrentQuestionIndex(prevIndex => prevIndex + 1);
		} else {
			setShowModal(true);
		}
	};

	const handleEndExam = () => {
		const currentQuestion = questionsData[currentQuestionIndex];
		const formattedTimeSpent = moment().format(TIME_FORMAT.HHMM_AM_PM);
		const anserTime = moment(total_Time).format(TIME_FORMAT.HHMM_AM_PM);
		const answerLog = {
			timetableId: currentQuestion?.student_online_exam_paper_id,
			remainingTime: formattedTimeSpent,
			answer: selectedOption ? selectedOption.option.toString() : "",
			answerTime: anserTime
		};
		dispatch(getStudentOnlineExamSubmitRequest(answerLog));
		clearInterval(intervalRef.current!);
		setShowModal(true);
	};

	useEffect(() => {
		// Listen for the hardware back button
		const backAction = () => {
			Alert.alert(
				localStrings.onlineExam.holdOn,
				localStrings.onlineExam.areYouSureYouWantToExit,
				[
					{
						text: localStrings.onlineExam.cancel,
						onPress: () => null,
						style: "cancel"
					},
					{
						text: localStrings.onlineExam.yes,
						onPress: () => handleEndExam(),
						style: "destructive"
					}
				]
			);
			return true;
		};

		const backHandler = BackHandler.addEventListener(
			"hardwareBackPress",
			backAction
		);

		// Listen for the app state change
		const handleAppStateChange = (nextAppState: any) => {
			if (nextAppState === "background") {
				handleEndExam();
			}
		};

		const appStateListener = AppState.addEventListener(
			"change",
			handleAppStateChange
		);

		// Cleanup listeners on component unmount
		return () => {
			backHandler.remove();
			appStateListener.remove();
		};
	}, []);

	const handleBackToDashboard = () => {
		const currentQuestion = questionsData[currentQuestionIndex];
		if (currentQuestion) {
			const req = {
				timetableId: currentQuestion?.timetableId,
				endExam: true
			};
			dispatch(setOnlineStudnetEndExamRequest(req));
		}
		NavigatorService.back();
		setShowModal(false);
	};

	const handlePrevious = () => {
		setSelectedOption(null);
		setCurrentQuestionIndex(prevIndex =>
			prevIndex > 0 ? prevIndex - 1 : prevIndex
		);
	};

	const handleOptionSelect = (option: Option) => {
		setSelectedOption(option);
		// Store selected answer for the current question
		const currentQuestion = questionsData[currentQuestionIndex];
		setSelectedAnswers(prev => ({
			...prev,
			[currentQuestion.student_online_exam_paper_id]: option
		}));
	};

	const renderItem = ({item}: {item: Question}) => {
		const formattedQuestion = item?.question
			.replace(REG_X.REG_X_REMOVE_QUESTION_NUMBER_MCQ, "")
			.trim();
		const options = [
			{option: item?.option1, correct: item?.option1 === item?.answer},
			{option: item?.option2, correct: item?.option2 === item?.answer},
			{option: item?.option3, correct: item?.option3 === item?.answer},
			{option: item?.option4, correct: item?.option4 === item?.answer}
		];
		const previousSelectedOption =
			selectedAnswers[item.student_online_exam_paper_id];

		return (
			<View style={styles.renderContainer}>
				<Text style={styles.questionTxt}>{formattedQuestion}</Text>

				<FlatList
					data={options}
					showsVerticalScrollIndicator={false}
					renderItem={({item: option, index}) => (
						<TouchableOpacity
							style={styles.optionContainer}
							onPress={() => handleOptionSelect(option)}>
							<Text style={styles.optionIndexTxt}>{optionLabels[index]}</Text>
							<View
								style={
									previousSelectedOption &&
									option.option === previousSelectedOption.option
										? [
												styles.OptionsContainer,
												{backgroundColor: COLORS.PRIMARY_COLOR}
											]
										: styles.OptionsContainer
								}>
								<Text style={styles.optionsTxt}>{option?.option}</Text>
							</View>
						</TouchableOpacity>
					)}
					keyExtractor={(option, index) => `${option?.option}-${index}`}
				/>
			</View>
		);
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			{questionsData.length ? (
				<>
					<View style={styles.headerContainer}>
						<View style={styles.timeContainer}>
							<Text style={styles.timeTxt}>
								{convertToHHMMSS(timeInSeconds)}
							</Text>
						</View>
						<CustomButton
							title={localStrings.onlineExam.endPractice}
							txtStyle={styles.editBtnTxt}
							btnStyle={styles.editBtn}
							onPress={handleEndExam}
						/>
					</View>
					<ScrollView style={styles.scrollContainer}>
						<View style={styles.detailsContainer}>
							<Text style={styles.headerTxt}>{title}</Text>
							<View style={styles.questionContainer}>
								<View style={styles.questionRoundContainer}>
									<Text style={styles.questionNumberTxt}>
										{currentQuestionIndex + 1}
									</Text>
								</View>
								<View style={styles.totalQuestionContainer}>
									<Text style={styles.currentQuestionTxt}>
										{String(currentQuestionIndex + 1).padStart(2, "0")}
									</Text>
									<Text style={styles.totalTxt}>
										{` / ${String(questionsData.length).padStart(2, "0")} `}
									</Text>
								</View>
							</View>
							<FlatList
								data={[questionsData[currentQuestionIndex]]}
								renderItem={renderItem}
								keyExtractor={(item, index) => index.toString()}
								showsVerticalScrollIndicator={false}
							/>
						</View>
					</ScrollView>
					<View
						style={
							currentQuestionIndex > 0
								? styles.buttonContainer
								: styles.btnContiner
						}>
						{currentQuestionIndex > 0 && (
							<CustomButton
								title={localStrings.onlineExam.previous}
								shadow={false}
								txtStyle={styles.previousBtnTxt}
								onPress={handlePrevious}
								btnStyle={styles.previousBtn}
							/>
						)}
						<CustomButton
							title={
								currentQuestionIndex < TOTAL_QUESTIONS - 1
									? localStrings.onlineExam.next
									: localStrings.onlineExam.endExam
							}
							txtStyle={styles.nextBtnTxt}
							onPress={
								currentQuestionIndex < TOTAL_QUESTIONS - 1
									? handleNext
									: handleEndExam
							}
							btnStyle={[
								styles.nextBtn,
								currentQuestionIndex === 0 ? styles.nextButton : null
							]}
						/>
					</View>
				</>
			) : (
				<>
					<TouchableOpacity
						style={styles.backIconContainer}
						onPress={() => NavigatorService.back()}>
						<SvgIcons.BACK_ICON height={normalize(20)} width={normalize(20)} />
					</TouchableOpacity>
					<ListEmptyContainer
						title={localStrings.onlineExam.noMcqAvailable}
						subTitle={localStrings.onlineExam.noMcqAvailable}
					/>
				</>
			)}
			{showModal && (
				<ExamModel
					visible={showModal}
					onPress={handleBackToDashboard}
					onClose={() => setShowModal(false)}
				/>
			)}
		</SafeAreaView>
	);
};

export default OnlineMcqExam;
