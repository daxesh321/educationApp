import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setStudentAcademicDetailsDataError,
	setStudentAcademicDetailsDataResponse,
	setStudentCourseDetailsError,
	setStudentCourseDetailsResponse,
	setStudentDetailsError,
	setStudentDetailsResponse,
	setStudentFeeOrderIdDataError,
	getStudentFeesHistoryDataResponse,
	setStudentFeesOrderIdDataResponse,
	setStudentOnlineExamListError,
	setStudentOnlineExamListResponse,
	setStudentOnlineExamSubmitError,
	setStudentOnlineExamSubmitResponse,
	setStudentPracticeExamListError,
	setStudentPracticeExamListResponse,
	setStudentTimeTableDataResponse,
	setStudentTimeTableError,
	setPaymentCallbackStudentResponse,
	setPaymentCallbackStudentError,
	getStudentFeesHistoryDataRequest,
	setOnlineStudnetEndExamResponse,
	setOnlineStudnetEndExamError,
	setStudentTopicVideoUrlResponse,
	setStudentTopicVideoUrlError,
	setStudentMarkDataResponse,
	setStudentMarkError
} from "./slice";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {RootState} from "@redux/configureStore";
import {PayloadAction} from "@reduxjs/toolkit";
import {
	StudentCourseDetailsResponse,
	StudentFeesHistoryDataResponse,
	StudentMarkResponse,
	StudentProfileResponse,
	StudentTimeTableResponse
} from "./reaponseModel";
import {StudentActionTypes} from "@redux/actionTypes";
import {studentService} from "@services/student";
import NavigatorService from "@navigation/navigationService";
import {SCREENS} from "@shared/constant";
import {showSnackbar} from "@shared/components/customSnackBar";
import {getCurrentTime} from "@utils/dateManager";
import {TIME_FORMAT} from "@shared/constant/appConfig";
import {paymentRequest} from "@utils/razorpayPayment";
import moment from "moment";

interface GetStudentTimeTablePayload {
	studentId: string;
}

function* getStudentTimeTableData(): Generator<object, void, any> {
	try {
		const studentId = yield select(
			(state: RootState) => state.authSlice.userId
		);	
		const studentTimeTableResponse: StudentTimeTableResponse = yield call(
			studentService.getStudentTimeTable,
			{studentId}
		);
		if (studentTimeTableResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setStudentTimeTableDataResponse(studentTimeTableResponse));
		}
	} catch (error) {
		yield put(setStudentTimeTableError(error));
	}
}

function* getStudentCourseVideoUrlData(
	action: PayloadAction<any>
): Generator<object, void, any> {
	try {
		const studentTopicVideoUrlata = {
			shortID: action.payload,
		};	
		const studentCourseVideoUrlResponse: any = yield call(
			studentService.getStudentCourseVideoUrl,
			studentTopicVideoUrlata
		);
		if (studentCourseVideoUrlResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.navigate, SCREENS.TOPIC_VIDEO);
			yield put(
				setStudentTopicVideoUrlResponse(studentCourseVideoUrlResponse)
			);
		}
	} catch (error) {
		yield put(setStudentTopicVideoUrlError(error));
	}
}

function* getStudentMarksData(
	action: PayloadAction<GetStudentTimeTablePayload>
): Generator<object, void, any> {
	const studentId = yield select((state: RootState) => state.authSlice.userId);
	
	try {
		const studentMarksResponse: StudentMarkResponse = yield call(
			studentService.getStudentMarks,
			{studentId}
		);		
		if (studentMarksResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setStudentMarkDataResponse(studentMarksResponse));
		}
	} catch (error) {		
		yield put(setStudentMarkError(error));
	}
}

function* getStudentDetailsData(
	action: PayloadAction<GetStudentTimeTablePayload>
): Generator<object, void, any> {
	const studentId = yield select((state: RootState) => state.authSlice.userId);
	try {
		const studentDetailsResponse: StudentProfileResponse = yield call(
			studentService.getStudentDetails,
			{studentId}
		);
		if (studentDetailsResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setStudentDetailsResponse(studentDetailsResponse));
		}
	} catch (error) {
		yield put(setStudentDetailsError(error));
	}
}

