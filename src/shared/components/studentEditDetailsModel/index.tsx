import React, {useState, useEffect} from "react";
import {
	Alert,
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
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";

interface AcademicDetails {
	degree: string;
	schoolName: string;
	stream: string;
	completionYear: string;
	percentage: string;
}

interface Props {
	visible: boolean;
	academicInfo: AcademicDetails;
	onSave: (academicDetails: AcademicDetails) => void;
	onClose: () => void;
	onPressOutside: () => void;
}

const StudentEditDetailsModel: React.FC<Props> = ({
	visible,
	academicInfo,
	onSave,
	onClose,
	onPressOutside
}) => {
	const [degree, setDegree] = useState(academicInfo.degree);
	const [schoolName, setSchoolName] = useState(academicInfo.schoolName);
	const [stream, setStream] = useState(academicInfo.stream);
	const [completionYear, setCompletionYear] = useState(
		academicInfo.completionYear
	);
	const [percentage, setPercentage] = useState(academicInfo.percentage);

	useEffect(() => {
		if (visible) {
			setDegree(academicInfo.degree);
			setSchoolName(academicInfo.schoolName);
			setStream(academicInfo.stream);
			setCompletionYear(academicInfo.completionYear);
			setPercentage(academicInfo.percentage);
		}
	}, [visible, academicInfo]);

	const handleSave = () => {
		if (!degree || !schoolName || !stream || !completionYear || !percentage) {
			Alert.alert("Error", "Please enter all details");
			return;
		}

		const newAcademicInfo: AcademicDetails = {
			degree,
			schoolName,
			stream,
			completionYear,
			percentage
		};

		onSave(newAcademicInfo);
	};

	return (
		<Modal onRequestClose={onPressOutside} animationType="slide" visible={visible} transparent>
			<TouchableWithoutFeedback onPress={onPressOutside}>
				<View style={styles.modalContainer}>
					<TouchableWithoutFeedback>
						<View style={styles.modalContent}>
							<View style={styles.headerContainer}>
								<Text style={styles.modalTitle}>Edit Acedemic Details</Text>
								<TouchableOpacity onPress={onClose}>
									<SvgIcons.CROSS_ICON
										height={normalize(20)}
										width={normalize(20)}
									/>
								</TouchableOpacity>
							</View>
							<ScrollView contentContainerStyle={styles.scrollContainer}>
								<Text style={styles.titleTxt}>Degree</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Degree"
									onChangeText={text => setDegree(text)}
									value={degree}
								/>
								<Text style={styles.titleTxt}>School Name</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="School Name"
									onChangeText={text => setSchoolName(text)}
									value={schoolName}
								/>
								<Text style={styles.titleTxt}>Stream</Text>

								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Stream"
									onChangeText={text => setStream(text)}
									value={stream}
								/>
								<Text style={styles.titleTxt}>Completion Year</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Completion Year"
									onChangeText={text => setCompletionYear(text)}
									value={completionYear}
								/>
								<Text style={styles.titleTxt}>Percentage</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Percentage"
									onChangeText={text => setPercentage(text)}
									value={percentage}
								/>
								<CustomButton
									onPress={handleSave}
									txtStyle={styles.saveButtonText}
									btnStyle={styles.saveButton}
									title="Save"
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
