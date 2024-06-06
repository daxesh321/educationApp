import {combineReducers} from "@reduxjs/toolkit";
import authSlice from "./appState/auth/slice";
import modalWrapperSlice from "./appState/modalWrapper/slice";
import loaderWrapperSlice from "./appState/loaderWrapper/slice";
import facultySlice from "./appState/faculty/slice";
import userSlice from "./appState/user/slice";

const combinedReducers = combineReducers({
	authSlice,
	modalWrapperSlice,
	loaderWrapperSlice,
	facultySlice,
	userSlice
});

export default combinedReducers;
