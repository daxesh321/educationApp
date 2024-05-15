import React, {memo, useEffect, useState} from "react";
import {Image, Keyboard, Text, TouchableOpacity, View} from "react-native";
import {normalize} from "@utils/ResponsiveDimension";
import styles from "./styles";
import {Asset} from "@assets/images/index";
import {SvgIcons} from "@assets/svg/svgIcons";
import NavigatorService from "@navigation/navigationService";
import WelcomeBack from "@shared/components/welcomeBack";
import {CodeField, Cursor} from "react-native-confirmation-code-field";
import BackgroundTimer from "react-native-background-timer";
import {OTP_CELL_COUNT, OTP_TIME, REG_X} from "@shared/constant/appConfig";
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
import {showSnackbar} from "@shared/components/customSnackBar";
import {RootStackParamList} from "@navigation/index";
import CustomButton from "@shared/components/customButton";

interface VerifyOtpProps {
	navigation: NavigationProp<ParamListBase>;
	route: RouteProp<RootStackParamList, "VerifyOtp">;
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
	const isResendEnabled = otpTimer === 0;
	const isValidOtpLength = otp.length !== OTP_CELL_COUNT;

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
		Keyboard.dismiss();
		setOtp("");
		setOtpTimer(OTP_TIME.MAXIMUM_OTP_TIME);
		startTimer();
		const reqObj: ResendOtpRequestObj = {
			mobileNo
		};
		dispatch(sendOtpRequest(reqObj));
		showSnackbar({
			title: localStrings.verifyOtp.newOtpSent,
			type: "success"
		});
	};

	const handleVerifyOtp = () => {
		Keyboard.dismiss();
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
				<View style={styles.resendContainer}>
					<Text style={styles.dontGetOtpTxt}>
						{localStrings.verifyOtp.dontGetOtp}
					</Text>
					<TouchableOpacity
						disabled={isResendEnabled ? false : true}
						onPress={resendOtp}>
						<Text
							style={
								isResendEnabled
									? styles.enableResendOtpTxt
									: styles.disableResendOtpTxt
							}>
							{localStrings.verifyOtp.resendOtp}
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		);
	};
	return (
		<View style={styles.container}>
			<View style={styles.appLogoIconContainer}>
				<Image source={Asset.AUTH_BACKGROUND} style={styles.appLogoImage} resizeMode="stretch" />
				<SvgIcons.APP_LOGO
					height={normalize(200)}
					width={normalize(200)}
					style={styles.logo}
				/>
			</View>
			<View style={styles.otpContainer}>
				<WelcomeBack isSubTitleVisible={false} />
				<View>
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
					cellCount={OTP_CELL_COUNT}
					rootStyle={styles.codeFieldRoot}
					keyboardType="number-pad"
					textContentType="oneTimeCode"
					renderCell={renderCell}
				/>
				{renderTimerComponent()}

				<View style={styles.btnContainer}>
					<CustomButton
						title={localStrings.verifyOtp.verifyOtp}
						txtStyle={styles.loginTxt}
						btnStyle={
							isValidOtpLength ? styles.loginBtnUnValid : styles.loginBtn
						}
						disabled={isValidOtpLength ? true : false}
						onPress={() => handleVerifyOtp()}
					/>
				</View>
			</View>
		</View>
	);
};

export default memo(keyboardAwareFunc(VerifyOtp));