function* getStudentCourseDetailsData(
	action: PayloadAction<GetStudentTimeTablePayload>
): Generator<object, void, any> {
	const studentId = yield select((state: RootState) => state.authSlice.userId);
	try {
		const studentCourseResponse: StudentCourseDetailsResponse = yield call(
			studentService.getStudentCourseDetails,
			{studentId}
		);
		if (studentCourseResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setStudentCourseDetailsResponse(studentCourseResponse));
		}
	} catch (error) {
		yield put(setStudentCourseDetailsError(error));
	}
}

function* getStudentFeesHistoryData(
	action: PayloadAction<any>
): Generator<object, void, any> {
	const studentId = yield select((state: RootState) => state.authSlice.userId);
	try {
		const StudentFeesHistoryDataResponse: StudentFeesHistoryDataResponse =
			yield call(studentService.getStudentFeesDetails, {studentId});
		if (StudentFeesHistoryDataResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(
				getStudentFeesHistoryDataResponse(StudentFeesHistoryDataResponse)
			);
		}
	} catch (error) {
		yield put(setStudentCourseDetailsError(error));
	}
}

function* getStudentPracticeExamListData(
	action: PayloadAction<any>
): Generator<object, void, any> {
	try {
		const practiceExamData = {
			courseModuleIds: action.payload.selectedItems.courseModuleIds,
			courseModuleTopicIds: action.payload.selectedItems.courseModuleTopicIds
		};
		const studentPracticeExamListResponse: any = yield call(
			studentService.getPracticeExamList,
			practiceExamData
		);
		if (studentPracticeExamListResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.navigate, SCREENS.MCQ_EXAM, {
				title: action.payload.selectedModuleName
			});
			yield put(
				setStudentPracticeExamListResponse(studentPracticeExamListResponse)
			);
		}
	} catch (error) {
		yield put(setStudentPracticeExamListError(error));
	}
}

function* getStudentOnlineExamListData(
	action: PayloadAction<any>
): Generator<object, void, any> {
	try {
		const studentId = yield select(
			(state: RootState) => state.authSlice.userId
		);
		const reqObj = {
			studentId: studentId,
			timetableId: action.payload.timetableId,
			startTime: getCurrentTime(TIME_FORMAT.HHMM_AM_PM)
		};	
		const studentOnlineExamListResponse: any = yield call(
			studentService.getOnlineExamList,
			reqObj
		);


		const obj = {
			currentTime: moment(),
			endTime: action.payload.endTime,
			title: action.payload.title
		};
		if (studentOnlineExamListResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield call(NavigatorService.navigate, SCREENS.ONLINE_MCQ_EXAM, obj);
			yield put(
				setStudentOnlineExamListResponse(studentOnlineExamListResponse)
			);
		}
	} catch (error) {
		yield put(setStudentOnlineExamListError(error));
	}
}

function* createStudentFeesOrderIdData(
	action: PayloadAction<any>
): Generator<object, void, any> {
	try {
		const studentId = yield select(
			(state: RootState) => state.authSlice.userId
		);
		const studentPaymentId = action.payload.studentPaymentId;
		const amount = action.payload.amount;
		const reqObj = {
			studentId: studentId,
			studentPaymentId: studentPaymentId
		};
		const createStudentFeesOrderIdResponse: any = yield call(
			studentService.createStudentFeesOrderId,
			reqObj
		);
		if (createStudentFeesOrderIdResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(
				setStudentFeesOrderIdDataResponse(createStudentFeesOrderIdResponse)
			);
			const paymentCallback = yield call(
				paymentRequest,
				createStudentFeesOrderIdResponse.result.orderId,
				amount
			);
			yield call(handleRezorpayPaymentCallbackData,paymentCallback);
		}
	} catch (error) {
		yield put(setStudentFeeOrderIdDataError(error));
	}
}
function* getStudentSubmitOnlinExamData(
    action: PayloadAction<any>
): Generator<object, void, any> {
    try {
        const reqObj = {
            remainingTime: action.payload.remainingTime, // Updated field
            answerTime: action.payload.answerTime,
            answer: action.payload.answer,
			timetableId: action.payload.timetableId 
        };
		
        const studentOnlineSubmitExamResponse: any = yield call(
            studentService.getOnlineExamSubmit,
            reqObj
        );	
        if (studentOnlineSubmitExamResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
            yield put(
                setStudentOnlineExamSubmitResponse(studentOnlineSubmitExamResponse.result)
            );
        }
    } catch (error) {		
        yield put(setStudentOnlineExamSubmitError(error));
    }
}

