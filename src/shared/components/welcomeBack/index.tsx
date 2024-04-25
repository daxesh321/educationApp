import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";
import React, {FC} from "react";
import {Text, View} from "react-native";
import styles from "./styles";
import localStrings from "@shared/localization";

interface WelcomeBackProps {
	isSubTitleVisible?: boolean;
}

const WelcomeBack: FC<WelcomeBackProps> = ({
	isSubTitleVisible = true
}: WelcomeBackProps) => {
	return (
		<>
			<View style={styles.mainContainer}>
				<Text style={styles.mainTxt}>
					{localStrings.welcomeBack.welcomeBack}
				</Text>
				<View style={styles.iconContainer}>
					<SvgIcons.HAND height={normalize(25)} width={normalize(25)} />
				</View>
			</View>
			{isSubTitleVisible && (
				<View>
					<Text style={styles.loginInTxt}>
						{localStrings.welcomeBack.loginInToYourAccountBelow}
					</Text>
				</View>
			)}
		</>
	);
};

export default WelcomeBack;
