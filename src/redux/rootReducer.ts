import {combineReducers} from "@reduxjs/toolkit";
import authSlice from "./appState/auth/slice";
import modalWrapperSlice from "./appState/modalWrapper/slice";

const combinedReducers = combineReducers({
	authSlice,
	modalWrapperSlice
});

export default combinedReducers;
