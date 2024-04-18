import React, {memo} from "react";
import {Image, Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {STRINGS} from "@shared/constant/strings";
import {normalize} from "@utils/ResponsiveDimension";
import CustomButton from "@shared/components/customButton";
import keyboardAwareFunc from "@shared/components/keyboardAware/styles";
import {Asset} from "@assets/index";
import {SvgIcons} from "@assets/svg/svgIcons";
import {useFormik} from "formik";
import {
	FORGOT_PASSWORD_INITIAL_VALUES,
	FORGOT_PASSWORD_VALIDATION_SCHEME,
	FORMIK_INITIAL_KEY
} from "@shared/constant/formikConstants";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import styles from "./styles";
import CustomTextInput from "@shared/components/customTextInput";
import {useDispatch} from "react-redux";
import {forgotPasswordRequest} from "@redux/appState/auth/slice";
interface ForgotPasswordProps {}

const ForgotPassword: React.FC<ForgotPasswordProps> = () => {
	const dispatch = useDispatch();
	const formik = useFormik({
		initialValues: FORGOT_PASSWORD_INITIAL_VALUES,
		validationSchema: FORGOT_PASSWORD_VALIDATION_SCHEME,
		onSubmit: () => {
			handleOnSend();
		}
	});
	const {handleChange, values, errors, handleSubmit} = formik;

	const handleOnSend = () => {
		const reqObj: any = {
			email: values.email
		};
		dispatch(forgotPasswordRequest(reqObj));
		NavigatorService.navigate(SCREENS.HOME_SCREEN);
	};

	const valid = !formik.isValid || values.email.length == 0;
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
				<View style={styles.forgotMainContainer}>
					<SvgIcons.LOCK height={normalize(100)} width={normalize(100)} />
					<View style={styles.forgotContainer}>
						<Text style={styles.forgotTxt}>
							{STRINGS.EMAIL_FORGET_PASSWORD}
						</Text>
					</View>
					<View style={styles.forgotContainer}>
						<Text style={styles.forgotDescriptionTxt}>
							{STRINGS.FORGOT_PASSWORD_DESCRIPTION}
						</Text>
					</View>
				</View>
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
				<View style={styles.btnContainer}>
					<CustomButton
						title={STRINGS.SEND}
						shadow
						txtStyle={styles.sendTxt}
						btnStyle={valid ? styles.sendBtnUnValid : styles.sendBtn}
						disabled={valid}
						onPress={() => handleSubmit()}
					/>
					<View style={styles.orContainer}>
						<Text style={styles.orTxt}>{STRINGS.OR}</Text>
					</View>
					<CustomButton
						title={STRINGS.BACK_TO_LOGIN}
						txtStyle={styles.backToLoginTxt}
						btnStyle={styles.backToLoginBtn}
						onPress={() => NavigatorService.back()}
					/>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default memo(keyboardAwareFunc(ForgotPassword));
