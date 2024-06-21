import React, {memo} from "react";
import {FlatList, Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";
import {payFeesData} from "@utils/mockdata";
import CustomButton from "@shared/components/customButton";
import localStrings from "@shared/localization";
import {FEES_INSTAMENT_TYPE} from "@shared/constant/appConfig";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";

const StudentFees = () => {
	const renderItem = ({item}: any) => {
		const btnDisable = item.InstalmentId === "3rd Instalment";
		return (
			<View style={styles.feesContainer}>
				<Text style={styles.priceTxt}>{item.feesAmount}</Text>
				<View style={styles.instalmentContainer}>
					<Text style={styles.instalmentTxt}>{item.InstalmentId}</Text>
					{item.InstalmentId === FEES_INSTAMENT_TYPE.FIRST_INSTALMENT ? (
						<Text style={styles.receiptTxt}>Download Receipt</Text>
					) : (
						<CustomButton
							title={localStrings.studentFees.payNow}
							btnStyle={btnDisable ? styles.payNowDisableBtn : styles.payNowBtn}
							txtStyle={styles.payNowTxt}
							disabled={btnDisable}
						/>
					)}
				</View>
				<View style={styles.paidContainer}>
					{item.InstalmentId === FEES_INSTAMENT_TYPE.FIRST_INSTALMENT && (
						<SvgIcons.RIGHT_ICON
							height={normalize(18)}
							width={normalize(18)}
							style={styles.rightIcon}
						/>
					)}
					<Text style={styles.paidDetailsTxt}>{item.paidDetails}</Text>
				</View>
			</View>
		);
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon/>
			<Text style={styles.headerTxt}>{localStrings.studentFees.payFees}</Text>
			<View style={styles.renderContainer}>
				<Text style={styles.trasectionTxt}>
					{localStrings.studentFees.transectionHistory}
				</Text>
				<FlatList
					data={payFeesData}
					renderItem={renderItem}
					ItemSeparatorComponent={() => {
						return <View style={styles.listSepretor} />;
					}}
				/>
			</View>
		</SafeAreaView>
	);
};
export default memo(StudentFees);
