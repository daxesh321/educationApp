import {all, fork} from "redux-saga/effects";
import {watchGetAuth} from "./appState/auth/saga";
import {watchGetFaculty} from "./appState/faculty/saga";
import {watchGetUser} from "./appState/user/saga";
import {watchGetStudent} from "@appState/student/saga"

const rootSaga = function* () {
	yield all([
		fork(watchGetAuth),
		fork(watchGetFaculty),
		fork(watchGetUser),
		fork(watchGetStudent)
	]);
};

export default rootSaga;
