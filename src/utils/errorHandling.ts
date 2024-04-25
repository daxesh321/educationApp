import {getRequestShowModal} from "@redux/appState/modalWrapper/slice";
import {Dispatch} from "redux";

let dispatch: Dispatch;

interface ErrorData{
	message:string,
	code:number,
	status:boolean
}
export const setErrorDispatch = (value: Dispatch) => {
	dispatch = value;
};

export const getErrorDispatch = () => {
	return dispatch;
};

export const errorHandling = (error: ErrorData) => {
	
	if (!dispatch) {
		return;
	}
	dispatch(getRequestShowModal(error));
};
