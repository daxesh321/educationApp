import React from "react"
import { SvgIcons } from "@assets/svg/svgIcons"
import { Text, View } from "react-native"
import localStrings from "@shared/localization"
import { normalize } from "@utils/ResponsiveDimension"
import styles from "./styles"

const ListEmptyContainer = ()=>{
	return(
		<View style={styles.emtyContainer}>
		<SvgIcons.EMPTY_EVENT
			height={normalize(113)}
			width={normalize(342)}
		/>
		<Text style={styles.emtyTxt}>
			{localStrings.dashBoard.noEventsareAvailable}
		</Text>
		<Text style={styles.ematyLooKTxt}>
			{localStrings.dashBoard.noEventsareAvailable}
		</Text>
	</View>
	)
}

export default ListEmptyContainer