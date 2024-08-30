import {all, fork} from "redux-saga/effects";
import {watchGetAuth} from "./appState/auth/saga";
import {watchGetFaculty} from "./appState/faculty/saga";
import {watchGetUser} from "./appState/user/saga";
import {watchGetStudent} from "@appState/student/saga"
import { watchAdmin } from "./appState/admin/saga";

const rootSaga = function* () {
	yield all([
		fork(watchGetAuth),
		fork(watchGetFaculty),
		fork(watchGetUser),
		fork(watchGetStudent),
		fork(watchAdmin)
	]);
};

export default rootSaga;
