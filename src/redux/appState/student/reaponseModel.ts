export interface StudentTimeTableResponse {
	status: boolean;
	code: number;
	message: string;
	result: [
		{
			lectureTimeTableId: string;
			type: string;
			facultyId: string;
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
			student_attendances: [
				{
					is_present: boolean;
					student: {
						studentName:string;
					};
				}
			];
			course_modules_topic: [
				{
					courseDetails: [];
					course_document_urls: [];
					course_module: [];
					course_video_urls: [];
					topicId: string;
					topicName: string;
				}
			];
			branch_classroom: {
				branchClassroomId: string;
				classNo: number;
				className: string;
			};
			batch: {
				batchId: string;
				batchNo: string;
			};
			courseModulesCount: number;
			courseModuleTopicsCount: number;
			documentUrlsCount: number;
			videoUrlsCount: number;
		}
	];
}

export interface StudentMarkResponse {
	status: boolean;
	code: number;
	message: string;
	result: [
		{
			studentExamResultId:  string;
			timetableId:  string;
			studentId:  string;
			resultStatus:  string;
			marks: 0;
			type: string;
			date:  string;
			courseModuleName:  string;
			courseModuleId:  string;
			courseName:  string;
			courseId:  string;
			facultyName:  string;
			userId:  string;
		}
	];
}
export interface StudentProfileResponse {
	status: boolean;
	code: number;
	message: string;
	result: [
		{
			studentId: string;
			enrollmentDate: string;
			fatherName: string;
			motherName: string;
			parentPhone: string;
			studentCode: string;
			user: {
				userName: string;
				phone: string;
				email: string;
				birthDate: null;
				branch: {
					branchId: string;
					branchName: string;
				};
			};
			academicDetails: [
				{
					studentAcademicId: string;
					degree: string;
					institution: string;
					stream: string;
					completionYear: string;
					percentage: string;
				},
				{
					studentAcademicId: string;
					degree: string;
					institution: string;
					stream: string;
					completionYear: string;
					percentage: string;
				}
			];
			workExperienceDetails: [
				{
					workExperienceId: string;
					companyName: string;
					designation: string;
					profile: string;
					years: string;
					months: string;
				},
				{
					workExperienceId: string;
					companyName: string;
					designation: string;
					profile: string;
					years: string;
					months: string;
				}
			];
			courseDetails: [
				{
					studentCourseId: string;
					courseId: string;
					courseExpectation: string;
					courseFees: string;
					discount: string;
					totalFees: string;
					feesStructure: string;
					batch: {
						batchId: string;
						batchNo: string;
					};
				}
			];
		}
	];
}

export interface StudentCourseDetailsResponse {
	status: boolean;
	code: number;
	message: string;
	result: [
		{
			studentCourseId: string;
			courseFees: string;
			courseName: string;
			courseExamFormat: string[];
			userStatus: string;
			courseId: string;
			area: string;
			city: string;
			batchEndDate: string;
			totalModuleCount: number;
			totalTopicCount: number;
			totalDocumentCount: number;
			totalVideoCount: number;
			totalMcqCount: number;
			modules: [
				{
					courseModuleId: string;
					courseModuleName: string;
					topics: [
						{
							courseModuleTopicId: string;
							courseModuleTopicName: string;
							courseDocumentUrls: [];
							isAccessible: boolean;
							courseVideoUrls: [];
						},
						{
							courseModuleTopicId: string;
							courseModuleTopicName: string;
							courseDocumentUrls: [];
							isAccessible: boolean;
							courseVideoUrls: [];
						}
					];
					topicCount: number;
					documentCount: number;
					videoCount: number;
					mcqCount: number;
				}
			];
			paymentHistory: [];
		}
	];
}

export interface StudentPracticeExamListResponse {
	status: boolean;
	code: number;
	message: string;
	result: [];
}

export interface StudentFeesHistoryDataResponse {
	status: boolean;
	code: number;
	message: string;
	result: [
		{
			studentPaymentId: string;
			studentCourseId: string;
			studentId: string;
			payment: number;
			paymentOn: string;
			paymentDue: string;
			paymentMode: string;
			paymentRemarks: string;
			installmentNo: string;
			paymentGatewayId: string;
			course_fees: number;
		}
	];
}
export interface StudentOnlineExamListResponse {
	status: boolean;
	code: number;
	message: string;
	result: {
		remainingTime: number;
		studentExamList: [
			{
				student_online_exam_paper_id: string;
				timetableId: string;
				studentId: string;
				question: string;
				option1: string;
				option2: string;
				option3: string;
				option4: string;
				answer: null;
				total_time: string;
			}
		];
		totalExamTime: number;
	};
}

export interface StudentOnlineExamSubmitResponse {
	status: boolean;
	code: number;
	message: string;
	result: Array<object>;
}

export interface StudentFeesOrderIdResponse {
	status: boolean;
	code: number;
	message: string;
	data: {
		orderId: string;
	};
}

export interface StudnetAcademicDetailsResponse {
	statusCode: number;
	message: string;
	data: [
		{
			studentAcademicId: string;
			studentId: string;
			StudentAcademicsDegree: string;
			studentAcademicInstitution: string;
			studentAcademicStream: string;
			studentAcademicCompletionYear: string;
			studentAcademicPercentage: string;
		}
	];
}
