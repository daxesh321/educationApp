import React, { memo } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const Report=()=>{
    return(
        <SafeAreaView style={styles.conatiner}>
            <Text>Report</Text>
        </SafeAreaView>
    )
}
export default memo(Report)