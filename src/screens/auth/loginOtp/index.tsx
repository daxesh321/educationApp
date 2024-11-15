import React, { memo } from "react";
import { Image, Keyboard, Text, View } from "react-native";
import { normalize } from "@utils/ResponsiveDimension";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import { Asset } from "@assets/images/index";
import { SvgIcons } from "@assets/svg/svgIcons";
import { useFormik } from "formik";
import {
  FORMIK_INITIAL_KEY,
  LOGIN_OTP_INITIAL_VALUES,
  LOGIN_OTP_VALIDATION_SCHEME
} from "@shared/constant/formikConstants";
import NavigatorService from "@navigation/navigationService";
import { SCREENS } from "@shared/constant";
import CustomTextInput from "@shared/components/customTextInput";
import WelcomeBack from "@shared/components/welcomeBack";
import { useDispatch } from "react-redux";
import { sendOtpRequest } from "@redux/appState/auth/slice";
import keyboardAwareFunc from "@shared/components/keyboardAware";
import localStrings from "@shared/localization";
import { REG_X } from "@shared/constant/appConfig";

interface LoginOtpProps {}
interface SendOtpRequestObject {
  emailId: string;
}

const LoginOtp: React.FC<LoginOtpProps> = () => {
  const dispatch = useDispatch();
  const formik = useFormik({
    initialValues: LOGIN_OTP_INITIAL_VALUES,
    validationSchema: LOGIN_OTP_VALIDATION_SCHEME,
    validateOnChange: false,
    onSubmit: () => {
      handleOnSave();
    }
  });
  const { handleChange, values, errors, handleSubmit } = formik;

  const handleOnSave = () => {
    Keyboard.dismiss();
    const reqObj: SendOtpRequestObject = {
        emailId: values.email // Change 'email' to 'emailId'
    };    
    dispatch(sendOtpRequest(reqObj)); // Make sure the dispatched action matches the payload structure
};

  const handleEmailChange = (text: string) => {
    handleChange(FORMIK_INITIAL_KEY.EMAIL)(text);
    if (REG_X.EMAIL.test(text)) {
      Keyboard.dismiss();
    }
  };

  const valid = values.email.length === 0;
  return (
    <View style={styles.container}>
      <View style={styles.appLogoIconContainer}>
        <Image resizeMode="stretch" source={Asset.AUTH_BACKGROUND} style={styles.appLogoImage} />
        <SvgIcons.APP_LOGO height={normalize(200)} width={normalize(200)} style={styles.logo} />
      </View>
      <View style={styles.subContainer}>
        <WelcomeBack />
        <CustomTextInput
          onChangeText={handleEmailChange}
          value={values.email}
          placeholder={localStrings.loginOtp.enterYourEmailAddress}
          keyboardType="email-address"
          maxLength={50}
          svgIcon={<SvgIcons.EMAIL height={normalize(20)} width={normalize(20)} />}
          errorMessage={errors.email}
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
            title={localStrings.loginOtp.loginWithEmailPassword}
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
