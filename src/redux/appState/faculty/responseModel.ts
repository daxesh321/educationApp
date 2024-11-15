export interface FacultyTimeTableDataResponse {
	status: boolean;
	code: number;
	message: string;
	result: [
		{
			lectureTimeTableId: string;
			branchClassroomId: string;
			batchId: string;
			type: string;
			startTime: string;
			endTime: string;
			date: string;
			branch: {
				branchId: string;
				branchName: string;
				state: {
					state_id: string;
					state_name: string;
				};
				city: {
					city_id: string;
					city_name: string;
					state_id: string;
				};
				area: {
					area_id: string;
					area_name: string;
					city_id: string;
				};
			};
			faculty: {
				facultyId: string;
				user: {
					facultyName: string;
				};
			};
			courseModule: {
				moduleId: string;
				moduleName: string;
				courseDetails: {
					courseName: string;
					courseId: string;
				};
			};
		}
	];
}

export interface FacultyAttendanceListDataResponse {
	status: boolean;
	code: number;
	message: string;
	result: {
		studentList: [
			{
				studentId: string;
				studentName: string;
			}
		];
		timetableIds: Array<string>;
	};
}

export interface FacultyDetailsDataResponse {
	status: boolean;
	code: number;
	message: string;
	result: {
		facultyId: string;
		userId: string;
		facultyAbout: string;
		areaId: string;
		cityId: string;
		stateId: string;
		branchId: null;
		userRole: string;
		userName: string;
		userEmail: string;
		userPhone: string;
		userAddress1: string;
		userAddress2: string;
		userPhoto: string;
		userBirthDate: null;
		userGender: null;
		userStatus: string;
	};
}

export interface FacultyProfileBankDetailsDataResponse {
	status: boolean;
	code: number;
	message: string;
	result: {
		facultyBankName: string;
		facultyBankAccountNo: string;
		facultyBankIfscCode: string;
		facultyBankBranchName: string;
	};
}

export interface FacultyProfileDetails {
	status: boolean;
	code: number;
	message: string;
	result: {
		facultyId: string;
		userId: string;
		facultyAbout: string;
		areaId: string;
		cityId: string;
		stateId: string;
		branchId: null;
		userRole: string;
		userName: string;
		userEmail: string;
		userPhone: string;
		userAddress1: string;
		userPhoto: null;
		userBirthDate: null;
		userGender: null;
		userStatus: string;
	};
}

export interface FacultyProfileBillingInfo {
	status: boolean;
	code: number;
	message: string;
	result: {};
}

export interface TakeAttendanceDataResponse {
	code: number;
	message: string;
	result: [];
	status: boolean;
}

export interface FacultyBillingDataResponse {
	status: boolean;
	code: number;
	message: string;
	result: {
		facultyInfo: {
			userName: string;
			userPhoto: null;
			userEmail:string;
		};
		timeTable: [
			{
				month: string | null;
				totalHours: number;
				totalAmount: number;
				lectureCount: number;
				lectureTimeTableId:string;
				branchClassroomId:string;
				batchId: string;
				type: string;
				date: string;
				moduleId: string;
				moduleName: string;
				courseName: string;
				courseId: string;
				branchId: string;
				branchName:string;
				amount: number;
				facultyName: string;
				isPaid: boolean;
				totalAmountForMonth: number;
			}
		];
	};
}
