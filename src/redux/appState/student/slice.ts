import {createSlice} from "@reduxjs/toolkit";
import {SLICE_NAME} from "@redux/rootSliceName";
import {ErrorsState} from "./sliceModel";
import {
	StudentCourseDetailsResponse,
	StudentFeesHistoryDataResponse,
	StudentFeesOrderIdResponse,
	StudentMarkResponse,
	StudentOnlineExamListResponse,
	StudentOnlineExamSubmitResponse,
	StudentPracticeExamListResponse,
	StudentProfileResponse,
	StudentTimeTableResponse,
	StudnetAcademicDetailsResponse
} from "./reaponseModel";

export interface StudentInitialState {
	studentTimeTableData: StudentTimeTableResponse;
	studentTimeTableLoading: boolean;
	studentTimeTableError: ErrorsState;

	studentMarkData: StudentMarkResponse;
	studentMarkLoading: boolean;
	studentMarkError: ErrorsState;

	studentDetailsData: StudentProfileResponse;
	studentDetailsLoading: boolean;
	studentDetailsError: ErrorsState;

	studentCourseDetailsData: StudentCourseDetailsResponse;
	studentCourseDetailsLoading: boolean;
	studentCourseDetailsError: ErrorsState;

	studentPracticeExamListData: StudentPracticeExamListResponse;
	studentPracticeExamListLoading: boolean;
	studentPracticeExamListError: ErrorsState;

	studentOnlineExamListData: StudentOnlineExamListResponse;
	studentOnlineExamListLoading: boolean;
	studentOnlineExamListError: ErrorsState;

	studentOnlineExamSubmitData: StudentOnlineExamSubmitResponse;
	studentOnlineExamSubmitLoading: boolean;
	studentOnlineExamSubmitError: ErrorsState;

	studnetAcademicDetailsData: StudnetAcademicDetailsResponse;
	studenttAcademicDetailLoading: boolean;
	studentAcademicDetailError: ErrorsState;

	studnetFeesOrderIdData: StudentFeesOrderIdResponse;
	studnetFeesOrderIdLoading: boolean;
	studnetFeesOrderIdError: ErrorsState;

	studnetFeesHistoryData: StudentFeesHistoryDataResponse;
	studentFeesHistoryLoading: boolean;
	studentFeesHistoryError: ErrorsState;

	topicVideoUrlData: any;
	topicVideoUrlLoading: boolean;
	topicVideoUrlError: ErrorsState;

	setPaymentCallbackData: any;
	setPaymentCallbackLoading: boolean;
	setPaymentCallbackError: ErrorsState;

	setOnlineEndExamData: any;
	setOnlineEndExamError: ErrorsState;
	setOnlineEndExamLoading: boolean;
}

