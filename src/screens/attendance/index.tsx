import React, { memo, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import { SvgIcons } from "@assets/svg/svgIcons";
import localStrings from "@shared/localization";
import { normalize } from "@utils/ResponsiveDimension";
import NavigatorService from "@navigation/navigationService";

const Attendance = ({route}:any) => {
  const {attendanceDetails} = route.params
  const [presentData, setPresentData] = useState(attendanceDetails.map((item:any) => item.id));
  const [absentData, setAbsentData] = useState<any>([]);

  const handlePresentClick = (id: any) => {
    setAbsentData(absentData.filter((absentId: any) => absentId !== id));
    if (!presentData.includes(id)) {
      setPresentData([...presentData, id]);
    }
  };

  const handleAbsentClick = (id: any) => {
    setPresentData(presentData.filter((presentId:any) => presentId !== id));
    if (!absentData.includes(id)) {
      setAbsentData([...absentData, id]);
    }
  };

  const renderItem = ({ item }: any) => {
    const isPresent = presentData.includes(item.id);
    return (
      <View style={styles.attendanceaContainer}>
        <View>
          <Text style={styles.nameTxt}>{item.name}</Text>
        </View>
        <View style={styles.attendanceIconContainer}>
          <TouchableOpacity
            style={isPresent ? styles.activeRightIconContainer : styles.rightIconContainer}
            onPress={() => handlePresentClick(item.id)}
          >
            <SvgIcons.RIGHT_ICON height={normalize(30)} width={normalize(30)} />
          </TouchableOpacity>
          <TouchableOpacity
            style={isPresent ? styles.wrongIconContainer : styles.activeWrongIconContainer}
            onPress={() => handleAbsentClick(item.id)}
          >
            <SvgIcons.WRONG_ICON height={normalize(30)} width={normalize(30)} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.conatiner}>
        <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.backIconContainer} onPress={()=>NavigatorService.back()}>
        <SvgIcons.BACK_ICON height={normalize(22)} width={normalize(41)}/>
        </TouchableOpacity>
        <Text style={styles.headerTxt}>{localStrings.attendance.attendance}</Text>
      </View>
      <View style={styles.attendanceaMainContainer}>
        <FlatList
          data={attendanceDetails}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      </View>
    </SafeAreaView>
  );
};

export default memo(Attendance);
