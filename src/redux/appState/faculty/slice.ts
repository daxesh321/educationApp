import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {ErrorsState, FacultyTimeTableDataState} from "./sliceModel";

export interface FacultyInitialState {
	facultyTimeTableData: FacultyTimeTableDataState;
	facultyTimeTableLoading: boolean;
	facultyTimeTableError: ErrorsState;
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
	}
};

export const facultySlice = createSlice({
	name: SLICE_NAME.FACULTY,
	initialState: facultyInitialState,
	reducers: {
		getFacultyTimeTableByIdRequest: (state, action) => {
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
		}
	}
});

export const {
	getFacultyTimeTableByIdRequest,
	setFacultyTimeTableDataResponse,
	setFacultyTimeTableError
} = facultySlice.actions;
export default facultySlice.reducer;
