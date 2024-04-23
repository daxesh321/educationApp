import React from "react";
import NetInfo, {useNetInfo} from "@react-native-community/netinfo";
import {Image, SafeAreaView, Text, TouchableOpacity, View} from "react-native";
import styles from "./styles";
import {Asset} from "@assets/images/index";
import localStrings from "@shared/localization";
interface NetworkCheckInfoProps {
	btnVisible?: boolean;
}

const NetworkCheckInfo: React.FC<NetworkCheckInfoProps> = ({btnVisible}) => {
	const value = useNetInfo();
	return (
		!value?.isConnected && (
			<SafeAreaView style={styles.mainView}>
				<View style={styles.container}>
					<Image source={Asset.NETWORK_SIGNAL} style={styles.img} />
					<Text style={styles.textStyle}>
						{localStrings.networkCheckInfo.whoops}
					</Text>
					<Text style={styles.subTextStyle}>
						{localStrings.networkCheckInfo.noNetworkDescription}
					</Text>
					{btnVisible && (
						<TouchableOpacity
							onPress={() => {
								NetInfo.refresh();
							}}
							activeOpacity={0.7}
							style={styles.btnView}>
							<Text style={styles.btnTxt}>
								{localStrings.networkCheckInfo.tryAgain}
							</Text>
						</TouchableOpacity>
					)}
				</View>
			</SafeAreaView>
		)
	);
};

export default NetworkCheckInfo;
