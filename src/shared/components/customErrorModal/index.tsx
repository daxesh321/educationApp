import React from "react";
import {Image, Modal, Text, TouchableOpacity, View} from "react-native";
import {useDispatch, useSelector} from "react-redux";
import styles from "./style";
import {getRequestHideModal} from "@redux/appState/modalWrapper/slice";
import {RootState} from "@redux/configureStore";
import {Asset} from "@assets/images/index";
import localStrings from "@shared/localization";

const CustomErrorModal = () => {
	const {isShowModal, errorData} = useSelector(
		(state: RootState) => state.modalWrapperSlice
	);
	const dispatch = useDispatch();
	const errorMessage = errorData?.message
		? errorData?.message
		: localStrings.errorModel.somethingWentWrong
	return (
		<Modal
			visible={isShowModal}
			statusBarTranslucent={true}
			transparent={true}
			onRequestClose={() => dispatch(getRequestHideModal())}>
			<View style={styles.container}>
				<View style={styles.innerContainer}>
					<View style={styles.circle}>
						<Image
							resizeMode="contain"
							source={Asset.ERROR_OUTLINE}
							style={styles.failureIcon}
						/>
					</View>
					<Text style={styles.messageTextStyle}>
						{localStrings.customErrorModal.failureMessage}
					</Text>
					<Text style={styles.contentTextStyle}>{errorMessage}</Text>
					<TouchableOpacity
						style={styles.okayButtonStyle}
						onPress={() => dispatch(getRequestHideModal())}>
						<Text style={styles.okayTextStyle}>
							{localStrings.customErrorModal.okay}
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</Modal>
	);
};

export default CustomErrorModal;
