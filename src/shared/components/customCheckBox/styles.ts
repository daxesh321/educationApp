import { COLORS } from "@shared/theme/colors";
import { normalize } from "@utils/ResponsiveDimension";
import { StyleSheet, ViewStyle } from "react-native";

interface Styles{
    checkbox:ViewStyle;
    checked:ViewStyle;
    
}
const styles = StyleSheet.create<Styles>({
    checkbox: {
      width: normalize(20),
      height: normalize(20),
      borderWidth: normalize(1),
      borderColor: COLORS.GRAY_30,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checked: {
      backgroundColor: COLORS.PRIMARY_COLOR,
    },
  });
  export default styles