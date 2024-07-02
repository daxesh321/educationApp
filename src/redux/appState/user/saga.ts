import {call, put, select, takeLatest} from "redux-saga/effects";
import {
	setProfileImageResponse,
	setProfileImageError,
	setProfileImageUrlResponse,
	setProfileImageUrlError
} from "./slice";
import {HTTPS_STATUS_CODE} from "@services/serverErrorCode";
import {UserDataByIdActionTypes} from "@redux/actionTypes";
import {userService} from "@services/user";
import {RootState} from "@redux/configureStore";
import {ProfileImageUrlData} from "./sliceModel";
import {PayloadAction} from "@reduxjs/toolkit";
import { getFormData } from "@utils/imageManager";
import { generateUniqueImageName } from "@utils/index";

export interface profileImagePayload {
	imagePath: string;
}

export function* createUserProfilePicture(
	action: PayloadAction<any>
): Generator<object, void, any> {
	try {
		const userRole: string = yield select(
			(state: RootState) => state.authSlice.roleName
		);	
		const imagePath = action.payload.imagePath;
		const userId = yield select(
			(state: RootState) => state.authSlice.userId
		);
		const imageFileName = generateUniqueImageName(userId)
		const formData = getFormData(imagePath,imageFileName)	
		const reqObj = {
			userId: userId,
			formData: formData,
			userRole:userRole
		};
		const profileImageResponse: any = yield call(
			userService.uploadProfileImage,
			reqObj
		);
		if (profileImageResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setProfileImageResponse(profileImageResponse));
		}
	} catch (error) {
		yield put(setProfileImageError(error));
	}
}

export function* getUserProfilePicture(): Generator<object, void, any> {
	try {
		const userRole: string = yield select(
			(state: RootState) => state.authSlice.roleName
		);

		const studentId = yield select(
			(state: RootState) => state.authSlice.userId
		);
		const profileImageUrlResponse: ProfileImageUrlData = yield call(
			userService.fetchProfileImage,
			{studentId,userRole}
		);
		if (profileImageUrlResponse.code === HTTPS_STATUS_CODE.SUCCESS) {
			yield put(setProfileImageUrlResponse(profileImageUrlResponse));
		}
	} catch (error) {
		yield put(setProfileImageUrlError(error));
	}
}

export function* watchGetUser(): Generator<object, void, void> {
	yield takeLatest(
		UserDataByIdActionTypes.SET_PROFILE_IMAGE_REQUEST,
		createUserProfilePicture
	);
	yield takeLatest(
		UserDataByIdActionTypes.GET_PROFILE_IMAGE_URL_REQUEST,
		getUserProfilePicture
	);
}
