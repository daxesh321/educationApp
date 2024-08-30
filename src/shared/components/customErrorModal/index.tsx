import React from "react";
import {Image, Modal, Text, TouchableOpacity, View} from "react-native";
import {useDispatch, useSelector} from "react-redux";
import styles from "./style";
import {getRequestHideModal} from "@redux/appState/modalWrapper/slice";
import {RootState} from "@redux/configureStore";
import {Asset} from "@assets/images/index";
import localStrings from "@shared/localization";
import NavigatorService from "@navigation/navigationService";
import { AUTH_ERROR_TYPE, SCREENS } from "@shared/constant";

const CustomErrorModal = () => {
	const {isShowModal, errorData} = useSelector(
		(state: RootState) => state.modalWrapperSlice
	);
	const dispatch = useDispatch();
	const errorMessage = errorData?.message
		? errorData?.message
		: localStrings.errorModel.somethingWentWrong

		const handleOnPress = ()=>{
			switch (errorMessage) {
				case 'Session has expired':
					NavigatorService.reset(SCREENS.LOGIN_OTP_SCREEN);
					dispatch(getRequestHideModal())
					break;
			
				default:
					dispatch(getRequestHideModal())
					break;
			}
		}

		const renderButtonTitle = ()=>{
			switch (errorMessage) {
				case AUTH_ERROR_TYPE.SESSION_HAS_EXPIRED:
					return AUTH_ERROR_TYPE.BACK_TO_LOGIN
				default:
					return localStrings.customErrorModal.okay
			}
		}
		
	return (
		<Modal
			visible={isShowModal}
			statusBarTranslucent={true}
			transparent={true}
			onRequestClose={handleOnPress}>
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
						onPress={handleOnPress}>
						<Text style={styles.okayTextStyle}>
							{renderButtonTitle()}
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</Modal>
	);
};

export default CustomErrorModal;
