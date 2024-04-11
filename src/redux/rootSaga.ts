import { all, fork } from 'redux-saga/effects';
import { watchGetUser } from './appState/user/saga';

const rootSaga = function* () {
  yield all([fork(watchGetUser)]);
};

export default rootSaga;
