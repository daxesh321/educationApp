import {all, fork} from "redux-saga/effects";
import {watchGetAuth} from "./appState/auth/saga";
import {watchGetFacultyTimeTable} from "./appState/faculty/saga";

const rootSaga = function* () {
	yield all([fork(watchGetAuth), fork(watchGetFacultyTimeTable)]);
};

export default rootSaga;
