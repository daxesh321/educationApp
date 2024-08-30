import React from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import DatePicker from "react-native-date-picker";

interface CalenderDemoProps  {
    isDatePickerVisible: boolean;
    onPress: () => void;
    date: Date;
    onDateChange: (date: Date) => void;
};

const CalenderComponet: React.FC<CalenderDemoProps> = ({
    isDatePickerVisible,
    onPress,
    date,
    onDateChange
}) => {
    return (
        <Modal
            visible={isDatePickerVisible}
            transparent={true}
            animationType="slide"
        >
            <View style={styles.container}>
                <View style={styles.modelContainer}>
                    <TouchableOpacity onPress={onPress}>
                        <Text style={styles.doneTxt}>Done</Text>
                    </TouchableOpacity>
                    <DatePicker
                        date={date}
                        onDateChange={onDateChange}
                        mode="date"
                        theme="light"
                    />
                </View>
            </View>
        </Modal>
    );
};

export default CalenderComponet;
