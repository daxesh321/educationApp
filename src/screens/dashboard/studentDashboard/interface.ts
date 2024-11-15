export interface Batch {
	batchId: string;
	batchNo: string;
}

export interface Area {
	area_id: string;
	area_name: string;
	city_id: string;
}

export interface City {
	city_id: string;
	city_name: string;
	state_id: string;
}
export interface CourseVideoModule {
	url: string;
	duration: number;
	shortId: string;
	originalUrl: string;
}
export interface CourseModuleTopicsCount {
	courseModulesCount: number;
	courseModuleTopicsCount: number;
	course_modules_topic: [
		{
			courseDetails: CourseDetails[];
			course_document_urls: CourseDocumentUrl[];
			course_module: CourseModule[];
			course_video_urls: CourseVideoModule[];
			topicId: "";
			topicName: "";
		}
	];
}
export interface State {
	state_id: string;
	state_name: string;
}

export interface Branch {
	branchId: string;
	branchName: string;
	area: Area;
	city: City;
	state: State;
}

export interface BranchClassroom {
	branchClassroomId: string;
	className: string;
	classNo: number;
}

export interface CourseDetails {
	courseId: string;
	courseName: string;
	course_exam_format: string[][]; // Adjust this type based on actual data structure
}

export interface CourseModule {
	courseModuleId: string;
	courseModuleName: string;
}

export interface listPayload {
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
				studentName: string;
			};
		}
	];
	course_modules_topic: [
		{
			course_document_urls: [
				{
					url: string;
					pages: number;
					originalPath: string;
				}
			];
			course_video_urls: [];
			topicId: string;
			topicName: string;
			courseDetails: {
				course_exam_format: [];
				courseName: string;
				courseId: string;
				course_module: {
					courseModuleName: string;
					courseModuleId: string;
				};
			};
		}
	];
	branch_classroom: {
		branchClassroomId: string;
		classNo: 1;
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
interface CourseDocumentUrl {
	url: string;
	pages: number;
	originalPath: string;
}

interface CourseVideoUrl {
	url: string;
}
interface CourseModulesTopic {
	course_document_urls: CourseDocumentUrl[];
	course_video_urls: CourseVideoUrl[];
	topicId: string;
	topicName: string;
	courseDetails: CourseDetails;
	course_module: CourseModule;
}

interface Faculty {
	facultyId: string;
	user: {
		userName: string;
	};
}

export interface LectureItemProps {
	item: {
		batch: {
			batchId: string;
			batchNo: string;
		};
		branch: {
			area: {
				area_id: string;
				area_name: string;
				city_id: string;
			};
			branchId: string;
			branchName: string;
			city: {
				city_id: string;
				city_name: string;
				state_id: string;
			};
			state: {
				state_id: string;
				state_name: string;
			};
		};
		student_attendances: [
			{
				is_present: boolean;
				student: {
					studentName: string;
				};
			}
		];
		branch_classroom: {
			branchClassroomId: string;
			className: string;
			classNo: number;
		};
		courseModule: {
			courseModuleId: string;
			courseModuleName: string;
		};
		courseModuleTopicsCount: number;
		courseModulesCount: number;
		course_module_topic_id: string;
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
		date: string;
		documentUrlsCount: number;
		endTime: string;
		end_exam: boolean;
		faculty: {
			facultyId: string;
			user: {
				userName: string;
			};
		};
		lectureTimeTableId: string;
		startTime: string;
		type: string;
		videoUrlsCount: number;
	};
}
