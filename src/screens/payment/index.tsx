import React, {memo} from "react";
import {Text} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const Payment = () => {
	return (
		<SafeAreaView style={styles.conatiner}>
			<Text>Payment</Text>
		</SafeAreaView>
	);
};
export default memo(Payment);
