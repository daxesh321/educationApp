import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

interface facultyTimeTablePayload {
	facultyId: string;
}

interface facultyAttendanceListPayload {
	facultyId: string;
	timeTableId: string;
	batchId:string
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

const getfacultyBillingData = async (payload: { facultyId: string; month: number; year: number }) => {
    return new Promise(async (resolve, reject) => {
        const { facultyId, month, year } = payload; // Destructure payload
        const request = {
            method: REQUEST_METHOD.GET,
            headers: requestHeader.applicationJsonWithoutToken(),
        };

        // Construct the API URL with month and year
        const URL = `${API_URL.FACULTY_BILLING_DATA}${facultyId}/month-wise-billing/?month=${month}&year=${year}`;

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
		const batchId=payload.batchId
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};				
		const URL = `${API_URL.FACULTY_ATTENDANCE_LIST}${facultyId}/${timeTableId}?batchId=${batchId}`;	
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

const updateTakeAttendanceData = (payload: { studentId: string; timetableId: string; isPresent: boolean }) => {
	return new Promise((resolve, reject) => {
	  const { studentId, timetableId, isPresent } = payload;
  
	  // Create the request body with only timetableId and isPresent
	  const requestBody = {
		timetableId,
		isPresent
	  };
  
	  // Define the request object
	  const request = {
		method: REQUEST_METHOD.PUT,
		headers: requestHeader.applicationJsonWithoutToken(),
		data: requestBody // Send only the required data
	  };
  
	  // Call the service API with the studentId in the URL
	  requestService
		.callServiceApi(`${API_URL.FACULTY_UPDATE_ATTENDANCE}${studentId}`, request)
		.then(response => resolve(response))
		.catch(error => reject(error));
	});
  };
  

export const facultyService = {
	getfacultyTimeTable,
	getfacultyAttendanceList,
	getfacultyDetails,
	getTakeAttendanceData,
	getfacultyBillingData,
	updateTakeAttendanceData
};
