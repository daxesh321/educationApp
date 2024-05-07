import { normalize } from "@utils/ResponsiveDimension";
import { StyleSheet, ViewStyle } from "react-native";

interface Styles{
    linechartContainer:ViewStyle
}


const styles=StyleSheet.create<Styles>({
linechartContainer: {
    marginTop: normalize(20),
    marginLeft: normalize(-30)
},
})

export default styles