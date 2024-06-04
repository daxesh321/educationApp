import {call, put, takeLatest} from "redux-saga/effects";
import {
	setFacultyTimeTableDataResponse,
	setFacultyTimeTableError
} from "./slice";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {PayloadAction} from "@reduxjs/toolkit";
import {FacultyTimeTableActionTypes} from "@redux/actionTypes";
import {facultyService} from "@services/faculty";
import {FacultyTimeTableDataResponse} from "./responseModel";

interface GetFacultyTimeTablePayload {
	facultyId: string;
}

function* getFacultyTimeTableData(
	action: PayloadAction<GetFacultyTimeTablePayload>
): Generator<object, void, FacultyTimeTableDataResponse> {
	const facultyId = action.payload.facultyId;
	try {
		const facultyTimeTableResponse: FacultyTimeTableDataResponse = yield call(
			facultyService.getfacultyTimeTable,
			{facultyId}
		);
		if (facultyTimeTableResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setFacultyTimeTableDataResponse(facultyTimeTableResponse));
		}
	} catch (error) {
		yield put(setFacultyTimeTableError(error));
	}
}

export function* watchGetFacultyTimeTable(): Generator<object, void, void> {
	yield takeLatest(
		FacultyTimeTableActionTypes.GET_FACULTY_TIMETABLE_DATA_REQUEST,
		getFacultyTimeTableData
	);
}
