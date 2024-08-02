import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { normalize } from "@utils/ResponsiveDimension";
import { SvgIcons } from "@assets/svg/svgIcons";
import NavigatorService from "@navigation/navigationService";
import { useDispatch, useSelector } from "react-redux";
import { getStudentCourseDetailsRequest } from "@redux/appState/student/slice";
import { RootState } from "@redux/configureStore";
import styles from "./styles";
import { BASE_URL, REG_X } from "@shared/constant/appConfig";
import { SCREENS } from "@shared/constant";
import Video from "react-native-video";
import localStrings from "@shared/localization";
import { CourseDetailsData, ExpandedModules, ExpandedTopics } from "./inteface";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import { formatDuration } from "@utils/index";
import { useFocusEffect } from "@react-navigation/native";

const CourseDetails = () => {
  const dispatch = useDispatch();
  const [expandedTopics, setExpandedTopics] = useState<ExpandedTopics>({});
  const [expandedModules, setExpandedModules] = useState<ExpandedModules>({});

  useFocusEffect(
    useCallback(() => {
      dispatch(getStudentCourseDetailsRequest());
    }, [dispatch])
  );

  const courseDetailsData = useSelector(
    (state: RootState) => state?.studentSlice?.studentCourseDetailsData?.result
  );

  useEffect(() => {
    if (courseDetailsData?.length > 0) {
      const firstModuleId = courseDetailsData[0]?.modules[0]?.courseModuleId;
      if (firstModuleId) {
        setExpandedModules(prev => ({
          ...prev,
          [firstModuleId]: true,
        }));
        
        const firstModuleTopics = courseDetailsData[0]?.modules[0]?.topics || [];
        const updatedExpandedTopics = firstModuleTopics.reduce((acc, topic) => {
          acc[topic.courseModuleTopicId] = true;
          return acc;
        }, {} as ExpandedTopics);

        setExpandedTopics(prev => ({
          ...prev,
          ...updatedExpandedTopics,
        }));
      }
    }
  }, [courseDetailsData]);

  const toggleTopicVisibility = (topicId: string) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  };

  const toggleModuleVisibility = (moduleId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const updatedBaseUrl = BASE_URL?.replace("api/", "");
  const renderItem = ({ item }: { item: CourseDetailsData }) => {
    return (
      <>
        {item.modules.map(module => (
          <View key={module?.courseModuleId}>
            <View style={styles.mainTopicContainer}>
              <Text style={styles.mainTopicTxt}>{module?.courseModuleName}</Text>
              <TouchableOpacity
                onPress={() => toggleModuleVisibility(module?.courseModuleId)}
                style={styles.mainExapandTopicContainer}>
                <SvgIcons.LINE_ICON
                  height={normalize(3)}
                  width={normalize(26)}
                />
              </TouchableOpacity>
            </View>
            {expandedModules[module?.courseModuleId] && (
              <>
                <View style={styles.topicCountDetailsContainer}>
                  {module?.topicCount > 0 && (
                    <>
                      <Text style={styles.moduleTopicTiminingTxt}>
                        {`${module?.topicCount} ${
                          module?.topicCount === 1
                            ? localStrings.courseDetails.topic
                            : localStrings.courseDetails.topics
                        }`}
                      </Text>
                      {(module?.videoCount > 0 || module?.documentCount > 0) && (
                        <View style={styles.roundContainer} />
                      )}
                    </>
                  )}

                  {module?.videoCount > 0 && (
                    <>
                      <Text style={styles.moduleTopicTiminingTxt}>
                        {`${module?.videoCount} ${
                          module?.videoCount === 1
                            ? localStrings.courseDetails.video
                            : localStrings.courseDetails.videos
                        }`}
                      </Text>
                      {module?.documentCount > 0 && (
                        <View style={styles.roundContainer} />
                      )}
                    </>
                  )}

                  {module?.documentCount > 0 && (
                    <Text style={styles.moduleTopicTiminingTxt}>
                      {module?.documentCount} {localStrings.courseDetails.pdf}
                    </Text>
                  )}
                </View>

                {module?.topics?.length - 1 && (
                  <View style={styles.listSepretorContainer} />
                )}
                {module?.topics?.map(topic => {
                  const pdfDocuments = topic?.courseDocumentUrls?.filter(doc =>
                    doc?.url?.endsWith(".pdf")
                  );

                  const isExpanded =
                    expandedTopics[topic?.courseModuleTopicId] || false;
                  return (
                    <View key={topic?.courseModuleTopicId}>
                      <View style={styles?.topicmaterialContainer}>
                        <View style={styles.topicNameContainer}>
                          <Text style={styles.topicNameTxt}>
                            {topic?.courseModuleTopicName}
                          </Text>
                          <View style={styles.topicmaterialsubContainer}>
                            {topic?.courseVideoUrls?.length > 0 && (
                              <>
                                <Text style={styles.topicMaterialTxt}>
                                  {`${topic?.courseVideoUrls?.length} ${
                                    topic?.courseVideoUrls?.length === 1
                                      ? localStrings.courseDetails.video
                                      : localStrings.courseDetails.videos
                                  }`}
                                </Text>
                                {topic?.courseVideoUrls?.length > 0 &&
                                  pdfDocuments?.length > 0 && (
                                    <View style={styles.roundContainer} />
                                  )}
                              </>
                            )}

                            {pdfDocuments?.length > 0 && (
                              <Text style={styles.topicMaterialTxt}>
                                {`${pdfDocuments?.length} ${localStrings.courseDetails.pdf}`}
                              </Text>
                            )}
                          </View>
                        </View>
                        {(pdfDocuments?.length > 0 ||
                          topic?.courseVideoUrls?.length > 0) && (
                          <TouchableOpacity
                            onPress={() =>
                              toggleTopicVisibility(topic?.courseModuleTopicId)
                            }
                            style={styles.listIconContainer}>
                            <SvgIcons.COURSE_LIST_ICON
                              height={normalize(10)}
                              width={normalize(20)}
                              style={
                                isExpanded
                                  ? styles.downIconConatiner
                                  : styles.upIconContainer
                              }
                            />
                          </TouchableOpacity>
                        )}
                      </View>

                      {isExpanded && (
                        <View style={styles.detailsMainContainer}>
                          {topic?.courseVideoUrls?.map((video, index) => {
                            const videoName = video?.url?.replace(
                              REG_X.REG_X_REMOVE_PDF_EXTENSTION,
                              ""
                            );
                            const duration = formatDuration(video.duration);
                            const videoUrl = `${updatedBaseUrl}uploads/${video?.originalUrl}`;

                            return (
                              <React.Fragment key={index}>
                                <View style={styles.topicMainContainer}>
                                  <View style={styles.topicContainer}>
                                    <View style={styles.topicDetailsContainer}>
                                      <View
                                        style={styles.topicDetailsSubContainer}>
                                        <SvgIcons.VIDEO_ICON
                                          height={normalize(21)}
                                          width={normalize(21)}
                                        />
                                        <Text
                                          style={styles.moduleTopicNameTxt}
                                          numberOfLines={1}>
                                          {videoName}
                                        </Text>
                                      </View>
                                      <Text
                                        style={styles.moduleTopicTiminingTxt}>
                                        {duration}
                                      </Text>
                                    </View>
                                  </View>
                                  <View>
                                    <View style={styles.videoMainContainer}>
                                      {!video?.isExpired && video?.shortId ? (
                                        <View style={styles.videoContainer}>
                                          <SvgIcons.LOCK_OPEN_ICON
                                            height={normalize(14)}
                                            width={normalize(16)}
                                          />
                                          <Text style={styles.videoTxt}>
                                            {
                                              localStrings.courseDetails
                                                .unlockedFor48Hours
                                            }
                                          </Text>
                                        </View>
                                      ) : (
                                        <View style={styles.videoContainer}>
                                          <SvgIcons.LockIcon
                                            height={normalize(14)}
                                            width={normalize(16)}
                                          />
                                          <Text style={styles.videoTxt}>
                                            {
                                              localStrings.courseDetails
                                                .videoIsExpired
                                            }
                                          </Text>
                                        </View>
                                      )}
                                    </View>
                                  </View>
                                </View>
                                <View style={styles.videoDisplayContainer}>
                                  {!video?.isExpired && video?.shortId ? (
                                    <View
                                      style={styles.videoDisplaysubContainer}>
                                      <Video
                                        source={{ uri: videoUrl }}
                                        style={styles.videoViewContainer}
                                        paused
                                      />
                                      <TouchableOpacity
                                        style={styles.topicVideoConatiner}
                                        onPress={() =>
                                          NavigatorService.navigate(
                                            SCREENS.TOPIC_VIDEO,
                                            {
                                              shortId: video.shortId,
                                              videoUrl: videoUrl
                                            }
                                          )
                                        }>
                                        <SvgIcons.PLAY_ICON
                                          height={normalize(20)}
                                          width={normalize(20)}
                                        />
                                      </TouchableOpacity>
                                    </View>
                                  ) : (
                                    <View style={styles.videoExpireContainer}>
                                      <SvgIcons.LockIcon
                                        height={normalize(40)}
                                        width={normalize(40)}
                                      />
                                    </View>
                                  )}
                                </View>
                              </React.Fragment>
                            );
                          })}
                          {topic?.courseDocumentUrls?.map((document, index) => {
                            const encodedPath = encodeURIComponent(
                              document.originalPath
                            );
                            const pdfName = document?.url;
                            const PDF_URL = `${updatedBaseUrl}uploads/${encodedPath}`;
                            const documentName = document?.url?.replace(
                              REG_X.REG_X_REMOVE_PDF_EXTENSTION,
                              ""
                            );
                            return (
                              <View
                                style={styles.topicMainContainer}
                                key={index}>
                                <TouchableOpacity
                                  style={styles.topicContainer}
                                  onPress={() =>
                                    NavigatorService.navigate(
                                      SCREENS.DOCUMENT_OPEN,
                                      { pdfUrl: PDF_URL, docName: documentName }
                                    )
                                  }>
                                  {pdfName.endsWith(".pdf") && (
                                    <View style={styles.videoDisplayContainer}>
                                      <View
                                        style={styles.pdfDispalaySubContainer}>
                                        <SvgIcons.PDF_ICON
                                          height={normalize(21)}
                                          width={normalize(21)}
                                        />
                                        <Text
                                          style={styles.moduleTopicNameTxt}
                                          numberOfLines={1}>
                                          {documentName}
                                        </Text>
                                      </View>
                                      <Text
                                        style={styles.moduleTopicTiminingTxt}>
                                        {`${document?.pages} ${localStrings.courseDetails.pages}`}
                                      </Text>
                                    </View>
                                  )}
                                </TouchableOpacity>
                              </View>
                            );
                          })}
                        </View>
                      )}
                      {topic?.courseModuleTopicName?.length - 1 && (
                        <View style={styles.listSepretorContainer} />
                      )}
                    </View>
                  );
                })}
              </>
            )}
          </View>
        ))}
      </>
    );
  };

  return (
    <SafeAreaView style={styles.safeAreaContiner}>
      <AppPlaceholderIcon />
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backIconContainer}
          onPress={() => NavigatorService.back()}>
          <SvgIcons.BACK_ICON height={normalize(20)} width={normalize(20)} />
        </TouchableOpacity>

        <Text style={styles.headerTxt}>{localStrings.course.myCourse}</Text>
      </View>

      <View style={styles.courseDetailsMainContiner}>
        <Text style={styles.contentTxt}>
          {localStrings.courseDetails.courseContent}
        </Text>
        <FlatList
          data={courseDetailsData}
          renderItem={renderItem}
          keyExtractor={item => item.studentCourseId}
        />
      </View>
    </SafeAreaView>
  );
};

export default CourseDetails;
