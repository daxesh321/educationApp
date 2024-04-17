import {SvgIcons} from "@assets/svg/svgIcons";
import {STRINGS} from "@shared/constant/strings";
import {normalize} from "@utils/ResponsiveDimension";
import React, {FC} from "react";
import {Text, View} from "react-native";
import styles from "./styles";

interface WelcomeBackProps {}

const WelcomeBack: FC<WelcomeBackProps> = () => {
	return (
		<>
			<View style={styles.mainContainer}>
				<Text style={styles.mainTxt}>{STRINGS.WELCOME_BACK}</Text>
				<View style={styles.iconContainer}>
					<SvgIcons.HAND height={normalize(25)} width={normalize(25)} />
				</View>
			</View>
			<View>
				<Text style={styles.loginInTxt}>
					{STRINGS.LOGIN_IN_YOUR_ACCOUNT_BELOW}
				</Text>
			</View>
		</>
	);
};

export default WelcomeBack;
