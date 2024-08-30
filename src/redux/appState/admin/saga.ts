import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setadminDashboardDataError,
	setadminDashboardDataResponse,
} from "./slice";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {AdminActionTypes} from "@redux/actionTypes";
import { adminService } from "@services/admin";

function* getAdminDashboarDetailsData(): Generator<object, void, any> {
	try {
		
		const adminDashboardResponse: any = yield call(
			adminService.getAdminDashboardData
		);
		if (adminDashboardResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setadminDashboardDataResponse(adminDashboardResponse));
		}
	} catch (error) {
		yield put(setadminDashboardDataError(error));
	}
}

export function* watchAdmin(): Generator<object, void, void> {
	yield takeLatest(
		AdminActionTypes.GET_ADMIN_DASHBOARD_DATA_REQUEST,
		getAdminDashboarDetailsData
	);
	
}
