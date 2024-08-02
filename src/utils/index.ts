import moment from "moment";
import {isAndroid} from "./deviceInfo";
import RNFS from 'react-native-fs';
import { jwtDecode } from "jwt-decode";
import localStrings from "@shared/localization";
import { showSnackbar } from "@shared/components/customSnackBar";
import { TIME_FORMAT } from "@shared/constant/appConfig";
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
export const generateUniqueImageName = (userId:string) => {
    const timestamp = moment().format('YYYYMMDD_HHmmss');
    return `image_${userId}_${timestamp}.jpg`;
};

export const getMainDocumentDirectoryFS = () => {
	if (isAndroid()) {
	  return RNFS.DownloadDirectoryPath;
	} else {
	  return RNFS.DocumentDirectoryPath;
	}
  };


export const isTokenExpired = (token:any) => {
	const decodedToken:any = jwtDecode(token)
	const currentTime = Date.now() / 1000
	return decodedToken.exp < currentTime
  }

  export const formatDuration = (duration: number) => {
	const formattedDuration = moment.utc(duration * 1000).format("m:ss");
	return `${formattedDuration} ${localStrings.courseDetails.min}`;
};

export const downloadFile = async (url: string) => {
    try {
        // Extract the file name from the URL
        const fileName = url.split('/').pop();
        if (!fileName) {
            throw new Error('Invalid URL: Unable to extract file name');
        }

        // Define folder and file paths
        const mainDir = getMainDocumentDirectoryFS();
        const folderPath = `${mainDir}/Accquaint`;
        const filePath = `${folderPath}/${fileName}`;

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

        // Notify user of success
        showSnackbar({ title: "File Downloaded Successfully", type: "success" });

    } catch (error) {
        // Notify user of failure
        showSnackbar({ title: "Something Went Wrong", type: "warning" });
    }
};

export const convertToHHMMSS = (seconds: number) => {
	const duration = moment.duration(seconds, "seconds");
	return moment.utc(duration.asMilliseconds()).format(TIME_FORMAT.HHMMSS);
}
export const optionLabels = ["A", "B", "C", "D"];