const studentInitialState: StudentInitialState = {
	studentTimeTableData: {
		status: false,
		code: 0,
		message: "",
		result: [
			{
				lectureTimeTableId: "",
				type: "",
				facultyId: "",
				startTime: "",
				endTime: "",
				date: "",
				branch: {
					branchId: "",
					branchName: "",
					state: {
						state_id: "",
						state_name: ""
					},
					city: {
						city_id: "",
						city_name: "",
						state_id: ""
					},
					area: {
						area_id: "",
						area_name: "",
						city_id: ""
					}
				},
				student_attendances: [
					{
						is_present: false,
						student: {
							studentName:"",
						},
					}
				],
				course_modules_topic: [
					{
						courseDetails: [],
						course_document_urls: [],
						course_module: [],
						course_video_urls: [],
						topicId: "",
						topicName: ""
					}
				],
				branch_classroom: {
					branchClassroomId: "",
					classNo: 1,
					className: ""
				},
				batch: {
					batchId: "",
					batchNo: ""
				},
				courseModulesCount: 1,
				courseModuleTopicsCount: 1,
				documentUrlsCount: 0,
				videoUrlsCount: 0
			}
		]
	},
	studentTimeTableLoading: false,
	studentTimeTableError: {
		message: "",
		code: 0,
		errorData: {}
	},
	studentDetailsData: {
		status: false,
		code: 0,
		message: "",
		result: [
			{
				studentId: "",
				enrollmentDate: "",
				fatherName: "",
				motherName: "",
				parentPhone: "",
				studentCode: "",
				user: {
					userName: "",
					phone: "",
					email: "",
					birthDate: null,
					branch: {
						branchId: "",
						branchName: ""
					}
				},
				academicDetails: [
					{
						studentAcademicId: "",
						degree: "",
						institution: "",
						stream: "",
						completionYear: "",
						percentage: ""
					},
					{
						studentAcademicId: "",
						degree: "",
						institution: "",
						stream: "",
						completionYear: "",
						percentage: ""
					}
				],
				workExperienceDetails: [
					{
						workExperienceId: "",
						companyName: "",
						designation: "",
						profile: "",
						years: "",
						months: ""
					},
					{
						workExperienceId: "",
						companyName: "",
						designation: "",
						profile: "",
						years: "",
						months: ""
					}
				],
				courseDetails: [
					{
						studentCourseId: "",
						courseId: "",
						courseExpectation: "",
						courseFees: "",
						discount: "",
						totalFees: "",
						feesStructure: "",
						batch: {
							batchId: "",
							batchNo: ""
						}
					}
				]
			}
		]
	},
	studentDetailsLoading: false,
	studentDetailsError: {
		message: "",
		code: 0,
		errorData: {}
	},

	studentCourseDetailsData: {
		status: true,
		code: 200,
		message: "",
		result: [
			{
				studentCourseId: "",
				courseFees: "",
				courseName: "",
				courseExamFormat: ["", ""],
				userStatus: "",
				courseId: "",
				area: "",
				city: "",
				batchEndDate: "",
				totalModuleCount: 1,
				totalTopicCount: 2,
				totalDocumentCount: 0,
				totalVideoCount: 0,
				totalMcqCount: 0,
				modules: [
					{
						courseModuleId: "",
						courseModuleName: "",
						topics: [
							{
								courseModuleTopicId: "",
								courseModuleTopicName: "",
								courseDocumentUrls: [],
								courseVideoUrls: [],
								isAccessible:false
							},
							{
								courseModuleTopicId: "",
								courseModuleTopicName: "",
								courseDocumentUrls: [],
								courseVideoUrls: [],
								isAccessible:false
							}
						],
						topicCount: 2,
						documentCount: 0,
						videoCount: 0,
						mcqCount: 0
					}
				],
				paymentHistory: []
			}
		]
	},
	studentCourseDetailsLoading: false,
	studentCourseDetailsError: {
		message: "",
		code: 0,
		errorData: {}
	},
	studentPracticeExamListData: {
		status: false,
		code: 0,
		message: "",
		result: []
	},
	studentPracticeExamListError: {
		message: "",
		code: 0,
		errorData: {}
	},
	studentPracticeExamListLoading: false,

	studentOnlineExamListData: {
		status: false,
		code: 1,
		message: "",
		result: {
			remainingTime: 1,
			studentExamList: [
				{
					student_online_exam_paper_id: "",
					timetableId: "",
					studentId: "",
					question: "",
					option1: "",
					option2: "",
					option3: "",
					option4: "",
					answer: null,
					total_time: ""
				}
			],
			totalExamTime: 1
		}
	},
	studentOnlineExamListError: {message: "", code: 0, errorData: {}},
	studentOnlineExamListLoading: false,

	studentOnlineExamSubmitData: {
		status: false,
		code: 1,
		message: "",
		result: []
	},
	studentOnlineExamSubmitError: {
		message: "",
		code: 0,
		errorData: {}
	},
	studentOnlineExamSubmitLoading: false,

	studentAcademicDetailError: {
		message: "",
		code: 0,
		errorData: {}
	},
	studenttAcademicDetailLoading: false,
	studnetAcademicDetailsData: {
		statusCode: 0,
		message: "",
		data: [
			{
				studentAcademicId: "",
				studentId: "",
				StudentAcademicsDegree: "",
				studentAcademicInstitution: "",
				studentAcademicStream: "",
				studentAcademicCompletionYear: "",
				studentAcademicPercentage: ""
			}
		]
	},
	studnetFeesHistoryData: {
		status: false,
		code: 1,
		message: "",
		result: [
			{
				studentPaymentId: "",
				studentCourseId: "",
				studentId: "",
				payment: 0,
				paymentOn: "",
				paymentDue: "",
				paymentMode: "",
				paymentRemarks: "",
				installmentNo: "",
				paymentGatewayId: "",
				course_fees: 0
			}
		]
	},
	studentFeesHistoryError: {
		message: "",
		code: 0,
		errorData: {}
	},
	studentFeesHistoryLoading: false,

	studnetFeesOrderIdData: {
		status: false,
		code: 0,
		message: "",
		data: {
			orderId: ""
		}
	},
	studnetFeesOrderIdError: {
		message: "",
		code: 0,
		errorData: {}
	},
	studnetFeesOrderIdLoading: false,

	topicVideoUrlData: {},
	topicVideoUrlError: {
		message: "",
		code: 0,
		errorData: {}
	},
	topicVideoUrlLoading: false,

	setPaymentCallbackData: {
		razorpay_order_id: "",
		razorpay_payment_id: "",
		razorpay_signature: "",
		paymentOn: ""
	},
	setPaymentCallbackError: {
		message: "",
		code: 0,
		errorData: {}
	},
	setPaymentCallbackLoading: false,
	setOnlineEndExamData: {},
	setOnlineEndExamError: {
		message: "",
		code: 0,
		errorData: {}
	},
	setOnlineEndExamLoading: false,
	studentMarkData:{
		status: false,
		code: 0,
		message: "",
		result: [
			{
				studentExamResultId:   "",
				timetableId:   "",
				studentId:  "",
				resultStatus:   "",
				marks: 0,
				type: "",
				date:  "",
				courseModuleName:  "",
				courseModuleId:  "",
				courseName:  "",
				courseId:  "",
				facultyName:   "",
				userId:  "",
			}
		],
	},
	studentMarkError:{
		message: "",
		code: 0,
		errorData: {}
	},
	studentMarkLoading:false
};

