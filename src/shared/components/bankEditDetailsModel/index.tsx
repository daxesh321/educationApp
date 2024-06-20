import React, {useState, useEffect} from "react";
import {
	Alert,
	Modal,
	ScrollView,
	Text,
	TouchableOpacity,
	TouchableWithoutFeedback,
	View
} from "react-native";
import CustomButton from "../customButton";
import styles from "./styles";
import keyboardAwareFunc from "../keyboardAware";
import CustomTextInput from "../customTextInput";
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";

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
	onPressOutside: () => void;
}

const BankEditDetailsModel: React.FC<Props> = ({
	visible,
	bankInfo,
	onSave,
	onClose,
	onPressOutside
}) => {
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
		if (accountNumber !== bankInfo.accountNumber)
			newBankInfo.accountNumber = accountNumber;
		if (branchCode !== bankInfo.branchCode) newBankInfo.branchCode = branchCode;
		if (branchAddress !== bankInfo.branchAddress)
			newBankInfo.branchAddress = branchAddress;

		onSave(newBankInfo as BankDetails);
	};

	return (
		<Modal onRequestClose={onPressOutside} animationType="slide" visible={visible} transparent>
			<TouchableWithoutFeedback onPress={onPressOutside}>
				<View style={styles.modalContainer}>
					<TouchableWithoutFeedback>
						<View style={styles.modalContent}>
							<View
								style={styles.headerContainer}>
								<Text style={styles.modalTitle}>Edit Bank Details</Text>
								<TouchableOpacity onPress={onClose}>
									<SvgIcons.CROSS_ICON
										height={normalize(20)}
										width={normalize(20)}
									/>
								</TouchableOpacity>
							</View>

							<TouchableOpacity></TouchableOpacity>
							<ScrollView contentContainerStyle={styles.scrollContainer}>
								<Text style={styles.titleTxt}>Bank Name</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Bank Name"
									onChangeText={text => setBankName(text)}
									value={bankName}
								/>
								<Text style={styles.titleTxt}>Account Number</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Account Number"
									onChangeText={text => setAccountNumber(text)}
									value={accountNumber}
								/>
								<Text style={styles.titleTxt}>Branch Code</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Branch Code"
									onChangeText={text => setBranchCode(text)}
									value={branchCode}
								/>
								<Text style={styles.titleTxt}>Branch Address</Text>
								<CustomTextInput
									inputContainer={styles.textInputContainer}
									textInputContainer={styles.textInputContainer}
									inputMainContainerStyle={styles.inputContainer}
									placeholder="Branch Address"
									onChangeText={text => setBranchAddress(text)}
									value={branchAddress}
								/>
								<CustomButton
									onPress={handleSave}
									txtStyle={styles.saveButtonText}
									btnStyle={styles.saveButton}
									title="Save"
								/>
							</ScrollView>
						</View>
					</TouchableWithoutFeedback>
				</View>
			</TouchableWithoutFeedback>
		</Modal>
	);
};

export default keyboardAwareFunc(BankEditDetailsModel);
