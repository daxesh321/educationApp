import React, {memo, useEffect, useState} from "react";
import {FlatList, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {SvgIcons} from "@assets/svg/svgIcons";
import DropDownComponet from "@shared/components/dropDownComponent";
import { attendanceData, data } from "@utils/mockdata";
import localStrings from "@shared/localization";
import { normalize } from "@utils/ResponsiveDimension";

const Attendance = () => {
	const [value, setValue] = useState(null);
  const [presentData, setPresentData] = useState(attendanceData.map(item => item.id));
  const [absentData, setAbsentData] = useState<any>([]);

  const handlePresentClick = (id:any) => {
    setAbsentData(absentData.filter((absentId:any) => absentId !== id));
    if (!presentData.includes(id)) {
      setPresentData([...presentData, id]);
    }
  };

  const handleAbsentClick = (id:any) => {
    setPresentData(presentData.filter(presentId => presentId !== id));
    if (!absentData.includes(id)) {
      setAbsentData([...absentData, id]);
    }
  };


	const renderItem = ({item}: any) => {
    const isPresent = presentData.includes(item.id);
		return (
			<View style={styles.attendanceaContainer}>
				<View>
					<Text style={styles.nameTxt}>{item.name}</Text>
				</View>
				<View style={styles.attendanceIconContainer}>
					<TouchableOpacity style={isPresent?styles.activeRightIconContainer:styles.rightIconContainer} onPress={() => handlePresentClick(item.id)}>
						<SvgIcons.RIGHT_ICON height={normalize(30)} width={normalize(30)} />
					</TouchableOpacity>
					<TouchableOpacity style={isPresent?styles.wrongIconContainer:styles.activeWrongIconContainer} onPress={() => handleAbsentClick(item.id)}>
						<SvgIcons.WRONG_ICON height={normalize(30)} width={normalize(30)} />
					</TouchableOpacity>
				</View>
			</View>
		);
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<View style={styles.attendanceaMainContainer}>
				<Text style={styles.headerTxt}>{localStrings.attendance.attendance}</Text>
				<View style={styles.studentListContainer}>
					<DropDownComponet
						data={data}
						dropdownstyle={styles.dropdown}
						placeholderTxtStyle={styles.placeholderTxt}
						selectedTxtStyle={styles.selectedTxt}
						inputSearchTxtStyle={styles.inputSearchTxt}
						dropDownIconStyle={styles.dropDownIcon}
						placeholder={localStrings.dropDownComponet.batch}
						value={value}
						onChange={(item: any) => {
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
						placeholder={localStrings.dropDownComponet.date}
						value={value}
						onChange={(item: any) => {
							setValue(item.value);
						}}
					/>
				</View>

				<FlatList
					data={attendanceData}
					renderItem={renderItem}
					keyExtractor={item => item.id}
				/>
			</View>
		</SafeAreaView>
	);
};

export default memo(Attendance);
