import React, {memo} from "react";
import {Image, Keyboard, Text, View} from "react-native";
import {normalize} from "@utils/ResponsiveDimension";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import {Asset} from "@assets/images/index";
import {SvgIcons} from "@assets/svg/svgIcons";
import {useFormik} from "formik";
import {
	FORMIK_INITIAL_KEY,
	LOGIN_OTP_INITIAL_VALUES,
	LOGIN_OTP_VALIDATION_SCHEME
} from "@shared/constant/formikConstants";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import CustomTextInput from "@shared/components/customTextInput";
import WelcomeBack from "@shared/components/welcomeBack";
import {useDispatch} from "react-redux";
import {sendOtpRequest} from "@redux/appState/auth/slice";
import keyboardAwareFunc from "@shared/components/keyboardAware";
import localStrings from "@shared/localization";
import { REG_X } from "@shared/constant/appConfig";

interface LoginOtpProps {}
interface SendOtpRequestObject {
	mobileNo: string;
}

const LoginOtp: React.FC<LoginOtpProps> = () => {
	const dispatch = useDispatch();
	const formik = useFormik({
		initialValues: LOGIN_OTP_INITIAL_VALUES,
		validationSchema: LOGIN_OTP_VALIDATION_SCHEME,
		validateOnChange:false,
		onSubmit: () => {
			handleOnSave();
		}
	});
	const {handleChange, values, errors, handleSubmit} = formik;

	const handleOnSave = () => {
		Keyboard.dismiss();
		const reqObj: SendOtpRequestObject = {
			mobileNo: values.mobileNo
		};
		dispatch(sendOtpRequest(reqObj));
	};

	const handleMobileNumberChange = (text: string) => {
		const formattedText = text.replace(REG_X.ACCEPT_NUMERIC, "");
		handleChange(FORMIK_INITIAL_KEY.MOBILE_NO)(formattedText);
		if (formattedText.length === 10) {
			Keyboard.dismiss();
		}
	};

	const valid = values.mobileNo.length == 0;
	return (
		<View style={styles.container}>
			<View style={styles.appLogoIconContainer}>
				<Image resizeMode='stretch' source={Asset.AUTH_BACKGROUND} style={styles.appLogoImage} />
				<SvgIcons.APP_LOGO
					height={normalize(200)}
					width={normalize(200)}
					style={styles.logo}
				/>
			</View>
			<View style={styles.subContainer}>
				<WelcomeBack />
				<CustomTextInput
				 onChangeText={handleMobileNumberChange}
					value={values.mobileNo}
					placeholder={localStrings.loginOtp.enterYourMobileNumber}
					keyboardType="decimal-pad"
					maxLength={10}
					svgIcon={
						<SvgIcons.MOBILE height={normalize(20)} width={normalize(20)} />
					}
					isCountryCode
					errorMessage={errors.mobileNo}
				/>
				<View style={styles.btnContainer}>
					<CustomButton
						title={localStrings.loginOtp.sendOtp}
						shadow
						txtStyle={styles.loginTxt}
						btnStyle={valid ? styles.loginBtnUnValid : styles.loginBtn}
						disabled={valid}
						onPress={() => handleSubmit()}
					/>
					<View style={styles.orContainer}>
						<Text style={styles.orTxt}>{localStrings.loginOtp.or}</Text>
					</View>
					<CustomButton
						title={localStrings.loginOtp.loginWithEmail}
						txtStyle={styles.loginOtpTxt}
						btnStyle={styles.loginOtpBtn}
						onPress={() => NavigatorService.navigate(SCREENS.LOGIN_SCREEN)}
					/>
				</View>
			</View>
		</View>
	);
};

export default memo(keyboardAwareFunc(LoginOtp));
