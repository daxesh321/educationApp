import React, {memo} from "react";
import {Text} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import localStrings from "@shared/localization";

const Course = () => {
	return (
		<SafeAreaView style={styles.conatiner}>
			<Text>{localStrings.course.course}</Text>
		</SafeAreaView>
	);
};
export default memo(Course);