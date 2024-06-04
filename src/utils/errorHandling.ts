import {getRequestShowModal} from "@redux/appState/modalWrapper/slice";
import { store } from "@redux/configureStore";

interface ErrorData{
	message:string,
	code:number,
	status:boolean
}
export const getErrorDispatch = () => {
	return store.dispatch;
};

export const errorHandling = (error: ErrorData) => {
	const dispatch = getErrorDispatch()
	if (!dispatch) {
		return;
	}
	dispatch(getRequestShowModal(error));
};
