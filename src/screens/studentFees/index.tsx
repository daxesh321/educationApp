import React, {memo, useEffect, useState} from "react";
import {FlatList, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import styles from "./styles";
import {normalize} from "@utils/ResponsiveDimension";
import {SvgIcons} from "@assets/svg/svgIcons";
import CustomButton from "@shared/components/customButton";
import localStrings from "@shared/localization";
import AppPlaceholderIcon from "@shared/components/appPlaceholdercomponet";
import {useDispatch, useSelector} from "react-redux";
import {
	createStudentFeesOrderIdDataRequest,
	getStudentFeesHistoryDataRequest
} from "@redux/appState/student/slice";
import {RootState} from "@redux/configureStore";
import ordinal from "ordinal";
import {getFormattedDate} from "@utils/dateManager";
import {DATE_FORMAT} from "@shared/constant/appConfig";
import ListEmptyContainer from "@shared/components/listEmptyContainer";
import StudentFeesReceiptModel from "@shared/components/studentFeesReceipts";
import {FeeItem} from "./interface";

const StudentFees = () => {
	const [visible, setvisible] = useState(false);
	const [selectedReceipt, setSelectedReceipt] = useState<any>(null);
	const studentFeesData: any = useSelector(
		(state: RootState) => state.studentSlice.studnetFeesHistoryData.result
	);
	const sortedStudentFeesData = [...studentFeesData].sort(
		(a, b) =>
			new Date(a.paymentDue).getTime() - new Date(b.paymentDue).getTime()
	);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getStudentFeesHistoryDataRequest());
	}, [dispatch]);

	const handleFeesPay = (studentPaymentId: string, amount: number) => {
		dispatch(createStudentFeesOrderIdDataRequest({studentPaymentId, amount}));
	};
	let dueDetails =
		studentFeesData &&
		studentFeesData?.filter((val: any) => val?.paymentOn == null);

	// Find the nearest due date among unpaid fees
	const nearestDueDateIndex = sortedStudentFeesData.findIndex(
		item => item.paymentMode === null
	);

	const renderItem = ({item, index}: {item: FeeItem; index: number}) => {
		const isFeesPaid = item.paymentMode !== null;
		const paidDate = getFormattedDate(item.paymentOn, DATE_FORMAT.DDMMMYYYY);
		const dueDate = getFormattedDate(item.paymentDue, DATE_FORMAT.DDMMMYYYY);
		const isNearestDueDate = index === nearestDueDateIndex;

		// Determine display text for installmentNo
		let installmentText: string;

		if (item.installmentNo === "registration") {
			installmentText = localStrings.studentFees.registrationFee; // Display registration fee text
		} else {
			installmentText = `${item.installmentNo}`;
		}

		return (
			<View style={styles.feesContainer}>
				<View>
					<View style={styles.paymentContainer}>
						<Text style={styles.priceTxt}>
							{`${localStrings.studentFees.currency} ${item.payment}`}
						</Text>
					</View>
					<Text style={styles.instalmentTxt}>{installmentText}</Text>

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
						<TouchableOpacity
							style={styles.dowloadReceiptContainer}
							onPress={() => {
								setSelectedReceipt({
									payment: item.payment,
									registrationAmount: item.registrationAmount,
									branchName: item.branchName,
									batchNo: item.batchNo,
									paymentMode: item.paymentMode,
									installmentNo: item.installmentNo,
									paymentOn: item.paymentOn,
									courseName: item.courseName,
									address: item.address,
									branchPhone: item.branchPhone,
									branchEmail: item.branchEmail,
									branchCin: item.branchCin,
									paymentInWords: item.paymentInWords,
									totalDueFees: item.totalDueFees,
									paymentDue: item.paymentDue,
									createdAt: item.createdAt,
									registration: item.installmentNo,
									dueDetails: dueDetails,
									regPaymentMode: item.regPaymentMode
								});
								setvisible(true);
							}}>
							<Text style={styles.receiptTxt}>
								{localStrings.studentFees.downloadReceipt}
							</Text>
						</TouchableOpacity>
					) : (
						<CustomButton
							onPress={() =>
								handleFeesPay(item?.studentPaymentId, item?.payment)
							}
							title={localStrings.studentFees.payNow}
							btnStyle={
								isNearestDueDate ? styles.payNowBtn : styles.payNowDisableBtn
							}
							txtStyle={styles.payNowTxt}
							disabled={!isNearestDueDate}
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
					contentContainerStyle={styles.containContainer}
					data={sortedStudentFeesData}
					renderItem={renderItem}
					ItemSeparatorComponent={() => {
						return <View style={styles.listSepretor} />;
					}}
					ListEmptyComponent={() => {
						return (
							<ListEmptyContainer
								subTitle={localStrings.studentFees.noFeesDataAvailable}
								title={localStrings.studentFees.noFeesDataAvailable}
							/>
						);
					}}
					showsVerticalScrollIndicator={false}
				/>
				{visible && selectedReceipt && (
					<StudentFeesReceiptModel
						visible={visible}
						onIconPress={() => setvisible(false)}
						receiptDetails={selectedReceipt} // Pass the selected receipt details
					/>
				)}
			</View>
		</SafeAreaView>
	);
};

export default memo(StudentFees);
