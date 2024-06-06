import React, { memo, useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import { SvgIcons } from "@assets/svg/svgIcons";
import DropDownComponet from "@shared/components/dropDownComponent";
import { useDispatch } from "react-redux";
import { getFacultyAttendanceListRequest } from "@redux/appState/faculty/slice";

const Attendance = () => {
  const [value, setValue] = useState(null);
  const dispatch = useDispatch();

  const data = [
    { label: "Item 1", value: "1" },
    { label: "Item 2", value: "2" },
    { label: "Item 3", value: "3" },
    { label: "Item 4", value: "4" },
    { label: "Item 5", value: "5" },
    { label: "Item 6", value: "6" },
    { label: "Item 7", value: "7" },
    { label: "Item 8", value: "8" },
  ];

  const attendanceData = [
    { id: "1", name: "Charlie Dokidis" },
    { id: "2", name: "John Doe" },
    { id: "3", name: "Jane Smith" },
    { id: "4", name: "Alex Johnson" },
  ];

  const initialAttendanceStatus = attendanceData.reduce((acc, item) => {
    acc[item.id] = "right";
    return acc;
  }, {});

  const [attendanceStatus, setAttendanceStatus] = useState(initialAttendanceStatus);
  const [presentArray, setPresentArray] = useState(attendanceData.map(item => item.id));
  const [absentArray, setAbsentArray] = useState([]);

  useEffect(() => {
    dispatch(getFacultyAttendanceListRequest());
  }, [dispatch]);

  const handleSelectRight = (id) => {
    setAttendanceStatus((prevState) => ({
      ...prevState,
      [id]: "right",
    }));

    setPresentArray((prev) => [...prev, id]);
    setAbsentArray((prev) => prev.filter(itemId => itemId !== id));
  };

  const handleSelectWrong = (id) => {
    setAttendanceStatus((prevState) => ({
      ...prevState,
      [id]: "wrong",
    }));

    setAbsentArray((prev) => [...prev, id]);
    setPresentArray((prev) => prev.filter(itemId => itemId !== id));
  };

  const renderItem = ({ item }) => {
    const isRightSelected = attendanceStatus[item.id] === "right";
    const isWrongSelected = attendanceStatus[item.id] === "wrong";

    return (
      <View style={styles.attendanceaContainer}>
        <View>
          <Text style={styles.nameTxt}>{item.name}</Text>
        </View>
        <View style={styles.attendanceIconContainer}>
          <TouchableOpacity
            style={{ marginRight: 10, opacity: isRightSelected ? 1 : 0.3 }}
            onPress={() => handleSelectRight(item.id)}
          >
            <SvgIcons.RIGHT_ICON height={30} width={30} />
          </TouchableOpacity>
          <TouchableOpacity
            style={{ opacity: isWrongSelected ? 1 : 0.3 }}
            onPress={() => handleSelectWrong(item.id)}
          >
            <SvgIcons.WRONG_ICON height={30} width={30} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.conatiner}>
      <View style={styles.attendanceaMainContainer}>
        <Text style={styles.headerTxt}>Attendance</Text>
        <View style={styles.studentListContainer}>
          <DropDownComponet
            data={data}
            dropdownstyle={styles.dropdown}
            placeholderTxtStyle={styles.placeholderTxt}
            selectedTxtStyle={styles.selectedTxt}
            inputSearchTxtStyle={styles.inputSearchTxt}
            dropDownIconStyle={styles.dropDownIcon}
            placeholder="Batch"
            value={value}
            onChange={(item) => {
              setValue(item.value);
            }}
          />
          <DropDownComponet
            data={data}
            dropdownstyle={styles.dropdown}
            placeholderTxtStyle={styles.placeholderTxt}
            selectedTxtStyle={styles.selectedTxt}
            inputSearchTxtStyle={styles.inputSearchTxt}
            dropDownIconStyle={styles.dropDownIcon}
            placeholder="Date"
            value={value}
            onChange={(item) => {
              setValue(item.value);
            }}
          />
        </View>

        <FlatList data={attendanceData} renderItem={renderItem} keyExtractor={(item) => item.id} />
      </View>
    </SafeAreaView>
  );
};

export default memo(Attendance);
