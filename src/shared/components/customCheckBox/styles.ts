import { COLORS } from "@shared/theme/colors";
import { normalize } from "@utils/ResponsiveDimension";
import { StyleSheet, ViewStyle } from "react-native";

interface Styles{
    checkboxContainer:ViewStyle;
    checkbox:ViewStyle;
    checked:ViewStyle;
    
}
const styles = StyleSheet.create<Styles>({
    checkboxContainer: {
      width:normalize(24),
      height: normalize(24),
      justifyContent: 'center',
      alignItems: 'center',
    },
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