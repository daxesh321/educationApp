import React, {useEffect} from "react";
import {
	Modal,
	Text,
	TouchableWithoutFeedback,
	View,
	PermissionsAndroid,
	Alert,
	TouchableOpacity
} from "react-native";
import CustomButton from "../customButton";
import styles from "./styles";
import RNFS from "react-native-fs";
import RNHTMLtoPDF from "react-native-html-to-pdf";
import {SvgIcons} from "@assets/svg/svgIcons";
import {getMainDocumentDirectoryFS} from "@utils/index";
import {isAndroid} from "@utils/deviceInfo";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@redux/configureStore";
import {getStudentDetailsRequest} from "@redux/appState/student/slice";
import {normalize} from "@utils/ResponsiveDimension";
import localStrings from "@shared/localization";

interface ReceiptDetails {
	payment: string;
	paymentOn: string;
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

	const handleDownloadReceipt = async () => {
		try {
			// Generate PDF content
			const htmlContent = `
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; }
              h1 { text-align: center; }
              p { margin: 10px 0; }
            </style>
          </head>
          <body>
            <h1>Receipt</h1>
            <p><strong>Amount:</strong> ${receiptDetails.payment}</p>
            <p><strong>Date:</strong> ${new Date(receiptDetails.paymentOn).toLocaleDateString()}</p>
            <p><strong>Name:</strong> ${userName || "N/A"}</p>
            <p><strong>Email:</strong> ${userEmail || "N/A"}</p>
          </body>
        </html>
      `;

			// Define PDF options
			const options = {
				html: htmlContent,
				fileName: "receipt",
				directory: isAndroid() ? "Download" : "Documents",
				base64: true
			};

			// Create PDF
			const file = await RNHTMLtoPDF.convert(options);
			if (!file.filePath) {
				throw new Error(localStrings.studentFees.failedToCreatePdfFile);
			}

			// Define the destination path
			const destinationPath = `${getMainDocumentDirectoryFS()}/FeesReceipt.pdf`;

			// Move the file to the desired location on Android
			if (isAndroid()) {
				await RNFS.moveFile(file.filePath, destinationPath);
			}

			Alert.alert(localStrings.studentFees.receiptDownloadedSuccessfully);
		} catch (error) {
			Alert.alert(localStrings.studentFees.errorFailedToDownloadReceipt);
		}
	};

	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getStudentDetailsRequest());
	}, [dispatch]);

	const studentDetailsData = useSelector(
		(state: RootState) => state?.studentSlice?.studentDetailsData?.result[0]
	);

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
