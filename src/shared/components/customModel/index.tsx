import React, { useState, useEffect } from "react";
import { Alert, Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { COLORS } from "@shared/theme/colors";
import CustomButton from "../customButton";

interface BankDetails {
  bankName: string;
  accountNumber: string;
  branchCode: string;
  branchAddress: string;
}

interface Props {
  visible: boolean;
  bankInfo: BankDetails;
  onSave: (bankDetails: BankDetails) => void;
  onClose: () => void;
}

const EditBankDetailsModel: React.FC<Props> = ({ visible, bankInfo, onSave, onClose }) => {
  const [bankName, setBankName] = useState(bankInfo.bankName);
  const [accountNumber, setAccountNumber] = useState(bankInfo.accountNumber);
  const [branchCode, setBranchCode] = useState(bankInfo.branchCode);
  const [branchAddress, setBranchAddress] = useState(bankInfo.branchAddress);

  useEffect(() => {
    if (visible) {
      setBankName(bankInfo.bankName);
      setAccountNumber(bankInfo.accountNumber);
      setBranchCode(bankInfo.branchCode);
      setBranchAddress(bankInfo.branchAddress);
    }
  }, [visible, bankInfo]);

  const handleSave = () => {
    if (!bankName || !accountNumber || !branchCode || !branchAddress) {
      Alert.alert("Error", "Please enter all details");
      return;
    }

    const newBankInfo: Partial<BankDetails> = {};
    if (bankName !== bankInfo.bankName) newBankInfo.bankName = bankName;
    if (accountNumber !== bankInfo.accountNumber) newBankInfo.accountNumber = accountNumber;
    if (branchCode !== bankInfo.branchCode) newBankInfo.branchCode = branchCode;
    if (branchAddress !== bankInfo.branchAddress) newBankInfo.branchAddress = branchAddress;

    onSave(newBankInfo as BankDetails);
  };

  return (
    <Modal animationType="slide" visible={visible} transparent>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Edit Bank Details</Text>
          <View>
            <Text style={{ color: COLORS.BLACK20, paddingBottom: 5 }}>
              Bank Name
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Bank Name"
              value={bankName}
              onChangeText={text => setBankName(text)}
            />
          </View>
          <View>
            <Text style={{ color: COLORS.BLACK20, paddingBottom: 5 }}>
              Account Number
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Account Number"
              value={accountNumber}
              onChangeText={text => setAccountNumber(text)}
            />
          </View>
          <View>
            <Text style={{ color: COLORS.BLACK20, paddingBottom: 5 }}>
              Branch Code
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Branch Code"
              value={branchCode}
              onChangeText={text => setBranchCode(text)}
            />
          </View>
          <View>
            <Text style={{ color: COLORS.BLACK20, paddingBottom: 5 }}>
              Branch Address
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Branch Address"
              value={branchAddress}
              onChangeText={text => setBranchAddress(text)}
            />
          </View>
          <CustomButton
            onPress={handleSave}
            txtStyle={styles.saveButtonText}
            btnStyle={styles.saveButton}
            title="Save"
          />
          <CustomButton
            onPress={onClose}
            txtStyle={styles.saveButtonText}
            btnStyle={styles.saveButton}
            title="Close"
          />
        </View>
      </View>
    </Modal>
  );
};

export default EditBankDetailsModel;
