import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";
import {LOGIN_ROLE_ID_TYPE} from "@shared/constant/appConfig";

interface fetchProfileImagPayload {
	studentId: string;
}

const uploadProfileImage = (payload: any) => {
	return new Promise((resolve, reject) => {
		const userRole = payload.userRole;
		const userId = payload.userId;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.multiPartData(),
			data: payload.formData
		};
		let URL: string = "";
		switch (userRole) {
			case LOGIN_ROLE_ID_TYPE.FACULTY:
				URL = `${API_URL.CREATE_FACULTY_PROFILE_PHOTO}${userId}/upload-profile`;
				break;
			case LOGIN_ROLE_ID_TYPE.STUDENT:
				URL = `${API_URL.CREATE_STUDENT_PROFILE_PHOTO}${userId}/upload-profile`;
				break;
			default:
				URL = "";
				break;
		}
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

const fetchProfileImage = (payload: fetchProfileImagPayload) => {
	return new Promise((resolve, reject) => {
		const studentId = payload.studentId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.GET_PROFILE_PHOTO}${studentId}/profile-photo`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

export const userService = {
	uploadProfileImage,
	fetchProfileImage
};
