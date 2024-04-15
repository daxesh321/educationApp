import {call, put, takeLatest} from "redux-saga/effects";
import {setUserDataAction, setUserErrorAction} from "./slice";
import {UserActionTypes} from "@redux/actionTypes";
import {userService} from "@services/user";

function* getUserSaga(): Generator<any, void, any> {
	try {
		const user = yield call(userService.getUsersData);
		if (user) {
			yield put(setUserDataAction(user.data));
		}
	} catch (error) {
		yield put(setUserErrorAction(error));
	}
}

export function* watchGetUser(): Generator<any, void, any> {
	yield takeLatest(UserActionTypes.GET_USER_DATA_ACTION, getUserSaga);
}
