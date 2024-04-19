import {SLICE_NAME} from "@redux/rootSliceName";
import {createSlice} from "@reduxjs/toolkit";
interface ModalWrapperInitialState {
	errorData: any;
	isShowModal: boolean;
}

const modalWrapperInitialState: ModalWrapperInitialState = {
	errorData: null,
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
			state.errorData = null;
		}
	}
});
export const {getRequestShowModal, getRequestHideModal} =
	modalWrapperSlice.actions;
export default modalWrapperSlice.reducer;
