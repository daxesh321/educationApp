import React from "react";
import {Image, Modal, Text, TouchableOpacity, View} from "react-native";
import {useDispatch, useSelector} from "react-redux";
import styles from "./style";
import {STRINGS} from "@shared/constant/strings";
import {getRequestHideModal} from "@redux/appState/modalWrapper/slice";
import {RootState} from "@redux/configureStore";

const CustomErrorModal = () => {
	const {isShowModal, errorData} = useSelector(
		(state: RootState) => state.modalWrapperSlice
	);
	const dispatch = useDispatch();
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
							source={require("./error_outline.png")}
							style={styles.failureIcon}
						/>
					</View>
					<Text style={styles.messageTextStyle}>{STRINGS.FAILURE_MESSAGE}</Text>
					<Text style={styles.contentTextStyle}>{errorData?.message}</Text>
					<TouchableOpacity
						style={styles.okayButtonStyle}
						onPress={() => dispatch(getRequestHideModal())}>
						<Text style={styles.okayTextStyle}>{STRINGS.OKAY}</Text>
					</TouchableOpacity>
				</View>
			</View>
		</Modal>
	);
};

export default CustomErrorModal;
