import React, {memo} from "react";
import {Image, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {STRINGS} from "@shared/constant/strings";
import {normalize} from "@utils/ResponsiveDimension";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import keyboardAwareFunc from "@shared/components/keyboardAware/styles";
import {Asset} from "@assets/index";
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
		onSubmit: () => {
			handleOnSave();
		}
	});
	const {handleChange, values, errors, handleSubmit} = formik;

	const handleOnSave = () => {
		const reqObj: VerifyEmailPasswordRequestObject = {
			userEmail: values.email,
			userPassword: values.password
		};
		dispatch(verifyEmailRequest(reqObj));
	};

	const valid =
		!formik.isValid || values.email.length == 0 || values.password.length == 0;
	return (
		<SafeAreaView style={styles.safeAreaContainer}>
			<View style={styles.appLogoIconContainer}>
				<Image source={Asset.AUTH_BACKGROUND} style={styles.appLogoImage} />
				<SvgIcons.APP_LOGO
					height={normalize(200)}
					width={normalize(200)}
					style={styles.logo}
				/>
			</View>
			<View style={styles.container}>
				<WelcomeBack />
				<CustomTextInput
					onChangeText={handleChange(FORMIK_INITIAL_KEY.EMAIL)}
					value={values.email}
					svgIcon={
						<SvgIcons.EMAIL height={normalize(20)} width={normalize(20)} />
					}
					keyboardType="email-address"
					placeholder={STRINGS.ENTER_YOUR_EMAIL_ADDRESS}
					errorMessage={errors.email ?? ""}
				/>
				<CustomTextInput
					onChangeText={handleChange(FORMIK_INITIAL_KEY.PASSWORD)}
					value={values.password}
					svgIcon={
						<SvgIcons.PASSWORD height={normalize(20)} width={normalize(20)} />
					}
					keyboardType="default"
					placeholder={STRINGS.ENTER_YOUR_PASSWORD}
					errorMessage={errors.password ?? ""}
					secureTextEntry
				/>
				<TouchableOpacity
					style={styles.forgotContainer}
					onPress={() => NavigatorService.navigate(SCREENS.FORGOT_PASSWORD)}>
					<Text style={styles.forgotTxt}>{STRINGS.FORGET_PASSWORD}</Text>
				</TouchableOpacity>
				<View style={styles.btnContainer}>
					<CustomButton
						title={STRINGS.LOGIN}
						shadow
						txtStyle={styles.loginTxt}
						btnStyle={valid ? styles.loginBtnUnValid : styles.loginBtn}
						disabled={valid}
						onPress={() => handleSubmit()}
					/>
					<View style={styles.orContainer}>
						<Text style={styles.orTxt}>{STRINGS.OR}</Text>
					</View>
					<CustomButton
						title={STRINGS.LOGIN_WITH_OTP}
						txtStyle={styles.loginOtpTxt}
						btnStyle={styles.loginOtpBtn}
						onPress={() => NavigatorService.navigate(SCREENS.LOGIN_OTP_SCREEN)}
					/>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default memo(keyboardAwareFunc(Login));
