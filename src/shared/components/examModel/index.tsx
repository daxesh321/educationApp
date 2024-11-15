import React from "react";
import {Modal, Text, TouchableWithoutFeedback, View} from "react-native";
import styles from "./styles";
import CustomButton from "../customButton";
import localStrings from "@shared/localization";

interface Props {
	visible: boolean;
	onClose: () => void;
	onPress: () => void;
}

const ExamModel: React.FC<Props> = ({visible, onPress, onClose}) => {
	return (
		<Modal
			onRequestClose={onClose}
			animationType="slide"
			visible={visible}
			transparent>
			<View style={styles.modalContainer}>
						<View style={styles.modalContent}>
							<Text style={styles.modalTitle}>
								{localStrings.examModule.yourExamIsOver}
							</Text>
							<CustomButton
								onPress={onPress}
								txtStyle={styles.saveButtonText}
								btnStyle={styles.saveButton}
								title={localStrings.examModule.backToDashboard}
							/>
						</View>
				</View>
		</Modal>
	);
};

export default ExamModel;
