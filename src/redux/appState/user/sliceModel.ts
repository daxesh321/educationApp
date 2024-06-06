export interface UserDataByIdResponse {
	status: true;
	code: 200;
	message: "";
	result: {
		user: {
			user_id: "";
			areaId:  "";
			cityId:  "";
			stateId: "";
			branchId: null;
			role_id:  "";
			userName:  "";
			userEmail:  "";
			userPhone:  "";
			userAddress1: "";
			userAddress2:  "";
			userPhoto: null;
			userBirthDate: null;
			userGender: null;
			userStatus:  "";
		};
		faculty: {
			faculty_id:  "";
		};
	};
}
export interface ErrorsState {
	message: string;
	code: number;
	errorData: object;
}