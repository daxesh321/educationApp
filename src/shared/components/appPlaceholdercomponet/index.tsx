import React from "react";
import { TouchableOpacity, View } from "react-native";
import { SvgIcons } from "@assets/svg/svgIcons";
import { normalize } from "@utils/ResponsiveDimension";
import styles from "./style";

interface AppPlaceholderIconProps {
   
  }

const AppPlaceholderIcon: React.FC<AppPlaceholderIconProps>=()=>{
    return (
        <View style={styles.container}>
        <SvgIcons.APP_PLACEHOLDER_ICON height={normalize(108)} width={132}/>
    </View>
      );
}
export default AppPlaceholderIcon