import React, { useEffect, useState, useRef, useCallback } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import NavigatorService from "@navigation/navigationService";
import ExamModel from "@shared/components/examModel";
import { useRoute } from "@react-navigation/native";
import localStrings from "@shared/localization";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@redux/configureStore";
import moment from "moment";
import { getStudentOnlineExamSubmitRequest } from "@redux/appState/student/slice";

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

const OnlineMcqExam = () => {
  const route = useRoute();
  const questionsData = useSelector(
    (state: RootState) => state.studentSlice.studentOnlineExamListData.result.studentExamList || []
  );

  const TOTAL_QUESTIONS = questionsData.length;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [totalTime, setTotalTime] = useState(TOTAL_QUESTIONS*60);
  const [questionTimes, setQuestionTimes] = useState<Array<number | null>>(
    Array(TOTAL_QUESTIONS).fill(null)
  ); 
  
  const [showModal, setShowModal] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null); 
  const questionStartTime = useRef(totalTime);
  const dispatch = useDispatch()

  const startTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current); 
    }
    intervalRef.current = setInterval(() => {
      setTotalTime((prevTotalTime) => {
        if (prevTotalTime > 1) {
          return prevTotalTime - 1;
        } else {
          clearInterval(intervalRef.current!); 
          setShowModal(true);
          return 0;
        }
      });
    }, 1000);
  }, []); 

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }; 
  }, [startTimer]); 

  const formatTime = (seconds: number) => {
    const remainingQuestions = TOTAL_QUESTIONS - currentQuestionIndex;
    const remainingTimeInSeconds = remainingQuestions * 60; // Assuming 1 question = 1 minute (60 seconds)
    const displayTimeInSeconds = Math.max(totalTime, remainingTimeInSeconds); // Adjusted for remaining time
    return moment.utc(displayTimeInSeconds * 1000).format('mm:ss');
  };

  const handleNext = () => {
    const currentQuestion = questionsData[currentQuestionIndex];
    const timeSpent = questionStartTime.current - totalTime;
    const formattedTimeSpent = moment().format('hh:mm A')
    const answerLog = {
      lectureExamId: currentQuestion.student_online_exam_paper_id,
      startTime: formattedTimeSpent,
      answer: selectedOption ? selectedOption.option : "",
    };
    dispatch(getStudentOnlineExamSubmitRequest(answerLog))
    setQuestionTimes((prevTimes) =>
      prevTimes.map((time, index) =>
        index === currentQuestionIndex ? timeSpent : time
      )
    );
    questionStartTime.current = totalTime;
    if (currentQuestionIndex < questionsData.length - 1) {
      setSelectedOption(null);
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1); 
    } else {
      setShowModal(true); 
    }
  };
  

  const handleEndExam = () => {
    const currentQuestion = questionsData[currentQuestionIndex];
    const formattedTimeSpent = moment().format('hh:mm A')
    const answerLog = {
      lectureExamId: currentQuestion.student_online_exam_paper_id,
      startTime: formattedTimeSpent,
      answer: selectedOption ? selectedOption.option : "",
    };  
    dispatch(getStudentOnlineExamSubmitRequest(answerLog))
    clearInterval(intervalRef.current!); 
    setShowModal(true);
  };
  

  const handlePrevious = () => {
    setSelectedOption(null);
    setCurrentQuestionIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : prevIndex
    );
  };

  const handleOptionSelect = (option: Option) => {
    setSelectedOption(option);
    if (option.correct) {
      setCorrect((prev) => prev + 1);
    } else {
      setWrong((prev) => prev + 1);
    }
  };

  const renderItem = ({ item }: { item: Question }) => {
    const optionLabels = ["A", "B", "C", "D"];
    const options = [
      { option: item.option1, correct: item.option1 === item.answer },
      { option: item.option2, correct: item.option2 === item.answer },
      { option: item.option3, correct: item.option3 === item.answer },
      { option: item.option4, correct: item.option4 === item.answer },
    ];
  
    return (
      <View style={styles.renderContainer}>
        <Text style={styles.questionTxt}>{item.question}</Text>
        <View style={styles.opationsMainContainer} />
        <FlatList
          data={options}
          renderItem={({ item: option, index }) => (
            <TouchableOpacity
              style={styles.optionContainer}
              onPress={() => handleOptionSelect(option)}
            >
              <Text style={styles.optionIndexTxt}>{optionLabels[index]}</Text>
              <View
                style={[
                  styles.OptionsContainer,
                  selectedOption && option.option === selectedOption.option
                    ? styles.rightOptionsContainer
                    : styles.OptionsContainer
                ]}
              >
                <Text style={styles.optionsTxt}>{option.option}</Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(option, index) => `${option.option}-${index}`}
        />
      </View>
    );
  };
  
  return (
    <SafeAreaView style={styles.conatiner}>
      <AppPlaceholderIcon />
      <View style={styles.headerContainer}>
        <View style={styles.timeContainer}>
        <Text style={styles.timeTxt}>{formatTime(totalTime)}</Text>
        </View>
        <CustomButton
          title="End Practice"
          txtStyle={styles.editBtnTxt}
          btnStyle={styles.editBtn}
          onPress={handleEndExam}
        />
      </View>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.headerTxt}>
            {localStrings.onlineExam.usAccounting}
          </Text>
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
          />
        </View>
      </ScrollView>
      <View
        style={
          currentQuestionIndex > 0 ? styles.buttonContainer : styles.btnContiner
        }
      >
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
            currentQuestionIndex < TOTAL_QUESTIONS - 1 ? handleNext : handleEndExam
          }
          btnStyle={[
            styles.nextBtn,
            currentQuestionIndex === 0 ? styles.nextButton : null
          ]}
        />
      </View>
      {showModal && (
        <ExamModel
          visible={showModal}
          onPress={() => {
            NavigatorService.back();
            setShowModal(false);
          }}
          onClose={() => setShowModal(false)}
        />
      )}
    </SafeAreaView>
  );
};

export default OnlineMcqExam;
