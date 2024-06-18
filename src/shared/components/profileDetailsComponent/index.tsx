import React, {memo} from "react";
import {Text, TouchableOpacity, View} from "react-native";
import styles from "./styles";
import { normalize } from "@utils/ResponsiveDimension";
import { SvgIcons } from "@assets/svg/svgIcons";

interface ProfileDetailsComponentProps {
	title?: string;
	key1: string;
	value1: string;
	key2: string;
	value2: string;
	key3: string;
	value3: string;
	key4?: string;
	value4?: string;
	isTitle?: boolean;
	isExtraDetails?: boolean;
	isDescription?: boolean;
	key5?:string,
	value5?:string,
	additionalKey?:boolean;
	EditIcon?:boolean;
	onPress?: ()=>void
}

const ProfileDetailsComponent: React.FC<ProfileDetailsComponentProps> = ({
	title,
	key1,
	value1,
	key2,
	value2,
	key3,
	value3,
	key4,
	value4,
	isTitle,
	isExtraDetails,
	isDescription,
	key5,
	value5,
	EditIcon,
	additionalKey,
	onPress
}) => {
	return (
		<View style={styles.conatiner}>
			{isTitle && <Text style={styles.titleTxt}>{title}</Text>}
			{EditIcon&&
			<TouchableOpacity onPress={onPress} style={styles.editIcon}>
	<SvgIcons.EDIT_ICON height={normalize(16)} width={normalize(15)} />
			</TouchableOpacity>}
		
			<View
				style={isDescription?styles.detailContainer:styles.detailsContainer}>
				<Text style={[styles.nameTxt,{marginBottom:isDescription?normalize(10):normalize(0)}]}>{key1}</Text>
				<Text style={styles.valueTxt}>{value1}</Text>
			</View>
			<View style={styles.detailsContainer}>
				<Text style={styles.nameTxt}>{key2}</Text>
				<Text style={styles.valueTxt}>{value2}</Text>
			</View>
			<View style={styles.detailsContainer}>
				<Text style={styles.nameTxt}>{key3}</Text>
				<Text style={styles.valueTxt}>{value3}</Text>
			</View>
			
			{isExtraDetails && (
				<View style={styles.detailsContainer}>
					<Text style={styles.nameTxt}>{key4}</Text>
					<Text style={styles.valueTxt}>{value4}</Text>
				</View>
			)}
		{additionalKey&&	<View style={styles.detailsContainer}>
				<Text style={styles.nameTxt}>{key5}</Text>
				<Text style={styles.valueTxt}>{value5}</Text>
			</View>}
		</View>
	);
};
export default memo(ProfileDetailsComponent);
