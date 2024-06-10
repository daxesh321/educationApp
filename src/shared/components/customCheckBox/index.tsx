import React from "react";
import { TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { SvgIcons } from "@assets/svg/svgIcons";
import { normalize } from "@utils/ResponsiveDimension";

interface CustomCheckBoxProps {
    onPress: () => void;
    isChecked: boolean;
  }

const CustomCheckBox: React.FC<CustomCheckBoxProps>=({onPress, isChecked })=>{
    return (
        <TouchableOpacity onPress={onPress} style={styles.checkboxContainer}>
          <View style={[styles.checkbox, isChecked && styles.checked]}>
            {isChecked && <SvgIcons.CHECK_BOX_ICON height={normalize(10)} width={normalize(13)} />}
          </View>
        </TouchableOpacity>
      );
}
export default CustomCheckBox