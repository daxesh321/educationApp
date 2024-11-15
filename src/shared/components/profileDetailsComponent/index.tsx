import React, {memo} from "react";
import {Text, TouchableOpacity, View} from "react-native";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";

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
	key5?: string;
	value5?: string;
	additionalKey?: boolean;
	isEditIcon?: boolean;
	onPressEdit?: () => void;
	result?: boolean;
	key6?: string;
	value6?: string;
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
	isEditIcon,
	additionalKey,
	onPressEdit,
	key6,
	value6,
	result
}) => {
	return (
		<View style={styles.conatiner}>
			{isEditIcon && (
				<TouchableOpacity onPress={onPressEdit} style={styles.editContainer}>
					<SvgIcons.EDIT_ICON height={normalize(18)} width={normalize(18)} />
				</TouchableOpacity>
			)}
			{isTitle && <Text style={styles.titleTxt}>{title}</Text>}
			<View
				style={
					isDescription ? styles.detailContainer : styles.detailsContainer
				}>
				<Text
					style={isDescription ? styles.descriptionNameTxt : styles.nameTxt}>
					{key1}
				</Text>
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
			{additionalKey && (
				<View style={styles.detailsContainer}>
					<Text style={styles.nameTxt}>{key5}</Text>
					<Text style={styles.valueTxt}>{value5}</Text>
				</View>
			)}
				{result && (
				<View style={styles.detailsContainer}>
					<Text style={styles.nameTxt}>{key6}</Text>
					<Text style={styles.valueTxt}>{value6}</Text>
				</View>
			)}
			
		</View>
	);
};
export default memo(ProfileDetailsComponent);
