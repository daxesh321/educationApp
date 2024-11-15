import React, {useEffect, useState} from "react";
import {
	Modal,
	Text,
	TouchableWithoutFeedback,
	View,
	Alert,
	TouchableOpacity
} from "react-native";
import CustomButton from "../customButton";
import styles from "./styles";
import RNFS from "react-native-fs";
import RNHTMLtoPDF from "react-native-html-to-pdf";
import {SvgIcons} from "@assets/svg/svgIcons";
import {isAndroid} from "@utils/deviceInfo";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import {
	getStudentDetailsRequest,
	getStudentFeesHistoryDataRequest
} from "@redux/appState/student/slice";
import {normalize} from "@utils/ResponsiveDimension";
import localStrings from "@shared/localization";
import moment from "moment";
import { DATE_FORMAT } from "@shared/constant/appConfig";
import { getRecepitHtml } from "@utils/recepitFile";


interface DueDetails
    {
        address: string;
        areaName: string;
        batchNo: string;
        branchCin: string;
        branchEmail: string;
        branchName: string;
        branchPhone: string;
        cityName: string;
        courseName: string;
        createdAt: string; 
        feesStructure: string;
        installmentNo: string;
        payment: number;
        paymentDue: string; 
        paymentGatewayId: string;
        paymentInWords: string;
        paymentMode: string | null; 
        paymentOn: string | null; 
        paymentRemarks: string | null; 
        regPaymentMode: string;
        regPaymentOn: string; 
        regPaymentRemarks: string;
        registrationAmount: string;
        registrationAmountInWord: string;
        stateName: string;
        studentCourseId: string;
        studentId: string;
        studentPaymentId: string;
        totalDueFees: number;
    }

export interface ReceiptDetails {
	studentPaymentId: string;
	payment: number;
	installmentNo: string;
	paymentMode: string | null;
	paymentOn: string;
	paymentDue: string;
	registrationAmount: string; // Add other fields as necessary
	branchName: string;
	batchNo: string;
	courseName: string;
	branchPhone: string;
	branchEmail: string;
	branchCin: string;
	address: string;
	paymentInWords: string;
	totalDueFees: number;
    createdAt:string
    ReceiptDetails:string;
    registration:string;
    regPaymentMode:string;
    dueDetails:Array<DueDetails|any>
}

interface Props {
	visible: boolean;
	receiptDetails: ReceiptDetails;
	onPressOutside?: () => void;
	onIconPress?: () => void;
}



const StudentFeesReceiptModel: React.FC<Props> = ({
	visible,
	receiptDetails,
	onPressOutside,
	onIconPress,
    
}) => {
	const [filePath, setFilePath] = useState<string | null>(null); // State for file path

	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getStudentDetailsRequest());
	}, [dispatch]);

	useEffect(() => {
		dispatch(getStudentFeesHistoryDataRequest());
	}, [dispatch]);

	const studentDetailsData = useSelector(
		(state: RootState) => state?.studentSlice?.studentDetailsData?.result[0]
	);

	const iosDevicePath = "Files/OnMyiPhone/Accquaint/FeesReceipt.pdf";
	const androidDevicePath = "";

	const handleDownloadReceipt = async () => {
		try {
			const htmlContent = getRecepitHtml(receiptDetails)

			// Define PDF options
			const options = {
				html: htmlContent, // Pass the generated HTML string
				fileName: "FeesReceipt",
				directory: isAndroid() ? "Download" : "Documents",
				base64: true
			};

			// Create PDF
			const file = await RNHTMLtoPDF.convert(options);
			if (!file.filePath) {
				throw new Error(localStrings.studentFees.failedToCreatePdfFile);
			}

			// Define the destination path
			const destinationPath = `${isAndroid()?androidDevicePath:iosDevicePath}/FeesReceipt.pdf`;

			// Move the file to the desired location on Android
			if (isAndroid()) {
				await RNFS.moveFile(file.filePath, destinationPath);
			}

			// Set the file path to state
			setFilePath(destinationPath);
			Alert.alert(localStrings.studentFees.receiptDownloadedSuccessfully);
		} catch (error) {
			Alert.alert(localStrings.studentFees.errorFailedToDownloadReceipt);
		}
	};

	const userEmail = studentDetailsData?.user?.email;
	const userName = studentDetailsData?.user?.userName;

	return (
		<Modal
			onRequestClose={onPressOutside}
			animationType="slide"
			visible={visible}
			transparent>
			<TouchableWithoutFeedback onPress={onPressOutside}>
				<View style={styles.modalContainer}>
					<TouchableWithoutFeedback>
						<View style={styles.modalContent}>
							<Text style={styles.modalTitle}>
								{localStrings.studnetFeesReceiptModel.downloadReceipt}
							</Text>
							<TouchableOpacity
								onPress={onIconPress}
								style={styles.closeIconContainer}>
								<SvgIcons.CLOSE_ICON
									height={normalize(20)}
									width={normalize(20)}
								/>
							</TouchableOpacity>
							<View style={styles.studentDetailsConatiner}>
								{userName && (
									<View style={styles.detailContainer}>
										<Text style={styles.detailTxt}>
											{localStrings.studnetFeesReceiptModel.studentName}
										</Text>
										<Text style={styles.valueTxt}>{userName}</Text>
									</View>
								)}
								{userEmail && (
									<View style={styles.detailContainer}>
										<Text style={styles.detailTxt}>
											{localStrings.studnetFeesReceiptModel.studentEmail}
										</Text>
										<Text style={styles.valueTxt}>{userEmail}</Text>
									</View>
								)}
								{receiptDetails?.payment !== undefined && (
									<View style={styles.detailContainer}>
										<Text style={styles.detailTxt}>
											{localStrings.studnetFeesReceiptModel.totalAmount}
										</Text>
										<Text style={styles.valueTxt}>
											{receiptDetails.payment.toString()}
										</Text>
									</View>
								)}
								{receiptDetails?.paymentOn && (
									<View style={styles.detailContainer}>
										<Text style={styles.detailTxt}>
											{localStrings.studnetFeesReceiptModel.paymentDate}
										</Text>
										<Text style={styles.valueTxt}>
											{new Date(receiptDetails?.paymentOn).toLocaleDateString()}
										</Text>
									</View>
								)}
								{/* Show the file path if available */}
								{filePath && (
									<View style={styles.detailContainer}>
										<Text style={styles.detailTxt}>{localStrings.studnetFeesReceiptModel.receiptLocation}</Text>
										<Text style={styles.valueTxt}>{filePath}</Text>
									</View>
								)}
								<CustomButton
									onPress={handleDownloadReceipt}
									btnStyle={styles.dowloadBtn}
									title={localStrings.studentFees.download}
									txtStyle={styles.dowloadTxt}
								/>
							</View>
						</View>
					</TouchableWithoutFeedback>
				</View>
			</TouchableWithoutFeedback>
		</Modal>
	);
};

export default StudentFeesReceiptModel;