export const studentSlice = createSlice({
	name: SLICE_NAME.STUDENT,
	initialState: studentInitialState,
	reducers: {
		getStudentTimeTableRequest: state => {
			state.studentTimeTableLoading = true;
			state.studentTimeTableError = studentInitialState.studentTimeTableError;
		},
		setStudentTimeTableDataResponse: (state, action) => {
			state.studentTimeTableLoading = false;
			state.studentTimeTableData = action.payload;
			state.studentTimeTableError = studentInitialState.studentTimeTableError;
		},
		setStudentTimeTableError: (state, action) => {
			state.studentTimeTableLoading = false;
			state.studentTimeTableError = action.payload;
		},
		getStudentMarkRequest: state => {
			state.studentMarkLoading = true;
			state.studentMarkError = studentInitialState.studentMarkError;
		},
		setStudentMarkDataResponse: (state, action) => {
			state.studentMarkLoading = false;
			state.studentMarkData = action.payload;
			state.studentMarkError = studentInitialState.studentMarkError;
		},
		setStudentMarkError: (state, action) => {
			state.studentMarkLoading = false;
			state.studentMarkError = action.payload;
		},

		getStudentDetailsRequest: state => {
			state.studentDetailsLoading = true;
			state.studentDetailsError = studentInitialState.studentDetailsError;
		},
		setStudentDetailsResponse: (state, action) => {
			state.studentDetailsLoading = false;
			state.studentDetailsData = action.payload;
			state.studentDetailsError = studentInitialState.studentDetailsError;
		},
		setStudentDetailsError: (state, action) => {
			state.studentDetailsLoading = false;
			state.studentDetailsError = action.payload;
		},

		getStudentCourseDetailsRequest: state => {
			state.studentCourseDetailsLoading = true;
			state.studentCourseDetailsError =
				studentInitialState.studentCourseDetailsError;
		},
		setStudentCourseDetailsResponse: (state, action) => {
			state.studentCourseDetailsLoading = false;
			state.studentCourseDetailsData = action.payload;
			state.studentCourseDetailsError =
				studentInitialState.studentCourseDetailsError;
		},
		setStudentCourseDetailsError: (state, action) => {
			state.studentCourseDetailsLoading = false;
			state.studentCourseDetailsError = action.payload;
		},
		getStudentPracticeExamListRequest: (state, action) => {
			state.studentPracticeExamListLoading = true;
			state.studentPracticeExamListError =
				studentInitialState.studentPracticeExamListError;
		},
		setStudentPracticeExamListResponse: (state, action) => {
			state.studentPracticeExamListLoading = false;
			state.studentPracticeExamListData = action.payload;
			state.studentPracticeExamListError =
				studentInitialState.studentPracticeExamListError;
		},
		setStudentPracticeExamListError: (state, action) => {
			state.studentPracticeExamListLoading = false;
			state.studentPracticeExamListError = action.payload;
		},

		getStudentOnlineExamListRequest: (state, action) => {
			state.studentOnlineExamListLoading = true;
			state.studentOnlineExamListError =
				studentInitialState.studentOnlineExamListError;
		},
		setStudentOnlineExamListResponse: (state, action) => {
			state.studentOnlineExamListLoading = false;
			state.studentOnlineExamListData = action.payload;
			state.studentOnlineExamListError =
				studentInitialState.studentOnlineExamListError;
		},
		setStudentOnlineExamListError: (state, action) => {
			state.studentOnlineExamListLoading = false;
			state.studentOnlineExamListError = action.payload;
		},

		getStudentOnlineExamSubmitRequest: (state, action) => {
			state.studentOnlineExamSubmitLoading = true;
			state.studentOnlineExamSubmitError =
				studentInitialState.studentOnlineExamSubmitError;
		},
		setStudentOnlineExamSubmitResponse: (state, action) => {
			state.studentOnlineExamSubmitLoading = false;
			state.studentOnlineExamSubmitData = action.payload;
			state.studentOnlineExamSubmitError =
				studentInitialState.studentOnlineExamSubmitError;
		},
		setStudentOnlineExamSubmitError: (state, action) => {
			state.studentOnlineExamSubmitLoading = false;
			state.studentOnlineExamSubmitError = action.payload;
		},

		getStudentFeesHistoryDataRequest: state => {
			state.studentFeesHistoryLoading = true;
			state.studentFeesHistoryError =
				studentInitialState.studentFeesHistoryError;
		},
		getStudentFeesHistoryDataResponse: (state, action) => {
			state.studentFeesHistoryLoading = false;
			state.studnetFeesHistoryData = action.payload;
			state.studentFeesHistoryError =
				studentInitialState.studentFeesHistoryError;
		},
		getStudentFeesHistoryDataError: (state, action) => {
			state.studentFeesHistoryLoading = false;
			state.studentFeesHistoryError = action.payload;
		},

		updateStudentAcademicDetailsDataRequest: (state, action) => {
			state.studenttAcademicDetailLoading = true;
			state.studentAcademicDetailError =
				studentInitialState.studentAcademicDetailError;
		},
		setStudentAcademicDetailsDataResponse: (state, action) => {
			state.studenttAcademicDetailLoading = false;
			state.studnetAcademicDetailsData = action.payload;
			state.studentAcademicDetailError =
				studentInitialState.studentAcademicDetailError;
		},
		setStudentAcademicDetailsDataError: (state, action) => {
			state.studenttAcademicDetailLoading = false;
			state.studentAcademicDetailError = action.payload;
		},
		createStudentFeesOrderIdDataRequest: (state, action) => {
			state.studnetFeesOrderIdLoading = true;
			state.studnetFeesOrderIdError =
				studentInitialState.studnetFeesOrderIdError;
		},
		setStudentFeesOrderIdDataResponse: (state, action) => {
			state.studnetFeesOrderIdLoading = false;
			state.studnetFeesOrderIdData = action.payload;
			state.studnetFeesOrderIdError =
				studentInitialState.studnetFeesOrderIdError;
		},
		setStudentFeeOrderIdDataError: (state, action) => {
			state.studnetFeesOrderIdLoading = false;
			state.studnetFeesOrderIdError = action.payload;
		},

		createStudentTopicVideoUrlRequest: (state, action) => {
			state.topicVideoUrlLoading = true;
			state.topicVideoUrlError = studentInitialState.topicVideoUrlError;
		},
		setStudentTopicVideoUrlResponse: (state, action) => {
			state.topicVideoUrlLoading = false;
			state.topicVideoUrlData = action.payload;
			state.topicVideoUrlError = studentInitialState.topicVideoUrlError;
		},
		setStudentTopicVideoUrlError: (state, action) => {
			state.topicVideoUrlLoading = false;
			state.topicVideoUrlError = action.payload;
		},

		setPaymentCallbackStudentRequest: (state, action) => {
			state.setPaymentCallbackLoading = true;
			state.setPaymentCallbackError =
				studentInitialState.setPaymentCallbackError;
		},
		setPaymentCallbackStudentResponse: (state, action) => {
			state.setPaymentCallbackLoading = false;
			state.setPaymentCallbackData = action.payload;
			state.setPaymentCallbackError =
				studentInitialState.setPaymentCallbackError;
		},
		setPaymentCallbackStudentError: (state, action) => {
			state.setPaymentCallbackLoading = false;
			state.setPaymentCallbackError =
				studentInitialState.setPaymentCallbackError;
		},
		setOnlineStudnetEndExamRequest: (state, action) => {
			state.setOnlineEndExamLoading = true;
			state.setOnlineEndExamError = studentInitialState.setOnlineEndExamError;
		},
		setOnlineStudnetEndExamResponse: (state, action) => {
			state.setOnlineEndExamLoading = false;
			state.setOnlineEndExamData = action.payload;
			state.setOnlineEndExamError = studentInitialState.setOnlineEndExamError;
		},
		setOnlineStudnetEndExamError: (state, action) => {
			state.setOnlineEndExamLoading = false;
			state.setOnlineEndExamError = studentInitialState.setOnlineEndExamError;
		}
	}
});

