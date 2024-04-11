import { call, put, takeLatest } from 'redux-saga/effects';
import { setUserDataAction, setUserErrorAction } from './slice';
import { UserActionTypes } from '@redux/actionTypes';
import { getUsersData } from '@services/user';

interface ResponseGenerator {
  config?: any;
  data?: any;
  headers?: any;
  request?: any;
  status?: number;
  statusText?: string;
}

function* getUserSaga(): Generator<any, void, any> {
  try {
    const user: ResponseGenerator = yield call(getUsersData, '/users');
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
