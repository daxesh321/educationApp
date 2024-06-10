import React, {memo} from "react";
import {Text} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const StudentFees = () => {
	return (
		<SafeAreaView style={styles.conatiner}>
			<Text>Mcqs Screen</Text>
		</SafeAreaView>
	);
};
export default memo(StudentFees);