export const {
	getStudentTimeTableRequest,
	setStudentTimeTableDataResponse,
	setStudentTimeTableError,
	getStudentDetailsRequest,
	setStudentDetailsError,
	setStudentDetailsResponse,
	getStudentCourseDetailsRequest,
	setStudentCourseDetailsError,
	setStudentCourseDetailsResponse,
	getStudentPracticeExamListRequest,
	setStudentPracticeExamListError,
	setStudentPracticeExamListResponse,
	getStudentOnlineExamListRequest,
	setStudentOnlineExamListError,
	setStudentOnlineExamListResponse,
	getStudentOnlineExamSubmitRequest,
	setStudentOnlineExamSubmitError,
	setStudentOnlineExamSubmitResponse,
	updateStudentAcademicDetailsDataRequest,
	setStudentAcademicDetailsDataError,
	setStudentAcademicDetailsDataResponse,
	getStudentFeesHistoryDataRequest,
	getStudentFeesHistoryDataError,
	getStudentFeesHistoryDataResponse,
	createStudentFeesOrderIdDataRequest,
	setStudentFeeOrderIdDataError,
	setStudentFeesOrderIdDataResponse,
	createStudentTopicVideoUrlRequest,
	setStudentTopicVideoUrlError,
	setStudentTopicVideoUrlResponse,
	setPaymentCallbackStudentError,
	setPaymentCallbackStudentRequest,
	setPaymentCallbackStudentResponse,
	setOnlineStudnetEndExamError,
	setOnlineStudnetEndExamRequest,
	setOnlineStudnetEndExamResponse,
	getStudentMarkRequest,
	setStudentMarkDataResponse,
	 setStudentMarkError

} = studentSlice.actions;
export default studentSlice.reducer;
