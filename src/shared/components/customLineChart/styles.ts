import { COLORS } from "@shared/theme/colors";
import { normalize } from "@utils/ResponsiveDimension";
import { StyleSheet, ViewStyle } from "react-native";

interface Styles{
    container:ViewStyle,
    linechartContainer:ViewStyle
}


const styles=StyleSheet.create<Styles>({
container:{
    flex: 1,
    backgroundColor: COLORS.WHITE
},
linechartContainer: {
    marginTop: normalize(20),
    marginLeft: normalize(-30)
},
})

export default styles