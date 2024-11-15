import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setFacultyAttendanceListError,
	setFacultyAttendanceListResponse,
	setFacultyBillingDataResponse,
	setFacultyBillingError,
	setFacultyAttendanceUpdateListResponse,
	setFacultyDetailsError,
	setFacultyDetailsResponse,
	setFacultyTimeTableDataResponse,
	setFacultyTimeTableError,
	setTakeAttendanceError,
	setTakeAttendanceResponse
} from "./slice";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {FacultyActionTypes} from "@redux/actionTypes";
import {facultyService} from "@services/faculty";
import {FacultyAttendanceListDataResponse, FacultyTimeTableDataResponse,FacultyDetailsDataResponse, TakeAttendanceDataResponse} from "./responseModel";
import { RootState } from "@redux/configureStore";
import { PayloadAction } from "@reduxjs/toolkit";
import { showSnackbar } from "@shared/components/customSnackBar";
import localStrings from "@shared/localization";

interface GetFacultyAttendancePayload{
	timeTableId:string
	batchId:string
}

function* getFacultyTimeTableData(): Generator<object, void, any> {
    try {
        const facultyId = yield select((state: RootState) => state.authSlice.userId);

        const facultyTimeTableResponse: FacultyTimeTableDataResponse = yield call(
            facultyService.getfacultyTimeTable,
            { facultyId }
        );	
        if (facultyTimeTableResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
            yield put(setFacultyTimeTableDataResponse(facultyTimeTableResponse));
        }
    } catch (error) {
        yield put(setFacultyTimeTableError(error));
    }
}


function* getFacultyBillingData(action: { type: string; payload: { month: number; year: number } }): Generator<object, void, any> {
    try {
        const facultyId = yield select((state: RootState) => state.authSlice.userId);
		
        // Call the updated service function with facultyId, month, and year
        const facultyBillingResponse = yield call(
            facultyService.getfacultyBillingData,
            { facultyId, month: action.payload.month, year: action.payload.year }
        );
        if (facultyBillingResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
            yield put(setFacultyBillingDataResponse(facultyBillingResponse));
        }
    } catch (error) {
        yield put(setFacultyBillingError(error));
    }
}



function* getFacultyAttendanceListData(
	action: PayloadAction<GetFacultyAttendancePayload>
): Generator<object, void, any> {
	try {
		
		const facultyId = yield select((state: RootState) => state.authSlice.userId);		
		const timeTableId = action.payload.timeTableId		
		const batchId= action.payload.batchId	
		const facultyAttendanceListResponse: FacultyAttendanceListDataResponse = yield call(
			facultyService.getfacultyAttendanceList,
			{facultyId,timeTableId,batchId}
		);	
		if (facultyAttendanceListResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setFacultyAttendanceListResponse(facultyAttendanceListResponse));
		}
	} catch (error) {
		yield put(setFacultyAttendanceListError(error));
	}
}

function* takeStudentAttendanceData(
	action: PayloadAction<any>
): Generator<object, void, TakeAttendanceDataResponse> {
	try {
		const attendanceData = action.payload;
		const takeAttendanceResponse: any = yield call(
			facultyService.getTakeAttendanceData,
			attendanceData
		);
		if (takeAttendanceResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			
			yield put(
				setTakeAttendanceResponse(takeAttendanceResponse)
			);
			yield call(showSnackbar,{title:localStrings.attendance.submitAttendanceSuccessfully,type:'success'})
		}

	} catch (error) {
		yield put(setTakeAttendanceError(error));
	}
}


function* updateStudentAttendanceData(
	action: PayloadAction<{ studentId: string; timetableId: string; isPresent: boolean }>
  ): Generator<object, void, any> {
	try {
	  const { studentId, timetableId, isPresent } = action.payload;
  
	  // Make the API call, passing studentId in the URL and timetableId, isPresent in the body
	  const updateAttendanceResponse: any = yield call(
		facultyService.updateTakeAttendanceData, // studentId as URL parameter
		{ studentId,timetableId, isPresent } // Pass timetableId and isPresent in the request body
	  );  
	  if (updateAttendanceResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
		yield put(setFacultyAttendanceUpdateListResponse(updateAttendanceResponse));
		yield call(showSnackbar, {
		  title: localStrings.attendance.submitAttendanceSuccessfully,
		  type: 'success',
		});
	  }
	} catch (error) {
	  yield put(setTakeAttendanceError(error));
	}
  }
  


function* getFacultyDetailsData(
): Generator<object, void, any> {
	const facultyId = yield select((state: RootState) => state.authSlice.userId);
	try {
		const facultyDetailsResponse: FacultyDetailsDataResponse = yield call(
			facultyService.getfacultyDetails,
			{facultyId}
		);
		if (facultyDetailsResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setFacultyDetailsResponse(facultyDetailsResponse));
		}
	} catch (error) {
		yield put(setFacultyDetailsError(error));
	}
}


export function* watchGetFaculty(): Generator<object, void, void> {
	yield takeLatest(
		FacultyActionTypes.GET_FACULTY_TIMETABLE_DATA_REQUEST,
		getFacultyTimeTableData,
		
	);
	yield takeLatest(
		FacultyActionTypes.GET_FACULTY_ATTENDANCE_LIST_DATA_REQUEST,
		getFacultyAttendanceListData
	);
	yield takeLatest(
		FacultyActionTypes.GET_FACULTY_DETAILS_DATA_REQUEST,
		getFacultyDetailsData
	)
	yield takeLatest(
		FacultyActionTypes.GET_TAKE_ATTENDANCE_REQUEST,
		takeStudentAttendanceData
	)
	yield takeLatest(
		FacultyActionTypes.GET_FACULTY_BILLIMG_DATA_REQUEST,
		getFacultyBillingData
	)
	yield takeLatest(
		FacultyActionTypes.UPDATE__ATTENDANCE_REQUEST,
		updateStudentAttendanceData
	)

}

