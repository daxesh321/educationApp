import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

interface facultyTimeTablePayload {
	facultyId: string;
}

interface facultyAttendanceListPayload {
	facultyId: string;
	timeTableId: string;
}

interface facultyDetailsPayload {
	facultyId: string;
}

const getfacultyTimeTable = async (payload: facultyTimeTablePayload) => {
	return new Promise(async (resolve, reject) => {
		const facultyId = payload.facultyId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.FACULTY_TIME_TABLE}${facultyId}/timetable`;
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

const getfacultyAttendanceList = async (
	payload: facultyAttendanceListPayload
) => {
	return new Promise(async (resolve, reject) => {
		const facultyId = payload.facultyId;
		const timeTableId = payload.timeTableId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.FACULTY_ATTENDANCE_LIST}${facultyId}/${timeTableId}`;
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

const getfacultyDetails = async (payload: facultyDetailsPayload) => {
	return new Promise(async (resolve, reject) => {
		const facultyId = payload.facultyId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.FACULTY_DETAILS}${facultyId}`;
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


const getTakeAttendanceData = (payload: any) => {
	return new Promise((resolve, reject) => {
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: payload
		};
		requestService
			.callServiceApi(API_URL.FACULTY_TAKE_ATTENDANCE, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

export const facultyService = {
	getfacultyTimeTable,
	getfacultyAttendanceList,
	getfacultyDetails,
	getTakeAttendanceData
};
