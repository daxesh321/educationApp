import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

const getUserDataById = async (payload: any) => {
	return new Promise(async (resolve, reject) => {
		const userId = payload.userId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.USER_ID}${userId}`;
		return requestService
			.callServiceApi(URL, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

export const userService = {
	getUserDataById
};
