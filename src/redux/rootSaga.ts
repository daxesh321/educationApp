import {all, fork} from "redux-saga/effects";
import {watchGetAuth} from "./appState/auth/saga";

const rootSaga = function* () {
	yield all([fork(watchGetAuth)]);
};

export default rootSaga;
