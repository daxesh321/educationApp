import {combineReducers} from "@reduxjs/toolkit";
import authSlice from "./appState/auth/slice";

const combinedReducers = combineReducers({
	authSlice
});

export default combinedReducers;
