import {combineReducers} from "@reduxjs/toolkit";
import authSlice from "./appState/auth/slice";
import modalWrapperSlice from "./appState/modalWrapper/slice";
import loaderWrapperSlice from "./appState/loaderWrapper/slice";
import facultySlice from "./appState/faculty/slice";
import studentSlice from "@appState/student/slice"
import userSlice from "./appState/user/slice";
import  adminSlice from "./appState/admin/slice";

const combinedReducers = combineReducers({
	authSlice,
	modalWrapperSlice,
	loaderWrapperSlice,
	facultySlice,
	userSlice,
	studentSlice,
	adminSlice
});

export default combinedReducers;
