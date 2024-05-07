import React, { memo } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const Calender=()=>{
    return(
        <SafeAreaView style={styles.conatiner}>
            <Text>Calender</Text>
        </SafeAreaView>
    )
}
export default memo(Calender)