import React, { useEffect, useState, useRef, useCallback } from "react";
import { Alert, BackHandler, FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import NavigatorService from "@navigation/navigationService";
import ExamModel from "@shared/components/examModel";
import localStrings from "@shared/localization";
import { formatTime } from "@utils/index";
import { SvgIcons } from "@assets/svg/svgIcons";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import { useSelector } from "react-redux";
import { RootState } from "@redux/configureStore";
import { REG_X } from "@shared/constant/appConfig";

interface Question {
  answer: string;
  course_id: string;
  course_module_id: string;
  course_module_topic_id: string;
  course_module_topic_question_set_id: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  question: string;
}

interface Option {
  option: string;
  correct: boolean; // Indicates if the option is the correct answer
}

const McqExam = (props: { route: { params: { title: string } } }) => {
  const title = props.route.params.title;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Array<string | null>>(Array(0).fill(null)); // Track selected options for each question
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [totalTime, setTotalTime] = useState(0); // Initialize with 0
  const [questionTimes, setQuestionTimes] = useState<Array<number | null>>(Array(0).fill(null));
  const [showModal, setShowModal] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const questionStartTime = useRef(totalTime);

  const startTimer = useCallback(() => {
    if (intervalRef?.current) {
      clearInterval(intervalRef?.current);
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
    const backAction = () => {
      setShowModal(true);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startTimer]);

  const handleNext = () => {
    if (!questions || questions.length === 0) return;

    if (selectedOptions[currentQuestionIndex] !== null) {
      const timeSpent = questionStartTime.current - totalTime;
      setQuestionTimes((prevTimes) =>
        prevTimes.map((time, index) =>
          index === currentQuestionIndex ? timeSpent : time
        )
      );
    }
    questionStartTime.current = totalTime;

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
      setShowModal(true);
    }
  };

  const handlePrevious = () => {
    setCurrentQuestionIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : prevIndex
    );
  };

  const handleOptionSelect = (option: string) => {
    const newSelectedOptions = [...selectedOptions];
    newSelectedOptions[currentQuestionIndex] = option; // Track the selected option for the current question
    setSelectedOptions(newSelectedOptions);

    const question = questions[currentQuestionIndex];
    if (option === question.answer) {
      setCorrect((prev) => prev + 1);
    } else {
      setWrong((prev) => prev + 1);
    }
  };

  const renderItem = ({ item }: { item: Question }) => {
    const optionLabels = ["A", "B", "C", "D"];
    const options = [
      { option: item?.option1, correct: item?.option1 === item?.answer },
      { option: item?.option2, correct: item?.option2 === item?.answer },
      { option: item?.option3, correct: item?.option3 === item?.answer },
      { option: item?.option4, correct: item?.option4 === item?.answer },
    ];

    const formattedQuestion = item?.question
      .replace(REG_X.REG_X_REMOVE_QUESTION_NUMBER_MCQ, "")
      .trim();
    return (
      <View style={styles.renderContainer}>
        <Text style={styles.questionTxt}>{formattedQuestion}</Text>
        <FlatList
          data={options}
          renderItem={({ item: option, index }) => {
            const isSelected =
              selectedOptions[currentQuestionIndex] === option.option; // Check if this option is selected
            return (
              <TouchableOpacity
                style={[
                  styles.optionContainer,
                  isSelected ? styles.selectedOptionContainer : {}, // Add pink background for selected option
                ]}
                onPress={() => handleOptionSelect(option.option)}
              >
                <Text style={styles.optionIndexTxt}>{optionLabels[index]}</Text>
                <View
                  style={[
                    styles.OptionsContainer,
                    selectedOptions[currentQuestionIndex] &&
                    option.option === selectedOptions[currentQuestionIndex]
                      ? option?.correct
                        ? styles.rightOptionsContainer
                        : styles.wrongOptionsContainer
                      : styles.OptionsContainer,
                  ]}
                >
                  <Text style={styles.optionsTxt}>{option.option}</Text>
                  <TouchableOpacity style={styles.IconContainer}>
                    {selectedOptions[currentQuestionIndex] &&
                      option.option === selectedOptions[currentQuestionIndex] &&
                      (option.correct ? (
                        <SvgIcons.RIGHT_ICON height={20} width={20} />
                      ) : (
                        <SvgIcons.WRONG_ICON height={20} width={20} />
                      ))}
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          }}
          keyExtractor={(option, index) => index.toString()}
        />
      </View>
    );
  };

  const questions = useSelector(
    (state: RootState) =>
      state?.studentSlice?.studentPracticeExamListData?.result
  ) as Question[];

  // Set total time dynamically based on the number of questions
  useEffect(() => {
    if (questions && questions.length > 0) {
      setTotalTime(questions.length * 60); // 1 minute per question
      questionStartTime.current = questions.length * 60; // Initialize question start time
      setSelectedOptions(Array(questions.length).fill(null)); // Initialize selectedOptions array with null
    }
  }, [questions]);
  
  const handleEndExam = () => {
    clearInterval(intervalRef.current!);
    setShowModal(true);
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
                {` / ${String(questions.length).padStart(2, "0")} `}
              </Text>
            </View>
          </View>

          <FlatList
            data={[questions[currentQuestionIndex]]}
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
            title={localStrings.practiceExam.previous}
            btnStyle={styles.nextBtn}
            txtStyle={styles.previousBtnTxt}
            onPress={handlePrevious}
          />
        )}

        <CustomButton
          title={currentQuestionIndex < questions.length - 1 ? "Next" : "Submit"}
          btnStyle={styles.nextBtn}
          txtStyle={styles.nextBtnTxt}
          onPress={handleNext}
        />
      </View>

      <ExamModel
          visible={showModal}
          onPress={() => {
            NavigatorService.back();
            setShowModal(false);
          }}
          onClose={() => setShowModal(false)}
        />
    </SafeAreaView>
  );
};

export default McqExam;
