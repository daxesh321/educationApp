import {getRequestShowModal} from "@redux/appState/modalWrapper/slice";
import { store } from "@redux/configureStore";
import { ERROR_TYPE } from "@shared/constant/appConfig";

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
	if (!dispatch || error.message === ERROR_TYPE.PROFILE_PHOTO_NOT_FOUND) {
		return;
	}
	dispatch(getRequestShowModal(error));
};
