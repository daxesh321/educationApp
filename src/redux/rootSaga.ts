import {all, fork} from "redux-saga/effects";
import {watchGetAuth} from "./appState/auth/saga";
import {watchGetFaculty} from "./appState/faculty/saga";
import {watchGetUser} from "./appState/user/saga";

const rootSaga = function* () {
	yield all([
		fork(watchGetAuth),
		fork(watchGetFaculty),
		fork(watchGetUser)
	]);
};

export default rootSaga;
