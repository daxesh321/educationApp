import React, {memo, useEffect} from "react";
import {FlatList, Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";
import {payFeesData} from "@utils/mockdata";
import CustomButton from "@shared/components/customButton";
import localStrings from "@shared/localization";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {useDispatch, useSelector} from "react-redux";
import {
	createStudentFeesOrderIdDataRequest,
	getStudentFeesHistoryDataRequest
} from "@redux/appState/student/slice";
import {RootState} from "@redux/configureStore";
import moment from "moment";
import ordinal from "ordinal";
import { getFormattedDate } from "@utils/dateManager";
import { DATE_FORMAT, PAYMENT_STATUS } from "@shared/constant/appConfig";

const StudentFees = () => {
	const studentFeesData: any = useSelector(
		(state: RootState) => state.studentSlice.studnetFeesHistoryData.result
	);
	const sortedStudentFeesData = [...studentFeesData].sort((a, b) => {
		return a.installmentNo - b.installmentNo;
	});
	const dispatch = useDispatch();
	
	useEffect(() => {
		dispatch(getStudentFeesHistoryDataRequest());
	}, []);

	const handleFeesPay = (studentPaymentId: string, amount: number) => {
		dispatch(createStudentFeesOrderIdDataRequest({studentPaymentId, amount}));
	};

	const getOridinalValue = (installmentNo:string)=>{
		return ordinal(Number(installmentNo.trim()))
	}
	const renderItem = ({item}: any) => {
		const btnDisable = item.InstalmentId === "3rd Instalment";
		const isFeesPaid = item.paymentRemarks === PAYMENT_STATUS.PAID;
		const paidDate = getFormattedDate(item.paymentOn,DATE_FORMAT.DDMMMYYYY);
		const dueDate = getFormattedDate(item.paymentDue,DATE_FORMAT.DDMMMYYYY);
		return ( 
			<View style={styles.feesContainer}>
				<View>
					<View style={styles.paymentContainer}>
						<Text style={styles.priceTxt}>{`${localStrings.studentFees.currency} ${item.payment}`}</Text>
					</View>
					<Text style={styles.instalmentTxt}>
						{getOridinalValue(item.installmentNo)} {localStrings.studentFees.instalment}
					</Text>
					{isFeesPaid ? (
						<View style={styles.dateContainer}>
							<SvgIcons.RIGHT_ICON
								height={normalize(18)}
								width={normalize(18)}
								style={styles.rightIcon}
							/>
							<Text style={styles.paidDetailsTxt}>
								{localStrings.studentFees.paidOn} {paidDate}
							</Text>
						</View>
					) : (
						<Text style={styles.dueDateTxt}>
							{localStrings.studentFees.dueAt} {dueDate}
						</Text>
					)}
				</View>
				<View>
					{isFeesPaid ? (
						<Text style={styles.receiptTxt}>
							{localStrings.studentFees.downloadReceipt}
						</Text>
					) : (
						<CustomButton
							onPress={() =>
								handleFeesPay(item?.studentPaymentId, item?.payment)
							}
							title={localStrings.studentFees.payNow}
							btnStyle={btnDisable ? styles.payNowDisableBtn : styles.payNowBtn}
							txtStyle={styles.payNowTxt}
							disabled={btnDisable}
						/>
					)}
				</View>
			</View>
		);
	};

	return (
		<SafeAreaView style={styles.conatiner}>
			<AppPlaceholderIcon />
			<Text style={styles.headerTxt}>{localStrings.studentFees.payFees}</Text>
			<View style={styles.renderContainer}>
				<Text style={styles.trasectionTxt}>
					{localStrings.studentFees.transectionHistory}
				</Text>
				<FlatList
					data={sortedStudentFeesData}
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
