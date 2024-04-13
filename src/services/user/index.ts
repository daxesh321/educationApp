import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

export const getUsersData = async () => {
	return new Promise(async (resolve, reject) => {
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		return requestService
			.callServiceApi(API_URL.GET_USER_DATA, request)
			.then(response => {
				resolve(response);
			})
			.catch(error => {
				reject(error);
			});
	});
};

export const userService = {
	getUsersData
};