function* updateStudentAcademicDetailsData(
	action: PayloadAction<any>
): Generator<object, void, any> {
	try {
		const studentId = yield select(
			(state: RootState) => state.authSlice.userId
		);
		const reqObj = {
			academicDetails: action.payload.academicDetails,
			studentId: studentId
		};
		const updatedAcademicDetailResponse: any = yield call(
			studentService.updateAcademicDetails,
			reqObj
		);
		if (updatedAcademicDetailResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(
				setStudentAcademicDetailsDataResponse(updatedAcademicDetailResponse)
			);
			yield call(showSnackbar, {
				title: updatedAcademicDetailResponse.message,
				type: "success"
			});
		}
	} catch (error) {
		yield put(setStudentAcademicDetailsDataError(error));
	}
}

function* handleRezorpayPaymentCallbackData(
	action: any
): Generator<object, void, any> {
	try {
	
		const reqObj = {
			razorpay_order_id: action.razorpay_order_id,
			razorpay_payment_id: action.razorpay_payment_id,
			razorpay_signature: action.razorpay_signature,
			paymentOn: moment()
		};
		const paymnetCallbackResponse: any = yield call(
			studentService.handleRezorpayPaymentCallbackDetails,
			reqObj
		);
		if (paymnetCallbackResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setPaymentCallbackStudentResponse(paymnetCallbackResponse));
			yield put(getStudentFeesHistoryDataRequest())
			yield call(showSnackbar, {
				title: paymnetCallbackResponse.message,
				type: "success"
			});
		}
	} catch (error) {
		yield put(setPaymentCallbackStudentError(error));
	}
}

function* handlestudnetOnlineExamData(
	action: any
): Generator<object, void, any> {
	try {
	
		const reqObj = {
			timetableId: action.payload.timetableId,
			endExam: action.payload.endExam,
		};		
		const studnetOnlineEndExamResponse: any = yield call(
			studentService.handleStudentOnlineEndExam,
			reqObj
		);
		if (studnetOnlineEndExamResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setOnlineStudnetEndExamResponse(studnetOnlineEndExamResponse));
		
		}
	} catch (error) {		
		yield put(setOnlineStudnetEndExamError(error));
	}
}

export function* watchGetStudent(): Generator<object, void, void> {
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_TIMETABLE_DATA_REQUEST,
		getStudentTimeTableData
	);
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_DETAILS_DATA_REQUEST,
		getStudentDetailsData
	);
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_COURSE_DETAILS_DATA_REQUEST,
		getStudentCourseDetailsData
	);
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_PRACTICE_EXAM_LIST_REQUEST,
		getStudentPracticeExamListData
	);
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_ONLINE_EXAM_LIST_REQUEST,
		getStudentOnlineExamListData
	);
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_ONLINE_EXAM_SUBMIT_REQUEST,
		getStudentSubmitOnlinExamData
	);
	yield takeLatest(
		StudentActionTypes.GET_UPDATE_STUDENT_ACADEMIC_DETAILS_REQUEST,
		updateStudentAcademicDetailsData
	);
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_FEES_HISTORY_DATA_REQUEST,
		getStudentFeesHistoryData
	);
	yield takeLatest(
		StudentActionTypes.CREATE_STUDENT_FEES_ORDER_ID_DATA_REQUEST,
		createStudentFeesOrderIdData
	);
	yield takeLatest(
		StudentActionTypes.SET_PAYMENT_CALLBACK_STUNDENT_REQUEST,
		handleRezorpayPaymentCallbackData
	);
	yield takeLatest(
		StudentActionTypes.SET_STUNDENT_ONLINE_END_EXAM_REQUEST,
		handlestudnetOnlineExamData
	);
	yield takeLatest(
		StudentActionTypes.CREATE_STUDENT_TOPIC_VIDEO_REQUEST,
		getStudentCourseVideoUrlData
	);
	yield takeLatest(
		StudentActionTypes.GET_STUDENT_MARK_DATA_REQUEST,
		getStudentMarksData
	);
}
