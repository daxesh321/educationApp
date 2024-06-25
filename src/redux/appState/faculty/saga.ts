import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	getFacultyAttendanceListRequest,
	setFacultyAttendanceListError,
	setFacultyAttendanceListResponse,
	setFacultyDetailsResponse,
	setFacultyTDetailsError,
	setFacultyTimeTableDataResponse,
	setFacultyTimeTableError
} from "./slice";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {FacultyActionTypes} from "@redux/actionTypes";
import {facultyService} from "@services/faculty";
import {FacultyAttendanceListDataResponse, FacultyTimeTableDataResponse,FacultyDetailsDataResponse} from "./responseModel";
import { getUserDataByUserId } from "../user/saga";
import { RootState } from "@redux/configureStore";
import { PayloadAction } from "@reduxjs/toolkit";

interface GetFacultyAttendancePayload{
	timeTableId:string
}

function* getFacultyTimeTableData(): Generator<object, void, FacultyTimeTableDataResponse> {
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


function* getFacultyAttendanceListData(
	action: PayloadAction<GetFacultyAttendancePayload>
): Generator<object, void, FacultyAttendanceListDataResponse> {
	try {
		
		const facultyId = yield select((state: RootState) => state.authSlice.userId);
		const timeTableId = action.payload.timeTableId		
		const facultyAttendanceListResponse: FacultyAttendanceListDataResponse = yield call(
			facultyService.getfacultyAttendanceList,
			{facultyId,timeTableId}
		);	
		if (facultyAttendanceListResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setFacultyAttendanceListResponse(facultyAttendanceListResponse));
		}
	} catch (error) {
		yield put(setFacultyAttendanceListError(error));
	}
}

function* getFacultyDetailsData(
): Generator<object, void, FacultyDetailsDataResponse> {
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
		yield put(setFacultyTDetailsError(error));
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
}

