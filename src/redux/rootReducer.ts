import {combineReducers} from "@reduxjs/toolkit";
import authSlice from "./appState/auth/slice";
import modalWrapperSlice from "./appState/modalWrapper/slice";
import loaderWrapperSlice from "./appState/loaderWrapper/slice";

const combinedReducers = combineReducers({
	authSlice,
	modalWrapperSlice,
	loaderWrapperSlice
});

export default combinedReducers;
