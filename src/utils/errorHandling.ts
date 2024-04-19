import {getRequestShowModal} from "@redux/appState/modalWrapper/slice";

let dispatch: any;

export const setErrorDispatch = (value: any) => {
	dispatch = value;
};

export const getErrorDispatch = () => {
	return dispatch;
};

export const errorHandling = (error: any) => {
	if (!dispatch) {
		return;
	}
	dispatch(getRequestShowModal(error));
};
