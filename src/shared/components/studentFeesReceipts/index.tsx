import React, { useEffect } from "react";
import {
  Modal,
  Text,
  TouchableWithoutFeedback,
  View,
  PermissionsAndroid,
  Platform,
  Alert,
  TouchableOpacity,
} from "react-native";
import CustomButton from "../customButton";
import styles from "./styles";
import keyboardAwareFunc from "../keyboardAware";
import RNFS from "react-native-fs";
import RNHTMLtoPDF from "react-native-html-to-pdf";
import { SvgIcons } from "@assets/svg/svgIcons";
import { getMainDocumentDirectoryFS } from "@utils/index";
import {  getPlatform, isAndroid } from "@utils/deviceInfo";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@redux/configureStore";
import { getStudentDetailsRequest } from "@redux/appState/student/slice";
import { normalize } from "@utils/ResponsiveDimension";
import localStrings from "@shared/localization";

interface ReceiptDetails {
  payment: string;
  paymentOn: string;
}

interface Props {
  visible: boolean;
  receiptDetails: ReceiptDetails;
  onClose?: () => void;
  onPressOutside?: () => void;
  title?: string;
  onIconPress?: () => void;
}

const StudentFeesReceiptModel: React.FC<Props> = ({
  visible,
  receiptDetails,
  onClose,
  onPressOutside,
  onIconPress,
  title
}) => {

  const handleDownloadReceipt = async () => {
    try {
      if (isAndroid()) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: "Storage Permission Required",
            message: "This app needs access to your storage to download files",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK"
          }
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert(
            "Permission Denied",
            "Storage permission is required to download the receipt."
          );
          return;
        }
      }

      // Generate PDF content
      const htmlContent = `
        <h1>Receipt</h1>
        <p>Amount: ${receiptDetails.payment}</p>
        <p>Name:${userName}</p>
        <p>Email:${userEmail}</p>
        <p>Date: ${new Date(receiptDetails.paymentOn).toLocaleDateString()}</p>
      `;

      // Define PDF options
      const options = {
        html: htmlContent,
        fileName: "receipt",
        directory:isAndroid() ? "Download":"Documents" ,
        base64: true
      };

      // Create PDF
      const file = await RNHTMLtoPDF.convert(options);
      // Ensure filePath is not undefined
      if (!file.filePath) {
        throw new Error("Failed to create PDF file");
      }

      // Define the destination path
      const destinationPath = `${getMainDocumentDirectoryFS()}/down.pdf`;
      // Move the file to the desired location on Android
      if (Platform.OS === "android") {
        await RNFS.moveFile(file.filePath, destinationPath);
      }
      Alert.alert("Receipt downloaded successfully");
    } catch (error) {
      Alert.alert("Error", "Failed to download receipt.");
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
      transparent
    >
      <TouchableWithoutFeedback onPress={onPressOutside}>
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{localStrings.studnetFeesReceiptModel.downloadReceipt}</Text>
              <TouchableOpacity
                onPress={onIconPress}
                style={styles.closeIconContainer}
              >
                <SvgIcons.CLOSE_ICON height={normalize(20)} width={normalize(20)} />
              </TouchableOpacity>
              <View style={styles.studentDetailsConatiner}>
                {userName && (
                  <View style={styles.detailContainer}>
                    <Text style={styles.detailTxt}>{localStrings.studnetFeesReceiptModel.studentName}</Text>
                    <Text style={styles.valueTxt}>{userName}</Text>
                  </View>
                )}
                {userEmail && (
                  <View style={styles.detailContainer}>
                    <Text style={styles.detailTxt}>{localStrings.studnetFeesReceiptModel.studentEmail}</Text>
                    <Text style={styles.valueTxt}>{userEmail}</Text>
                  </View>
                )}
                {receiptDetails?.payment && (
                  <View style={styles.detailContainer}>
                    <Text style={styles.detailTxt}>{localStrings.studnetFeesReceiptModel.totalAmount}</Text>
                    <Text style={styles.valueTxt}>{receiptDetails?.payment}</Text>
                  </View>
                )}
                {receiptDetails?.paymentOn && (
                  <View style={styles.detailContainer}>
                    <Text style={styles.detailTxt}>{localStrings.studnetFeesReceiptModel.paymentDate}</Text>
                    <Text style={styles.valueTxt}>
                      {new Date(receiptDetails?.paymentOn).toLocaleDateString()}
                    </Text>
                  </View>
                )}
                <CustomButton
                  onPress={handleDownloadReceipt}
                  btnStyle={styles.dowloadBtn}
                  title="Download"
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

export default keyboardAwareFunc(StudentFeesReceiptModel);
