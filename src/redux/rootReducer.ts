import {combineReducers} from "@reduxjs/toolkit";
import authSlice from "./appState/auth/slice";
import modalWrapperSlice from "./appState/modalWrapper/slice";
import loaderWrapperSlice from "./appState/loaderWrapper/slice";
import facultyTimeTableSlice from "./appState/faculty/slice";

const combinedReducers = combineReducers({
	authSlice,
	modalWrapperSlice,
	loaderWrapperSlice,
	facultyTimeTableSlice
});

export default combinedReducers;
