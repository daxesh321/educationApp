import localStrings from "@shared/localization";
import moment from "moment";
import {Platform} from "react-native";

export const capitalizeFirstLetter = (str: string) => {
	return str && str.length ? str.charAt(0).toUpperCase() + str.slice(1) : str;
};

export const generateRandomNumber = (min: number, max: number) => {
	return Math.floor(min + Math.random() * (max + 1 - min));
};

export const convertIntoFormData = (data: any) => {
	let formData = new FormData();
	// here we use key as item

	Object.keys(data).forEach(item => {
		if (item === "images") {
			data[item].forEach((imageData: any) => {
				formData.append(item, imageData);
			});
		} else {
			formData.append(
				item,
				Platform.OS === "ios" ? data[item] : data[item].toString()
			);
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

export const deepClone = (obj: any) => {
	if (obj === null || typeof obj !== "object") {
		return obj;
	}

	let clone: any = Array.isArray(obj) ? [] : {};

	for (let key in obj) {
		if (obj.hasOwnProperty(key)) {
			clone[key] = deepClone(obj[key]);
		}
	}

	return clone;
};

 export const getGreetingMessage = () => {
    const currentTime = moment();
    const currentHour = currentTime.hour();

    if (currentHour >= 5 && currentHour < 12) {
        return localStrings.dashBoard.goodMorning;
    } else if (currentHour >= 12 && currentHour < 17) {
        return localStrings.dashBoard.goodAfternoon;
    } else if (currentHour >= 17 && currentHour < 21) {
        return localStrings.dashBoard.goodEvening;
    } else {
        return localStrings.dashBoard.goodNight;
    }
};