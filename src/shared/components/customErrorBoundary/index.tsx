import React, {ReactNode} from "react";
import {Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import RNRestart from "react-native-restart";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {Asset} from "@assets/images/index";
import localStrings from "@shared/localization";

interface Props {
	children: ReactNode;
}

interface State {
	hasError: boolean;
}

class CustomErrorBoundary extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);
		this.state = {hasError: false};
	}

	static getDerivedStateFromError(): State {
		return {hasError: true};
	}

	handleRestart() {
		RNRestart.restart();
	}
	render() {
		if (this.state.hasError) {
			return (
				<SafeAreaView style={styles.container}>
					<ScrollView>
						<View style={styles.errorHeaderContainer}>
							<Image source={Asset.WARNING} style={styles.warningImage} />
							<Text style={styles.errorTitle}>
								{localStrings.customErrorBoundary.somethingWentWrong}
							</Text>
						</View>
						<View>
							<Text style={styles.footerDescription}>
								{
									localStrings.customErrorBoundary
										.ourApologiesForTheInconvenience
								}
							</Text>
							<Text style={styles.footerDescription}>
								{localStrings.customErrorBoundary.contactOurSupportTeam}
							</Text>
							<Text style={styles.footerDescription}>
								{localStrings.customErrorBoundary.encounteredIssue}
							</Text>
							<TouchableOpacity
								activeOpacity={0.8}
								onPress={() => this.handleRestart()}
								style={styles.retryContainer}>
								<Text style={styles.tryAgainTxt}>
									{localStrings.customErrorBoundary.tryAgain}
								</Text>
							</TouchableOpacity>
						</View>
					</ScrollView>
				</SafeAreaView>
			);
		}

		return this.props.children;
	}
}

export default CustomErrorBoundary;
