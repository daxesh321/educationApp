import React from "react";
import {SvgIcons} from "@assets/svg/svgIcons";
import {Text, View} from "react-native";
import {normalize} from "@utils/ResponsiveDimension";
import styles from "./styles";

interface ListEmptyContainerProps{
	title:string;
	subTitle:string
}
const ListEmptyContainer:React.FC<ListEmptyContainerProps> = ({title,subTitle}:ListEmptyContainerProps) => {
	return (
		<View style={styles.emtyContainer}>
			<SvgIcons.EMPTY_EVENT height={normalize(113)} width={normalize(342)} />
			<View
				style={styles.descriptionContainer}>
				<Text style={styles.emtyTxt}>
					{title}
				</Text>
				<Text style={styles.ematyLooKTxt}>
					{subTitle}
				</Text>
			</View>
		</View>
	);
};

export default ListEmptyContainer;
