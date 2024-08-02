import React, { useState, memo, useEffect } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgIcons } from "@assets/svg/svgIcons";
import styles from "./styles";
import CustomCheckBox from "@shared/components/customCheckBox";
import { normalize } from "@utils/ResponsiveDimension";
import CustomButton from "@shared/components/customButton";
import localStrings from "@shared/localization";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import { useDispatch, useSelector } from "react-redux";
import {
  getStudentCourseDetailsRequest,
  getStudentPracticeExamListRequest,
} from "@redux/appState/student/slice";
import { RootState } from "@redux/configureStore";
import { Course, Module, Topic } from "./interface";

const Mcqs: React.FC = () => {
  const dispatch = useDispatch();
  const [expandedModuleIds, setExpandedModuleIds] = useState<Set<string>>(new Set());
  const [selectedSubtopics, setSelectedSubtopics] = useState<Set<string>>(new Set());

  useEffect(() => {
    dispatch(getStudentCourseDetailsRequest());
  }, [dispatch]);

  const courseDetailsData = useSelector(
    (state: RootState) =>
      state?.studentSlice?.studentCourseDetailsData.result
  ) as Course[];

  const toggleSubtopicsVisibility = (moduleId: string) => {
    setExpandedModuleIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId);
      } else {
        newSet.add(moduleId);
      }
      return newSet;
    });
  };

  const toggleSubtopicSelection = (topicId: string) => {
    setSelectedSubtopics(prev => {
      const newSet = new Set(prev);
      if (newSet.has(topicId)) {
        newSet.delete(topicId);
      } else {
        newSet.add(topicId);
      }
      return newSet;
    });
  };

  const handleModuleCheckBox = (moduleId: string, topics: Topic[]) => {
    setSelectedSubtopics(prev => {
      const newSet = new Set(prev);
      const areAllSelected = topics.every(topic => newSet.has(topic.courseModuleTopicId));

      if (areAllSelected) {
        // If all topics are selected, deselect them
        topics.forEach(topic => newSet.delete(topic.courseModuleTopicId));
      } else {
        // If not all topics are selected, select them
        topics.forEach(topic => newSet.add(topic.courseModuleTopicId));
      }
      return newSet;
    });
  };

  const renderSubtopics = ({
    item: topic,
    module,
  }: {
    item: Topic;
    module: Module;
  }) => (
    <View key={topic.courseModuleTopicId} style={styles.subTopicContainer}>
      <Text style={styles.subTopicText}>{topic?.courseModuleTopicName}</Text>
      <CustomCheckBox
        isChecked={selectedSubtopics.has(topic.courseModuleTopicId)}
        onPress={() => toggleSubtopicSelection(topic.courseModuleTopicId)}
      />
    </View>
  );

  const renderTopics: ListRenderItem<Module> = ({ item: module }) => (
    <View key={module?.courseModuleId}>
      <View style={styles.topicHeader}>
        <TouchableOpacity
          style={styles.topicContainer}
          onPress={() => toggleSubtopicsVisibility(module?.courseModuleId)}
        >
          <SvgIcons.COURSE_LIST_ICON
            height={normalize(10)}
            width={normalize(20)}
            style={
              expandedModuleIds.has(module?.courseModuleId)
                ? styles.selectedIcon
                : styles.listIcon
            }
          />
          <Text style={styles.topicText}>{module?.courseModuleName}</Text>
        </TouchableOpacity>
        <CustomCheckBox
          isChecked={module.topics.every(topic => selectedSubtopics.has(topic.courseModuleTopicId))}
          onPress={() => handleModuleCheckBox(module?.courseModuleId, module.topics)}
        />
      </View>
      
      {expandedModuleIds.has(module?.courseModuleId) && (
        <FlatList
          data={module.topics}
          renderItem={({ item }) => renderSubtopics({ item, module })}
          keyExtractor={topic => topic.courseModuleTopicId}
          style={styles.subTopicList}
        />
      )}
    </View>
  );

  const handleStartPractice = () => {
    const courseModuleIds = new Set<string>();
    const courseModuleTopicIds = Array.from(selectedSubtopics);

    courseDetailsData.forEach(course => {
      course.modules.forEach(module => {
        const moduleSelectedTopics = module.topics.filter(topic =>
          selectedSubtopics.has(topic.courseModuleTopicId)
        );

        if (moduleSelectedTopics.length > 0) {
          courseModuleIds.add(module.courseModuleId);
        }
      });
    });

    const obj = {
      courseModuleIds: Array.from(courseModuleIds),
      courseModuleTopicIds,
    };
    dispatch(getStudentPracticeExamListRequest({ selectedItems: obj }));
  };

  return (
    <SafeAreaView style={styles.conatiner}>
      <AppPlaceholderIcon />
      <Text style={styles.headerText}>{localStrings.mcqs.mcq}</Text>
      <View style={styles.moduleContainer}>
        <Text style={styles.allModulesText}>
          {localStrings.mcqs.allModules}
        </Text>
        <FlatList
          data={courseDetailsData.flatMap((course) => course.modules)}
          renderItem={renderTopics}
          keyExtractor={module => module.courseModuleId}
        />
      </View>
      <CustomButton
        title={localStrings.mcqs.startPractice}
        btnStyle={styles.startBtn}
        onPress={handleStartPractice}
        txtStyle={styles.startTxt}
      />
    </SafeAreaView>
  );
};

export default memo(Mcqs);
