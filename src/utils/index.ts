import localStrings from "@shared/localization";
import moment from "moment";
import {Platform} from "react-native";
import { isAndroid } from "./deviceInfo";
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
                formData.append(
                    item,
                   !isAndroid() ? itemValue : itemValue.toString()
                );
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