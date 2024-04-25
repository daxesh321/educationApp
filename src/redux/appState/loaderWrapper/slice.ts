import {SLICE_NAME} from "@redux/rootSliceName";
import {createSlice} from "@reduxjs/toolkit";

interface LoaderWrapperInitialState {
	isShowLoader: boolean;
}

const loaderWrapperInitialState: LoaderWrapperInitialState = {
	isShowLoader: false
};

export const loaderWrapperSlice = createSlice({
	name: SLICE_NAME.LOADER_WRAPPER,
	initialState: loaderWrapperInitialState,
	reducers: {
		getRequestShowLoader: (state) => {
			state.isShowLoader = true;
		},
		getRequestHideLoader: state => {
			state.isShowLoader = false;
		}
	}
});
export const {getRequestShowLoader, getRequestHideLoader} =
	loaderWrapperSlice.actions;
export default loaderWrapperSlice.reducer;
