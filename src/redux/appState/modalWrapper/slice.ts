import {SLICE_NAME} from "@redux/rootSliceName";
import {createSlice} from "@reduxjs/toolkit";

interface ErrorState {
	message: string;
	code: number;
	errorData: object;
}
interface ModalWrapperInitialState {
	errorData: ErrorState;
	isShowModal: boolean;
}

const modalWrapperInitialState: ModalWrapperInitialState = {
	errorData: {
		message: "",
		code: 0,
		errorData: {}
	},
	isShowModal: false
};

export const modalWrapperSlice = createSlice({
	name: SLICE_NAME.MODAL_WRAPPER,
	initialState: modalWrapperInitialState,
	reducers: {
		getRequestShowModal: (state, action) => {
			state.isShowModal = true;
			state.errorData = action.payload;
		},
		getRequestHideModal: state => {
			state.isShowModal = false;
			state.errorData = modalWrapperInitialState.errorData;
		}
	}
});
export const {getRequestShowModal, getRequestHideModal} =
	modalWrapperSlice.actions;
export default modalWrapperSlice.reducer;
