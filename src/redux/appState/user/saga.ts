import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setUserDataByIdResponse,
    setUserDataByIdError
} from "./slice";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import { UserDataByIdActionTypes} from "@redux/actionTypes";
import {userService} from "@services/user";
import { RootState } from "@redux/configureStore";
import { UserDataByIdResponse } from "./sliceModel";

export function* getUserDataByUserId(
	
): Generator<object, void, UserDataByIdResponse> {
	
	const userId = yield select(
		(state: RootState) => state.authSlice.verifyEmailData.result.userData.userId
	);
	try {
		const userDataByIdResponse: UserDataByIdResponse = yield call(
			userService.getUserDataById,
			{userId}
		);
		if (userDataByIdResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setUserDataByIdResponse(userDataByIdResponse));
		}
	} catch (error) {
		yield put(setUserDataByIdError(error));
	}
}

export function* watchGetUser(): Generator<object, void, void> {
	yield takeLatest(
		UserDataByIdActionTypes.GET_USER_DATA_BY_ID_REQUEST,
		getUserDataByUserId
	);
}
