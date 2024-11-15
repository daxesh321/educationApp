import React, {memo} from "react";
import {Image, Keyboard, Text, TouchableOpacity, View} from "react-native";
import {normalize} from "@utils/ResponsiveDimension";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import {Asset} from "@assets/images/index";
import {SvgIcons} from "@assets/svg/svgIcons";
import {useFormik} from "formik";
import {
	FORMIK_INITIAL_KEY,
	LOGIN_INITIAL_VALUES,
	LOGIN_VALIDATION_SCHEME
} from "@shared/constant/formikConstants";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import CustomTextInput from "@shared/components/customTextInput";
import WelcomeBack from "@shared/components/welcomeBack";
import {useDispatch} from "react-redux";
import {verifyEmailRequest} from "@redux/appState/auth/slice";
import keyboardAwareFunc from "@shared/components/keyboardAware";
import localStrings from "@shared/localization";

interface LoginProps {}

interface VerifyEmailPasswordRequestObject {
	userEmail: string;
	userPassword: string;
}

const Login: React.FC<LoginProps> = () => {
	const dispatch = useDispatch();

	const formik = useFormik({
		initialValues: LOGIN_INITIAL_VALUES,
		validationSchema: LOGIN_VALIDATION_SCHEME,
		validateOnBlur: true,
		validateOnChange: false,
		onSubmit: () => {
			handleOnSave();
		}
	});
	const {handleChange, values, errors, handleSubmit, handleBlur} = formik;

	const handleOnSave = () => {
		Keyboard.dismiss();
		const reqObj: VerifyEmailPasswordRequestObject = {
			userEmail: values.email,
			userPassword: values.password
		};
		dispatch(verifyEmailRequest(reqObj));
	};

	const valid = values.email.length == 0 || values.password.length == 0;
	return (
		<View style={styles.mainContainer}>
			<View style={styles.appLogoIconContainer}>
				<Image source={Asset.AUTH_BACKGROUND} style={styles.appLogoImage} resizeMode="stretch" />
				<SvgIcons.APP_LOGO
					height={normalize(200)}
					width={normalize(200)}
					style={styles.logo}
				/>
			</View>
			<View style={styles.container}>
				<WelcomeBack />
				<CustomTextInput
					onBlur={handleBlur(FORMIK_INITIAL_KEY.EMAIL)}
					onChangeText={(text) => handleChange(FORMIK_INITIAL_KEY.EMAIL)(text.trim())}
					value={values.email}
					svgIcon={
						<SvgIcons.EMAIL height={normalize(20)} width={normalize(20)} />
					}
					keyboardType="email-address"
					placeholder={localStrings.login.enterYourEmailAddress}
					errorMessage={errors.email}
				/>
				<CustomTextInput
					onBlur={handleBlur(FORMIK_INITIAL_KEY.PASSWORD)}
					isEyeIconVisible
					onChangeText={(text) => handleChange(FORMIK_INITIAL_KEY.PASSWORD)(text.trim())}
					value={values.password}
					svgIcon={
						<SvgIcons.PASSWORD height={normalize(20)} width={normalize(20)} />
					}
					keyboardType="default"
					placeholder={localStrings.login.enterYourPassword}
					errorMessage={errors.password}
				/>
				<TouchableOpacity
					style={styles.forgotContainer}
					onPress={() => NavigatorService.navigate(SCREENS.FORGOT_PASSWORD)}>
					<Text style={styles.forgotTxt}>
						{localStrings.login.forgotPassword}
					</Text>
				</TouchableOpacity>
				<View style={styles.btnContainer}>
					<CustomButton
						title={localStrings.login.login}
						shadow
						txtStyle={styles.loginTxt}
						btnStyle={valid ? styles.loginBtnUnValid : styles.loginBtn}
						disabled={valid}
						onPress={() => handleSubmit()}
					/>
					<View style={styles.orContainer}>
						<Text style={styles.orTxt}>{localStrings.login.or}</Text>
					</View>
					<CustomButton
						title={localStrings.login.loginWithOtp}
						txtStyle={styles.loginOtpTxt}
						btnStyle={styles.loginOtpBtn}
						onPress={() => NavigatorService.navigate(SCREENS.LOGIN_OTP_SCREEN)}
					/>
				</View>
			</View>
		</View>
	);
};

export default memo(keyboardAwareFunc(Login));
