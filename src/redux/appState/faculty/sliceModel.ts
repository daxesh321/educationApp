export interface ErrorsState {
	message: string;
	code: number;
	errorData: object;
}

export interface FacultyTimeTableDataState {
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

export interface FacultyAttendanceListDataState {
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
		takeAttendance:boolean;
		timetableIds: Array<string>;
	};
}


export interface FacultyAttendanceUpdateListDataState {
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

export interface FacultyDetailsDataState {
	status: boolean;
	code: number;
	message: string;
	result: {
		facultyId: string;
		userId: string;
		facultyAbout: string;
		bankName: string;
		accountNo: string;
		ifscCode: string;
		branchName: string;
		faculty_billings: [
			{
				facultyBillingId: string;
				billingDate: string;
				amount: string;
			},
			{
				facultyBillingId: string;
				billingDate: string;
				amount: string;
			},
			{
				facultyBillingId: string;
				billingDate: string;
				amount: string;
			}
		];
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
		state: {
			stateName: string;
		};
		city: {
			cityName: string;
		};
		area: {
			areaName: string;
		};
		totalBillingAmount: number;
	};
}

export interface TakeAttendanceDataRequest {
	timetableId:string;
	absentStudentIds: [];
	presentStudentIds: [];
}
