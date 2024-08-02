export interface Batch {
	batchId: string;
	batchNo: string;
}

export interface Area {
	area_id: string;
	area_name: string;
	city_id: string;
}

interface City {
	city_id: string;
	city_name: string;
	state_id: string;
}

interface State {
	state_id: string;
	state_name: string;
}

interface Branch {
	branchId: string;
	branchName: string;
	area: Area;
	city: City;
	state: State;
}

interface BranchClassroom {
	branchClassroomId: string;
	className: string;
	classNo: number;
}

interface CourseDetails {
	courseId: string;
	courseName: string;
	course_exam_format: string[][]; // Adjust this type based on actual data structure
}

interface CourseDocumentUrl {
	url: string;
	pages: number;
	originalPath: string;
}
interface CourseModule {
	courseModuleId: string;
	courseModuleName: string;
}

interface CourseVideoModule {
	url: string;
	duration: number;
	shortId: string;
	originalUrl: string;
}
interface CourseModuleTopicsCount {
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

export interface LectureItemProps {
	item: {
		lectureTimeTableId: string;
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
				courseExamFormat: [];
			};
		};
		branch_classroom: {
			branchClassroomId: string;
			classNo: number;
			className: string;
		};
		batch: {
			batchId: string;
			batchNo: string;
		};
	};
	onPresStartExam?: () => void;
}
