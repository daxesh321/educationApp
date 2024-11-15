import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {
	ErrorsState,
	FacultyAttendanceListDataState,
	FacultyTimeTableDataState,
	FacultyDetailsDataState,
	FacultyAttendanceUpdateListDataState
} from "./sliceModel";
import {FacultyBillingDataResponse, TakeAttendanceDataResponse} from "./responseModel";

export interface FacultyInitialState {
	facultyTimeTableData: FacultyTimeTableDataState;
	facultyTimeTableLoading: boolean;
	facultyTimeTableError: ErrorsState;
	facultyAttendanceListData: FacultyAttendanceListDataState;
	facultyAttendanceListLoading: boolean;
	facultyAttendanceListError: ErrorsState;

	facultyAttendanceUpdateListData: FacultyAttendanceUpdateListDataState;
	facultyAttendanceUpdateListLoading: boolean;
	facultyAttendanceUpdateListError: ErrorsState;

	facultyDetailsData: FacultyDetailsDataState;
	facultyDetailsLoading: boolean;
	facultyDetailsError: ErrorsState;
	takeAttendanceData: TakeAttendanceDataResponse;
	takeAttendanceError: ErrorsState;
	takeAttendanceLoading: boolean;
	facultyBillingData:FacultyBillingDataResponse ;
	facultyBillingLoading: boolean;
	facultyBillingError: ErrorsState;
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

	facultyBillingData: {
		status: false,
		code: 1,
		message: "",
		result: {
			facultyInfo: {
				userName: "",
				userPhoto: null,
				userEmail: ""
			},
			timeTable: [
				{
					month: "",
					totalHours: 1,
					totalAmount: 1,
					lectureCount: 1,
					lectureTimeTableId: "",
					branchClassroomId: "",
					batchId: "",
					type: "",
					date: "",
					moduleId: "",
					moduleName: "",
					courseName: "",
					courseId: "",
					branchId: "",
					branchName: "",
					amount: 1,
					facultyName: "",
					isPaid: false,
					totalAmountForMonth: 1
				}
			]
		}
	},
	facultyBillingLoading: false,
	facultyBillingError: {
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
			takeAttendance:false,
			timetableIds: []
		}
	},
	facultyAttendanceListError: {
		message: "",
		code: 0,
		errorData: {}
	},
	facultyAttendanceListLoading: false,


	facultyAttendanceUpdateListData: {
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
	facultyAttendanceUpdateListError: {
		message: "",
		code: 0,
		errorData: {}
	},
	facultyAttendanceUpdateListLoading: false,

	facultyDetailsData: {
		status: false,
		code: 0,
		message: "",
		result: {
			facultyId: "",
			userId: "",
			facultyAbout: "",
			bankName: "",
			accountNo: "",
			ifscCode: "",
			branchName: "",
			faculty_billings: [
				{
					facultyBillingId: "",
					billingDate: "",
					amount: ""
				},
				{
					facultyBillingId: "",
					billingDate: "",
					amount: ""
				},
				{
					facultyBillingId: "",
					billingDate: "",
					amount: ""
				}
			],
			areaId: "",
			cityId: "",
			stateId: "",
			branchId: null,
			userRole: "",
			userName: "",
			userEmail: "",
			userPhone: "",
			userAddress1: "",
			userPhoto: null,
			userBirthDate: null,
			userGender: null,
			userStatus: "",
			state: {
				stateName: ""
			},
			city: {
				cityName: ""
			},
			area: {
				areaName: ""
			},
			totalBillingAmount: 1
		}
	},
	facultyDetailsLoading: false,
	facultyDetailsError: {
		message: "",
		code: 0,
		errorData: {}
	},
	takeAttendanceData: {
		code: 0,
		message: "",
		result: [],
		status: false
	},
	takeAttendanceError: {
		message: "",
		code: 0,
		errorData: {}
	},
	takeAttendanceLoading: false,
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

		getFacultyBillingRequest: (state,action) => {
			state.facultyBillingLoading = true;
			state.facultyBillingError = facultyInitialState.facultyBillingError;
		},
		setFacultyBillingDataResponse: (state, action) => {
			state.facultyBillingLoading = false;
			state.facultyBillingData = action.payload;
			state.facultyBillingError = facultyInitialState.facultyBillingError;
		},
		setFacultyBillingError: (state, action) => {
			state.facultyBillingLoading = false;
			state.facultyBillingError = action.payload;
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





		getFacultyAttendanceUpdateListRequest: (state, action) => {
			
			state.facultyAttendanceUpdateListLoading = true;
			state.facultyAttendanceUpdateListError =
				facultyInitialState.facultyAttendanceUpdateListError;
		},
		setFacultyAttendanceUpdateListResponse: (state, action) => {
			state.facultyAttendanceUpdateListLoading = false;
			state.facultyAttendanceUpdateListData = action.payload;
			state.facultyAttendanceUpdateListError =
				facultyInitialState.facultyAttendanceUpdateListError;
		},
		setFacultyAttendanceUpdateListError: (state, action) => {
			state.facultyAttendanceUpdateListLoading = false;
			state.facultyAttendanceUpdateListError = action.payload;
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
		},
		getTakeAttendenceRequest: (state, action) => {
			state.takeAttendanceLoading = true;
			state.takeAttendanceError = facultyInitialState.takeAttendanceError;
		},
		setTakeAttendanceResponse: (state, action) => {
			state.takeAttendanceLoading = false;
			state.takeAttendanceData = action.payload;
			state.takeAttendanceError = facultyInitialState.takeAttendanceError;
		},
		setTakeAttendanceError: (state, action) => {
			state.takeAttendanceLoading = false;
			state.takeAttendanceError = action.payload;
		},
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
	getTakeAttendenceRequest,
	setTakeAttendanceError,
	setTakeAttendanceResponse,
	getFacultyBillingRequest,
	setFacultyBillingDataResponse,
	setFacultyBillingError,
	getFacultyAttendanceUpdateListRequest,
	setFacultyAttendanceUpdateListError,
	setFacultyAttendanceUpdateListResponse,
} = facultySlice.actions;
export default facultySlice.reducer;
