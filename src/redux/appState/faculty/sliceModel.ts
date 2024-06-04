export interface SendFacultyIdState {
	status: boolean;
	code: 0;
	message: string;
	result: {
		faculties: [
			{
				facultyId: string;
				facultyAbout: string;
				facultyStatus: string;
				userId: string;
				userName: string;
				userEmail: string;
				userAddress1: string;
				userAddress2: string;
				userPhoto: null;
				userBirthDate: null;
				userGender: null;
				userPhone: number;
				userStatus: string;
				facultyDetails: [
					{
						facultyRateId: string;
						facultyRate: number;
						rateEffectiveDate: null;
					}
				];
				totalItems: number;
				totalPages: number;
				currentPage: number;
			}
		];
	};
}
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
			lectureTimeTableId:string;
			branchClassroomId:string;
			batchId: string;
			type: string;
			startTime:string;
			endTime:string;
			date: string;
			branch: {
				branchId: string;
				branchName: string;
				state: {
					state_id: string;
					state_name:string;
				};
				city: {
					city_id: string;
					city_name: string;
					state_id:string;
				};
				area: {
					area_id:string;
					area_name:string;
					city_id: string;
				};
			};
			faculty: {
				facultyId: string;
				user: {
					facultyName:string;
				};
			};
			courseModule: {
				moduleId: string;
				moduleName: string;
				courseDetails: {
					courseName:string;
					courseId: string;
				};
			};
		}
	];
}
