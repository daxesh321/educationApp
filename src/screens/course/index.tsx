import React, {memo} from "react";
import {Text} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const StudentFees = () => {
	return (
		<SafeAreaView style={styles.conatiner}>
			<Text>course</Text>
		</SafeAreaView>
	);
};
export default memo(StudentFees);