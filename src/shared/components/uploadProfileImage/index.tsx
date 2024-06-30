import React from "react";
import {
	Modal,
	Text,
	TouchableOpacity,
	TouchableWithoutFeedback,
	View
} from "react-native";
import styles from "./styles";
import keyboardAwareFunc from "../keyboardAware";
import {SvgIcons} from "@assets/svg/svgIcons";
import {normalize} from "@utils/ResponsiveDimension";
import {captureImage, chooseImage} from "@utils/imageManager";
import localStrings from "@shared/localization";

interface Props {
	visible: boolean;
	onPressOutside: () => void;
	onClosePress: () => void;
	getProfileImagePath: (userId: string) => void;
}

interface ProfileActionProps {
	children: React.ReactNode;
	title: string;
	onPress: () => void;
	isSeperatorVisible?: boolean;
}

interface ImageData {
	creationDate: string;
	cropRect: {
		height: number;
		width: number;
		x: number;
		y: number;
	};
	data: Array<object>;
	duration: number | null;
	exif: null;
	filename: string;
	height: number;
	localIdentifier: string;
	mime: string;
	modificationDate: string | null;
	path: string;
	size: number;
	sourceURL: string;
	width: number;
}

const ProfileAction = ({
	children,
	title,
	onPress,
	isSeperatorVisible
}: ProfileActionProps) => {
	return (
		<>
			<TouchableOpacity onPress={onPress} style={styles.iconMainContainer}>
				{children}
				<Text style={styles.titleTxt}>{title}</Text>
			</TouchableOpacity>
			{isSeperatorVisible && <View style={styles.itemSepartorContainer} />}
		</>
	);
};

const UploadProfileImage: React.FC<Props> = ({
	visible,
	onPressOutside,
	onClosePress,
	getProfileImagePath
}) => {

	const handleOpenGallery = () => {
		chooseImage()
			.then(res => {
				const imageData = res as ImageData;
				getProfileImagePath(imageData.path);
			})
			.catch(err => {
				console.log(err);
			});
	};

	const handleOpenCamera = () => {
		captureImage()
			.then(res => {
				getProfileImagePath(res.path);
			})
			.catch(err => {
				console.log(err);
			});
	};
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
							<View style={styles.headerContainer}>
								<Text style={styles.headerTitleTxt}>
									{localStrings.uploadProfileImage.changeProfilePicture}
								</Text>
								<TouchableOpacity onPress={onClosePress}>
									<SvgIcons.CLOSE_ICON
										height={normalize(20)}
										width={normalize(20)}
									/>
								</TouchableOpacity>
							</View>
							<View style={styles.profileActionContainer}>
								<ProfileAction
									children={
										<SvgIcons.CAMERA_ICON
											height={normalize(24)}
											width={normalize(24)}
										/>
									}
									onPress={handleOpenCamera}
									title={localStrings.uploadProfileImage.takeaPhoto}
									isSeperatorVisible
								/>
								<ProfileAction
									children={
										<SvgIcons.GALLARY_ICON
											height={normalize(24)}
											width={normalize(24)}
										/>
									}
									onPress={handleOpenGallery}
									title={localStrings.uploadProfileImage.uploadFromGallery}
								/>
							</View>
						</View>
					</TouchableWithoutFeedback>
				</View>
			</TouchableWithoutFeedback>
		</Modal>
	);
};

export default keyboardAwareFunc(UploadProfileImage);
