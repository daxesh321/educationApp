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
export const apiExceptions = (error: any) => {
	switch (error.status) {
		case 404:
			console.log("Not Found", error);
			Promise.reject(error);
			break;
		case 400:
			console.log("Bad Request", error);
			Promise.reject(error);
			break;
		case 401:
			console.log("Unauthorized", error);
			Promise.reject(error);
			break;
		case 403:
			//token has expired renew the token here
			console.log("Forbidden", error);
			Promise.reject(error);
			break;
		default:
			console.log("<----error---->", error);
			Promise.reject(error);
			break;
	}
};
export const isEmpty = (obj: any) => {
	return obj && Object.keys(obj).length === 0 && obj.constructor === Object;
};

export const generateUUID = () => {
	return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
		const r = (Math.random() * 16) | 0;
		const v = c === "x" ? r : (r & 0x3) | 0x8;
		return v.toString(16);
	});
};

export const mergeObjects = (...objects: any) => {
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
