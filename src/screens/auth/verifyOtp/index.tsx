import React, {memo, useEffect, useState} from "react";
import {Image, Keyboard, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {normalize} from "@utils/ResponsiveDimension";
import styles from "./styles";
import CustomButton from "@shared/components/customButton";
import {Asset} from "@assets/images/index";
import {SvgIcons} from "@assets/svg/svgIcons";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import WelcomeBack from "@shared/components/welcomeBack";
import {CodeField, Cursor} from "react-native-confirmation-code-field";
import BackgroundTimer from "react-native-background-timer";
import {OTP_TIME, REG_X} from "@shared/constant/appConfig";
import {useDispatch} from "react-redux";
import {sendOtpRequest, verifyOtpRequest} from "@redux/appState/auth/slice";
import {
	NavigationProp,
	ParamListBase,
	RouteProp
} from "@react-navigation/native";
import {formatNumberToTime} from "@utils/dateManager";
import keyboardAwareFunc from "@shared/components/keyboardAware";
import localStrings from "@shared/localization";

interface VerifyOtpProps {
	navigation: NavigationProp<ParamListBase>;
	route: RouteProp<{params: {mobileNo: string}}, "params">;
}
interface RenderCellProps {
	index: number;
	symbol?: string;
	isFocused: boolean;
}
interface ResendOtpRequestObj {
	mobileNo: string;
}
interface VerifyOtpRequestObject {
	otp: string;
}

const VerifyOtp: React.FC<VerifyOtpProps> = props => {
	const {mobileNo} = props?.route?.params;
	const [otp, setOtp] = useState<string>("");
	const [otpTimer, setOtpTimer] = useState<number>(OTP_TIME.MAXIMUM_OTP_TIME);
	const dispatch = useDispatch();
	const timerOn = false;

	/**
	 * Call the 'startTimer' function when the timerOn value changed
	 */
	useEffect(() => {
		if (timerOn) startTimer();
		else BackgroundTimer.stopBackgroundTimer();
		return () => {
			BackgroundTimer.stopBackgroundTimer();
		};
	}, [timerOn]);

	/**
	 *  Called for stop the timer when otpTimer is 0
	 */
	useEffect(() => {
		if (otpTimer === 0) BackgroundTimer.stopBackgroundTimer();
	}, [otpTimer]);

	/**
	 *  Called the 'startTimer' function when the component mounts
	 */
	useEffect(() => {
		setOtpTimer(OTP_TIME.MAXIMUM_OTP_TIME);
		startTimer();
	}, []);

	/**
	 *  Called once user enter value in Code Field
	 */
	const onChangeOTP = (value: string) => {
		const numericValue = value.replace(REG_X.ACCEPT_NUMERIC, "");
		setOtp(numericValue);
		if (numericValue.length === 4) {
			Keyboard.dismiss();
		}
	};
	/**
	 *  returns the Cell UI for Code Field
	 */
	const renderCell = ({index, symbol, isFocused}: RenderCellProps) => (
		<Text key={index} style={[styles.cell, isFocused && styles.focusCell]}>
			{symbol || (isFocused ? <Cursor /> : null)}
		</Text>
	);
	/**
	 *  Function for run Timer for Otp
	 */
	const startTimer = () => {
		BackgroundTimer.runBackgroundTimer(() => {
			setOtpTimer(secs => (secs > 0 ? secs - 1 : 0));
		}, 1000);
	};
	const resendOtp = () => {
		setOtp("");
		setOtpTimer(OTP_TIME.MAXIMUM_OTP_TIME);
		startTimer();
		const reqObj: ResendOtpRequestObj = {
			mobileNo
		};
		dispatch(sendOtpRequest(reqObj));
	};

	const handleVerifyOtp = () => {
		const reqObj: VerifyOtpRequestObject = {
			otp
		};
		dispatch(verifyOtpRequest(reqObj));
	};

	const renderTimerComponent = () => {
		return (
			<View style={styles.resendOtpContainer}>
				<View style={styles.otpTimerContainer}>
					<Text style={styles.otpTimerTxt}>{formatNumberToTime(otpTimer)}</Text>
				</View>
				<TouchableOpacity
					onPress={resendOtp}
					style={
						otpTimer === 0
							? styles.resendEnableContainer
							: styles.resendDisableContainer
					}
					disabled={otpTimer === 0 ? false : true}>
					<Text style={styles.resendOtpTxt}>
						{localStrings.verifyOtp.dontGetOtpResendOtp}
					</Text>
				</TouchableOpacity>
			</View>
		);
	};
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
			<View style={styles.otpContainer}>
				<WelcomeBack />
				<View style={styles.otpSubContainer}>
					<Text style={styles.otpMessageTxt}>
						{localStrings.verifyOtp.otpMessage}
					</Text>
					<View style={styles.otpTextMessageContainer}>
						<Text style={styles.otpMobileTxt}>{mobileNo}</Text>
						<TouchableOpacity onPress={() => NavigatorService.back()}>
							<Text style={styles.otpChangeTxt}>
								{localStrings.verifyOtp.change}
							</Text>
						</TouchableOpacity>
					</View>
				</View>

				<CodeField
					value={otp}
					onChangeText={val => onChangeOTP(val)}
					cellCount={4}
					rootStyle={styles.codeFieldRoot}
					keyboardType="number-pad"
					textContentType="oneTimeCode"
					renderCell={renderCell}
				/>
				{renderTimerComponent()}

				<View style={styles.btnContainer}>
					<CustomButton
						title={localStrings.verifyOtp.verifyOtp}
						shadow
						txtStyle={styles.loginTxt}
						btnStyle={
							otp.length !== 4 ? styles.loginBtnUnValid : styles.loginBtn
						}
						disabled={otp.length !== 4 ? true : false}
						onPress={() => handleVerifyOtp()}
					/>
					<View style={styles.orContainer}>
						<Text style={styles.orTxt}>{localStrings.verifyOtp.or}</Text>
					</View>
					<CustomButton
						title={localStrings.verifyOtp.loginWithEmail}
						txtStyle={styles.loginOtpTxt}
						btnStyle={styles.loginOtpBtn}
						onPress={() => NavigatorService.navigate(SCREENS.LOGIN_SCREEN)}
					/>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default memo(keyboardAwareFunc(VerifyOtp));
