import React, {memo} from "react";
import {Image, Keyboard, Text, View} from "react-native";
import {normalize} from "@utils/ResponsiveDimension";
import CustomButton from "@shared/components/customButton";
import {Asset} from "@assets/images/index";
import {SvgIcons} from "@assets/svg/svgIcons";
import {useFormik} from "formik";
import {
	FORGOT_PASSWORD_INITIAL_VALUES,
	FORGOT_PASSWORD_VALIDATION_SCHEME,
	FORMIK_INITIAL_KEY
} from "@shared/constant/formikConstants";
import NavigatorService from "@navigation/navigationService";
import styles from "./styles";
import CustomTextInput from "@shared/components/customTextInput";
import {useDispatch} from "react-redux";
import {forgotPasswordRequest} from "@redux/appState/auth/slice";
import keyboardAwareFunc from "@shared/components/keyboardAware";
import localStrings from "@shared/localization";
interface ForgotPasswordProps {}
interface ForgotPasswordRequestObject {
	email: string;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = () => {
	const dispatch = useDispatch();
	const formik = useFormik({
		initialValues: FORGOT_PASSWORD_INITIAL_VALUES,
		validationSchema: FORGOT_PASSWORD_VALIDATION_SCHEME,
		validateOnChange: false,
		onSubmit: () => {
			handleOnSend();
		}
	});
	const {handleChange, values, errors, handleSubmit} = formik;

	const handleOnSend = () => {
		Keyboard.dismiss();
		const reqObj: ForgotPasswordRequestObject = {
			email: values.email
		};
		dispatch(forgotPasswordRequest(reqObj));
	};

	const valid = values.email.length == 0;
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
				<View style={styles.forgotMainContainer}>
					<View style={styles.forgotContainer}>
						<Text style={styles.forgotTxt}>
							{localStrings.forgotPassword.forgotPassword}
						</Text>
					</View>
					<View style={styles.forgotContainer}>
						<Text style={styles.forgotDescriptionTxt}>
							{localStrings.forgotPassword.forgotPasswordDescription}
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
					placeholder={localStrings.forgotPassword.enterYourEmailAddress}
					errorMessage={errors.email}
				/>
				<View style={styles.btnContainer}>
					<CustomButton
						title={localStrings.forgotPassword.send}
						shadow
						txtStyle={styles.sendTxt}
						btnStyle={valid ? styles.sendBtnUnValid : styles.sendBtn}
						disabled={valid}
						onPress={() => handleSubmit()}
					/>
					<View style={styles.orContainer}>
						<Text style={styles.orTxt}>{localStrings.forgotPassword.or}</Text>
					</View>
					<CustomButton
						title={localStrings.forgotPassword.backToLoginIn}
						txtStyle={styles.backToLoginTxt}
						btnStyle={styles.backToLoginBtn}
						onPress={() => NavigatorService.back()}
					/>
				</View>
			</View>
		</View>
	);
};

export default memo(keyboardAwareFunc(ForgotPassword));
