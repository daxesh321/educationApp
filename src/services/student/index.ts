import {requestHeader} from "@services/requestHeader";
import {REQUEST_METHOD, requestService} from "@services/requestService";
import {API_URL} from "@shared/constant/apiConstants";

interface StudentTimeTablePayload {
	studentId: string;
}

interface StudentPracticeExamListPayload {
	courseModuleIds: Array<string>;
	courseModuleTopicIds: Array<string>;
}

interface OnlineExamListPayload{
	timetableId:string;
	studentId:string;
	startTime:string;
}

interface OnlineExamSubmitPlayload{
	timetableId:string
	startTime:string
	answer:string
}

interface UpdateAcademicDetailsPayload{
	studentId:string;
	academicDetails:Array<object>
}

const getStudentTimeTable = (payload: StudentTimeTablePayload) => {
	return new Promise((resolve, reject) => {
		const studentId = payload.studentId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.STUDENT_TIME_TABLE_DETAILS}${studentId}/timetable`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

const getStudentDetails = (payload: StudentTimeTablePayload) => {
	return new Promise((resolve, reject) => {
		const studentId = payload.studentId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.STUDENT_DETAILS}${studentId}`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

const getStudentCourseDetails = (payload: StudentTimeTablePayload) => {
	return new Promise((resolve, reject) => {
		const studentId = payload.studentId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.STUDENT_COURSE_DETAILS}${studentId}`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

const getStudentFeesDetails = (payload: StudentTimeTablePayload) => {
	return new Promise((resolve, reject) => {
		const studentId = payload.studentId;
		const request = {
			method: REQUEST_METHOD.GET,
			headers: requestHeader.applicationJsonWithoutToken()
		};
		const URL = `${API_URL.STUDENT_FEES_HISTORY_DETAILS}${studentId}`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};



const getPracticeExamList = (payload: StudentPracticeExamListPayload) => {
	return new Promise((resolve, reject) => {
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: payload
		};
		requestService
			.callServiceApi(API_URL.STUDENT_PRACTICE_EXAM_TOPIC_LIST, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

const getOnlineExamList = (payload: OnlineExamListPayload) => {
	return new Promise((resolve, reject) => {
		const timetableId = payload.timetableId;
		const studentId = payload.studentId;
		const startTime = payload.startTime;
		const reqPayload = {
			startTime: startTime
		};
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: reqPayload
		};
		const URL = `${API_URL.STUDENT_ONLINE_EXAM_LIST}${timetableId}/${studentId}`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};
const createStudentFeesOrderId = (payload: any) => {
	return new Promise((resolve, reject) => {
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: payload
		};
		const URL = `${API_URL.CREATE_STUDENT_FEES_ORDER_ID}`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};



const getOnlineExamSubmit = (payload: OnlineExamSubmitPlayload) => {
	return new Promise((resolve, reject) => {
		const timetableId = payload.timetableId;
		const startTime = payload.startTime;
		const answer = payload.answer;
		const reqPayload = {
			answerTime: startTime,
			answer: answer
		};
		const request = {
			method: REQUEST_METHOD.POST,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: reqPayload
		};
		const URL = `${API_URL.STUDENT_ONLINE_EXAM_SUBMIT}${timetableId}`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

const updateAcademicDetails = (payload: UpdateAcademicDetailsPayload) => {
	return new Promise((resolve, reject) => {
		const studentId = payload.studentId;
		const academicDetails = payload.academicDetails;
		const reqPayload = {
			academicDetails: academicDetails
		};
		const request = {
			method: REQUEST_METHOD.PUT,
			headers: requestHeader.applicationJsonWithoutToken(),
			data: reqPayload
		};
		const URL = `${API_URL.STUDENT_UPDATE_ACADEMIC_DETAILS}${studentId}/profile`;
		requestService
			.callServiceApi(URL, request)
			.then(response => resolve(response))
			.catch(error => reject(error));
	});
};

export const studentService = {
	getStudentTimeTable,
	getStudentDetails,
	getStudentCourseDetails,
	getPracticeExamList,
	getOnlineExamList,
	getOnlineExamSubmit,
	updateAcademicDetails,
	getStudentFeesDetails,
	createStudentFeesOrderId
};
