import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {ErrorsState, ProfileImageRequestData, ProfileImageUrlData} from "./sliceModel";

export interface UserInitialState {
	profileImageRequestData: ProfileImageRequestData;
	profileImageRequestLoading: boolean;
	profileImageRequestError: ErrorsState;

	getProfileImageUrl: ProfileImageUrlData;
	getProfileImageUrlLoading: boolean;
	getProfileImageUrlError: ErrorsState;
}

const userInitialState: UserInitialState = {
	profileImageRequestData: {
		status: false,
		code: 0,
		message: "",
		result: {
			file: {
				fieldname: "",
				originalname: "",
				encoding: "",
				mimetype: "",
				destination: "",
				filename: "",
				path: "",
				size: 0
			}
		}
	},
	profileImageRequestError: {
		message: "",
		code: 0,
		errorData: {}
	},
	profileImageRequestLoading: false,

	getProfileImageUrl: {
		status: false,
		code: 0,
		message: "",
		result: {
			userPhotoUrl: ""
		}
	},
	getProfileImageUrlError: {
		message: "",
		code: 0,
		errorData: {}
	},
	getProfileImageUrlLoading: false
};

export const userSlice = createSlice({
	name: SLICE_NAME.USER,
	initialState: userInitialState,
	reducers: {
		uploadProfileImageRequest: (state, action) => {
			state.profileImageRequestLoading = true;
			state.profileImageRequestError =
				userInitialState.profileImageRequestError;
		},
		setProfileImageResponse: (state, action) => {
			state.profileImageRequestLoading = false;
			state.profileImageRequestData = action.payload;
			state.profileImageRequestError =
				userInitialState.profileImageRequestError;
		},
		setProfileImageError: (state, action) => {
			state.profileImageRequestLoading = false;
			state.profileImageRequestError = action.payload;
		},
		getProfileImageUrlRequest: state => {
			state.getProfileImageUrlLoading = true;
			state.getProfileImageUrlError = userInitialState.getProfileImageUrlError;
		},
		setProfileImageUrlResponse: (state, action) => {
			state.getProfileImageUrlLoading = false;
			state.getProfileImageUrl = action.payload;
			state.getProfileImageUrlError = userInitialState.getProfileImageUrlError;
		},
		setProfileImageUrlError: (state, action) => {
			state.getProfileImageUrlLoading = false;
			state.getProfileImageUrlError = action.payload;
		}
	}
});

export const {
	uploadProfileImageRequest,
	setProfileImageError,
	setProfileImageResponse,
	getProfileImageUrlRequest,
	setProfileImageUrlError,
	setProfileImageUrlResponse
} = userSlice.actions;
export default userSlice.reducer;
