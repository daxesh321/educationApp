import moment from "moment";
import {isAndroid} from "./deviceInfo";
import RNFS from "react-native-fs";
import {jwtDecode} from "jwt-decode";
import localStrings from "@shared/localization";
import {BASE_URL, TIME_FORMAT} from "@shared/constant/appConfig";
import {Alert} from "react-native";
import {showSnackbar} from "@shared/components/customSnackBar";
interface Data {
	[key: string]: string | string[] | undefined;
}
export const capitalizeFirstLetter = (str: string) => {
	return str && str.length ? str.charAt(0).toUpperCase() + str.slice(1) : str;
};

export const generateRandomNumber = (min: number, max: number) => {
	return Math.floor(min + Math.random() * (max + 1 - min));
};

export const convertIntoFormData = (data: Data): FormData => {
	const formData = new FormData();

	Object.keys(data).forEach((item: string) => {
		const itemValue = data[item];
		if (itemValue !== undefined) {
			if (item === "images" && Array.isArray(itemValue)) {
				itemValue.forEach((imageData: string) => {
					// Assuming imageData is a base64 string or a local file path
					formData.append(item, imageData);
				});
			} else {
				formData.append(item, !isAndroid() ? itemValue : itemValue.toString());
			}
		}
	});

	return formData;
};
export const isEmpty = (obj: Array<object>) => {
	return obj && Object.keys(obj).length === 0 && obj.constructor === Object;
};

export const generateUUID = () => {
	return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
		const r = (Math.random() * 16) | 0;
		const v = c === "x" ? r : (r & 0x3) | 0x8;
		return v.toString(16);
	});
};

export const mergeObjects = (...objects: Array<object>) => {
	return Object.assign({}, ...objects);
};

export const deepClone = <T>(obj: T): T => {
	if (obj === null || typeof obj !== "object") {
		return obj;
	}

	let clone: T;

	if (Array.isArray(obj)) {
		clone = [] as unknown as T;
	} else {
		clone = {} as unknown as T;
	}
	for (const key in obj) {
		if (Object.prototype.hasOwnProperty.call(obj, key)) {
			clone[key] = deepClone(obj[key]);
		}
	}

	return clone;
};

export const formatTime = (time: number) => {
	return moment.utc(time * 1000).format("HH:mm:ss");
};
export const generateUniqueImageName = (userId: string) => {
	const timestamp = moment().format("YYYYMMDD_HHmmss");
	return `image_${userId}_${timestamp}.jpg`;
};

export const getMainDocumentDirectoryFS = () => {
	if (isAndroid()) {
		return RNFS.DownloadDirectoryPath;
	} else {
		return RNFS.DocumentDirectoryPath;
	}
};

export const isTokenExpired = (token: any) => {
	const decodedToken: any = jwtDecode(token);
	const currentTime = Date.now() / 1000;
	return decodedToken.exp < currentTime;
};

export const formatDuration = (duration: number) => {
	const formattedDuration = moment.utc(duration * 1000).format("m:ss");
	return `${formattedDuration} ${localStrings.courseDetails.min}`;
};
// Ensure this function is correctly implemented

export const downloadFile = async (url: string, documentName: string) => {
	console.log("url", url);

	try {
		const mainDir = getMainDocumentDirectoryFS();
		const folderPath = `${mainDir}/Accquaint`;
		const filePath = `${folderPath}/${documentName}`;

		// Ensure the directory exists
		if (!(await RNFS.exists(folderPath))) {
			await RNFS.mkdir(folderPath);
		}

		// Download the file
		await RNFS.downloadFile({
			fromUrl: url,
			toFile: filePath,
			background: true,
			discretionary: true
		}).promise;
		Alert.alert("Download Complete", `File saved at:\n${filePath}`);
		showSnackbar({title: "File Downloaded Successfully", type: "success"});
	} catch (error) {
		showSnackbar({title: "Something Went Wrong", type: "warning"});
	}
};

export const downloadZipFile = async (url: string, documentName: string) => {
	// Extract the file name from the URL
	const fileName = url.split("/").pop(); // Extract file name
	if (!fileName) {
		Alert.alert("Error", "Failed to extract file name from URL");
		return;
	}

	// Get the correct directory for Android or iOS
	let destinationPath;

	// Use the document directory path on iOS
	destinationPath = isAndroid()
		? RNFS.DownloadDirectoryPath
		: RNFS.DocumentDirectoryPath;
	const mainPath = `${destinationPath}/Accquaint`;
	const finalPath = `${mainPath}/${documentName}`;
	console.log("Destination Path:", destinationPath); // Debug the path
	console.log("🚀  downloadFile  finalPath:", finalPath);

	try {
		if (!(await RNFS.exists(mainPath))) {
			await RNFS.mkdir(mainPath);
		}
		// Start the download
		const result = await RNFS.downloadFile({
			fromUrl: url,
			toFile: finalPath
		}).promise;

		if (result.statusCode === 200) {
			Alert.alert("Download Complete", `File downloaded to: ${finalPath}`);
		} else {
			Alert.alert("Download Failed", "Failed to download the file");
		}
	} catch (error) {
		console.error("Download error:", error);
		Alert.alert("Error", "Something went wrong while downloading the file");
	}
};

export const convertToHHMMSS = (seconds: number) => {
	const duration = moment.duration(seconds, "seconds");
	return moment.utc(duration.asMilliseconds()).format(TIME_FORMAT.HHMMSS);
};

export const formatCustomTime = (value: string, type: string) => {
	switch (type) {
		case TIME_FORMAT.HHMM_AM_PM:
			return moment(value, type);
		default:
			return "";
	}
};

export const optionLabels = ["A", "B", "C", "D"];
