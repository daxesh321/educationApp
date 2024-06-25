import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

const getfacultyTimeTable = async (payload: any) => {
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

const getfacultyAttendanceList = async (payload: any) => {
	return new Promise(async (resolve, reject) => {
		const facultyId = payload.facultyId;
		const timeTableId= payload.timeTableId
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

const getfacultyDetails = async (payload: any) => {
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


const setStudentAttendanceList = async (payload: any) => {
	return new Promise(async (resolve, reject) => {
		const facultyId = payload.facultyId;
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.STUDENT_ATTDENDANCE_LIST}`;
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

export const facultyService = {
	getfacultyTimeTable,
	getfacultyAttendanceList,
	getfacultyDetails
};
