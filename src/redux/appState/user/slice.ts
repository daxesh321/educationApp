import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {ErrorsState, UserDataByIdResponse} from "./sliceModel";

export interface UserInitialState {
	getUserIdData: UserDataByIdResponse;
	getUserIdLoading: boolean;
	getUserIdError: ErrorsState;
}

const userInitialState: UserInitialState = {
	getUserIdData: {
		status: true,
		code: 200,
		message: "",
		result: {
			user: {
				user_id: "",
				areaId: "",
				cityId: "",
				stateId: "",
				branchId: null,
				role_id: "",
				userName: "",
				userEmail: "",
				userPhone: "",
				userAddress1: "",
				userAddress2: "",
				userPhoto: null,
				userBirthDate: null,
				userGender: null,
				userStatus: ""
			},
			faculty: {
				faculty_id: ""
			}
		}
	},
	getUserIdLoading: false,
	getUserIdError: {
		message: "",
		code: 0,
		errorData: {}
	}
};

export const userSlice = createSlice({
	name: SLICE_NAME.USER,
	initialState: userInitialState,
	reducers: {
		getUserDataById: (state, action) => {
			state.getUserIdLoading = true;
			state.getUserIdError = userInitialState.getUserIdError;
		},
		setUserDataByIdResponse: (state, action) => {
			state.getUserIdLoading = false;
			state.getUserIdData = action.payload;
			state.getUserIdError = userInitialState.getUserIdError;
		},
		setUserDataByIdError: (state, action) => {
			state.getUserIdLoading = false;
			state.getUserIdError = action.payload;
		}
	}
});

export const {getUserDataById, setUserDataByIdResponse, setUserDataByIdError} =
	userSlice.actions;
export default userSlice.reducer;
