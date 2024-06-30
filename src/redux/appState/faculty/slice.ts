import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {
	ErrorsState,
	FacultyAttendanceListDataState,
	FacultyTimeTableDataState,
	FacultyDetailsDataState
} from "./sliceModel";

export interface FacultyInitialState {
	facultyTimeTableData: FacultyTimeTableDataState;
	facultyTimeTableLoading: boolean;
	facultyTimeTableError: ErrorsState;
	facultyAttendanceListData: FacultyAttendanceListDataState;
	facultyAttendanceListLoading: boolean;
	facultyAttendanceListError: ErrorsState;
	facultyDetailsData: FacultyDetailsDataState;
	facultyDetailsLoading: boolean;
	facultyDetailsError: ErrorsState;
}

const facultyInitialState: FacultyInitialState = {
	facultyTimeTableData: {
		status: false,
		code: 0,
		message: "",
		result: [
			{
				lectureTimeTableId: "",
				branchClassroomId: "",
				batchId: "",
				type: "",
				startTime: "",
				endTime: "",
				date: "",
				branch: {
					branchId: "",
					branchName: "",
					state: {
						state_id: "",
						state_name: ""
					},
					city: {
						city_id: "",
						city_name: "",
						state_id: ""
					},
					area: {
						area_id: "",
						area_name: "",
						city_id: ""
					}
				},
				faculty: {
					facultyId: "",
					user: {
						facultyName: ""
					}
				},
				courseModule: {
					moduleId: "",
					moduleName: "",
					courseDetails: {
						courseName: "",
						courseId: ""
					}
				}
			}
		]
	},
	facultyTimeTableLoading: false,
	facultyTimeTableError: {
		message: "",
		code: 0,
		errorData: {}
	},
	facultyAttendanceListData: {
		status: true,
		code: 200,
		message: "",
		result: {
			studentList: [
				{
					studentId: "",
					studentName: ""
				}
			],
			timetableIds: []
		}
	},
	facultyAttendanceListError: {
		message: "",
		code: 0,
		errorData: {}
	},
	facultyAttendanceListLoading: false,
	facultyDetailsData: {
		status: false,
		code: 0,
		message: "",
		result: {
			facultyId: "",
			userId:"",
			facultyAbout: "",
			bankName:"",
			accountNo: "",
			ifscCode:"",
			branchName: "",
			faculty_billings: [
				{
					facultyBillingId: "",
					billingDate: "",
					amount: "",
				},
				{
					facultyBillingId: "",
					billingDate:"",
					amount: "",
				},
				{
					facultyBillingId: "",
					billingDate: "",
					amount:"",
				}
			],
			areaId: "",
			cityId:"",
			stateId: "",
			branchId: null,
			userRole:"",
			userName: "",
			userEmail:"",
			userPhone:"",
			userAddress1:"",
			userPhoto: null,
			userBirthDate: null,
			userGender: null,
			userStatus: "",
			state: {
				stateName: "",
			},
			city: {
				cityName:"",
			},
			area: {
				areaName:"",
			},
			totalBillingAmount:1
		}
	},
	facultyDetailsLoading: false,
	facultyDetailsError: {
		message: "",
		code: 0,
		errorData: {}
	}
};

export const facultySlice = createSlice({
	name: SLICE_NAME.FACULTY,
	initialState: facultyInitialState,
	reducers: {
		getFacultyTimeTableByIdRequest: state => {
			state.facultyTimeTableLoading = true;
			state.facultyTimeTableError = facultyInitialState.facultyTimeTableError;
		},
		setFacultyTimeTableDataResponse: (state, action) => {
			state.facultyTimeTableLoading = false;
			state.facultyTimeTableData = action.payload;
			state.facultyTimeTableError = facultyInitialState.facultyTimeTableError;
		},
		setFacultyTimeTableError: (state, action) => {
			state.facultyTimeTableLoading = false;
			state.facultyTimeTableError = action.payload;
		},
		getFacultyAttendanceListRequest: (state, action) => {
			state.facultyAttendanceListLoading = true;
			state.facultyAttendanceListError =
				facultyInitialState.facultyAttendanceListError;
		},
		setFacultyAttendanceListResponse: (state, action) => {
			state.facultyAttendanceListLoading = false;
			state.facultyAttendanceListData = action.payload;
			state.facultyAttendanceListError =
				facultyInitialState.facultyAttendanceListError;
		},
		setFacultyAttendanceListError: (state, action) => {
			state.facultyAttendanceListLoading = false;
			state.facultyAttendanceListError = action.payload;
		},
		getFacultyDetailsRequest: state => {
			state.facultyDetailsLoading = true;
			state.facultyDetailsError = facultyInitialState.facultyDetailsError;
		},
		setFacultyDetailsResponse: (state, action) => {
			state.facultyDetailsLoading = false;
			state.facultyDetailsData = action.payload;
			state.facultyDetailsError = facultyInitialState.facultyDetailsError;
		},
		setFacultyDetailsError: (state, action) => {
			state.facultyDetailsLoading = false;
			state.facultyDetailsError = action.payload;
		}
	}
});

export const {
	getFacultyTimeTableByIdRequest,
	setFacultyTimeTableDataResponse,
	setFacultyTimeTableError,
	getFacultyAttendanceListRequest,
	setFacultyAttendanceListError,
	setFacultyAttendanceListResponse,
	getFacultyDetailsRequest,
	setFacultyDetailsResponse,
	setFacultyDetailsError,
	
} = facultySlice.actions;
export default facultySlice.reducer;
