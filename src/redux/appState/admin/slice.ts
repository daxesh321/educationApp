import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";

import { ErrorsState } from "./sliceModal";

export interface AdminInitialState {
	adminDashboardData: any;
	adminDashboardLoading: boolean;
	adminDashboardError: ErrorsState;

	
}

const adminInitialState: AdminInitialState = {
	adminDashboardData: {
		status: false,
	code: 0,
	message: "",
	result: {
		walkinFollowUpsCount:  "",
		totalStudentsCount: "",
		totalFeesDueCount: "",
		totalFacultyCount:  "",
		courseWiseEnrollment: [
			{
				course_name:  "",
				enrollment_count:  "",
			},
			
		],
		todaysBirthdays: [],
		totalCollectionMonthWise: [
			{
				month: "",
				total_collection:1,
			},
			
		],
		inquiriesMonthWise: [
			{
				month:  "",
				telephonic_inquiries_count:  "",
				walkin_inquiries_count:  "",
				enrollments_count:  "",
			},
			
		],
	},
	},
	adminDashboardLoading: false,
	adminDashboardError: {
		message: "",
		code: 0,
		errorData: {}
	},

};

export const adminSlice = createSlice({
	name: SLICE_NAME.ADMIN,
	initialState: adminInitialState,
	reducers: {
		getadminDashboardRequest: state => {
			state.adminDashboardLoading = true;
			state.adminDashboardError = adminInitialState.adminDashboardError;
		},
		setadminDashboardDataResponse: (state, action) => {
			state.adminDashboardLoading = false;
			state.adminDashboardData = action.payload;
			state.adminDashboardError = adminInitialState.adminDashboardError;
		},
		setadminDashboardDataError: (state, action) => {
			state.adminDashboardLoading = false;
			state.adminDashboardError = action.payload;
		},
		

	}
});

export const {
	getadminDashboardRequest,
	setadminDashboardDataError,
	setadminDashboardDataResponse
	
} = adminSlice.actions;
export default adminSlice.reducer;
