import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
import CustomButton from "../customButton";
import styles from "./styles";
import keyboardAwareFunc from "../keyboardAware";
import CustomTextInput from "../customTextInput";
import { SvgIcons } from "@assets/svg/svgIcons";
import { normalize } from "@utils/ResponsiveDimension";
import localStrings from "@shared/localization";

interface AcademicInfo {
  studentAcademicId?: string;
  degree: string;
  institution: string;
  stream: string;
  completionYear: string;
  percentage: string;
}

interface AcademicDetails {
  studentAcademicId?: string;
  degree: string;
  institution: string;
  stream: string;
  completionYear: string;
  percentage: string;
}

interface Props {
  visible: boolean;
  academicInfo: AcademicInfo;
  onSave: (academicDetails: AcademicDetails) => void;
  onClose: () => void;
  onPressOutside: () => void;
  title: string;
}

const StudentEditDetailsModel: React.FC<Props> = ({
  visible,
  academicInfo,
  onSave,
  onClose,
  onPressOutside,
  title
}) => {
  const [degree, setDegree] = useState(academicInfo.degree);
  const [institution, setInstitutionName] = useState(academicInfo.institution);
  const [stream, setStream] = useState(academicInfo.stream);
  const [completionYear, setCompletionYear] = useState(academicInfo.completionYear);
  const [percentage, setPercentage] = useState(academicInfo.percentage);

  const handleSave = () => {
    const obj: AcademicDetails = {
      degree,
      institution,
      stream,
      completionYear,
      percentage,
      studentAcademicId: academicInfo.studentAcademicId
    };
    onSave(obj);
  };

  return (
    <Modal
      onRequestClose={onPressOutside}
      animationType="slide"
      visible={visible}
      transparent
    >
      <TouchableWithoutFeedback onPress={onPressOutside}>
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              <View style={styles.headerContainer}>
                <Text style={styles.modalTitle}>{title}</Text>
                <TouchableOpacity onPress={onClose}>
                  <SvgIcons.CROSS_ICON
                    height={normalize(20)}
                    width={normalize(20)}
                  />
                </TouchableOpacity>
              </View>
              <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text style={styles.titleTxt}>
                  {localStrings.studentEditDetailsModel.degree}
                </Text>
                <CustomTextInput
                  inputContainer={styles.textInputContainer}
                  textInputContainer={styles.textInputContainer}
                  inputMainContainerStyle={styles.inputContainer}
                  placeholder={localStrings.studentEditDetailsModel.degree}
                  onChangeText={text => setDegree(text)}
                  value={degree}
                />
                <Text style={styles.titleTxt}>
                  {localStrings.studentEditDetailsModel.schoolName}
                </Text>
                <CustomTextInput
                  inputContainer={styles.textInputContainer}
                  textInputContainer={styles.textInputContainer}
                  inputMainContainerStyle={styles.inputContainer}
                  placeholder={localStrings.studentEditDetailsModel.schoolName}
                  onChangeText={text => setInstitutionName(text)}
                  value={institution}
                />
                <Text style={styles.titleTxt}>
                  {localStrings.studentEditDetailsModel.stream}
                </Text>

                <CustomTextInput
                  inputContainer={styles.textInputContainer}
                  textInputContainer={styles.textInputContainer}
                  inputMainContainerStyle={styles.inputContainer}
                  placeholder={localStrings.studentEditDetailsModel.stream}
                  onChangeText={text => setStream(text)}
                  value={stream}
                />
                <Text style={styles.titleTxt}>
                  {localStrings.studentEditDetailsModel.completionYear}
                </Text>
                <CustomTextInput
                  inputContainer={styles.textInputContainer}
                  textInputContainer={styles.textInputContainer}
                  inputMainContainerStyle={styles.inputContainer}
                  placeholder={
                    localStrings.studentEditDetailsModel.completionYear
                  }
                  onChangeText={text => setCompletionYear(text)}
                  value={completionYear}
                />
                <Text style={styles.titleTxt}>
                  {localStrings.studentEditDetailsModel.percentage}
                </Text>
                <CustomTextInput
                  inputContainer={styles.textInputContainer}
                  textInputContainer={styles.textInputContainer}
                  inputMainContainerStyle={styles.inputContainer}
                  placeholder={localStrings.studentEditDetailsModel.percentage}
                  onChangeText={text => setPercentage(text)}
                  value={percentage}
                />
                <CustomButton
                  onPress={handleSave}
                  txtStyle={styles.saveButtonText}
                  btnStyle={styles.saveButton}
                  title={localStrings.studentEditDetailsModel.save}
                />
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default keyboardAwareFunc(StudentEditDetailsModel);
