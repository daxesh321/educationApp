import {all, fork} from "redux-saga/effects";
import {watchGetAuth} from "./appState/auth/saga";
import {watchGetFacultyTimeTable} from "./appState/faculty/saga";
import {watchGetUser} from "./appState/user/saga";

const rootSaga = function* () {
	yield all([
		fork(watchGetAuth),
		fork(watchGetFacultyTimeTable),
		fork(watchGetUser)
	]);
};

export default rootSaga;
