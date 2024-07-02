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

interface CourseModule {
	courseModuleId: string;
	courseModuleName: string;
}

interface CourseModuleTopicsCount {
	courseModulesCount: number;
	courseModuleTopicsCount: number;
	course_modules_topic: {
		courseDetails: CourseDetails;
		course_module: CourseModule;
		topicId: string;
		topicName: string;
		course_document_urls: string[]; // Adjust based on actual data structure
		course_video_urls: string[]; // Adjust based on actual data structure
	};
}

export interface LectureItemProps {
	item: {
		lectureTimeTableId: string;
		type: string;
		date: Date;
		startTime: string;
		endTime: string;
		facultyId: string;
		branch: Branch;
		batch: Batch;
		branch_classroom: BranchClassroom;
		documentUrlsCount: number;
		videoUrlsCount: number;
		course_modules_topic: {
			courseDetails: CourseDetails;
			course_module: CourseModule;
			topicId: string;
			topicName: string;
			course_document_urls: string[]; 
			course_video_urls: string[]; 
		};
		courseModuleTopicsCount: CourseModuleTopicsCount;
	};
	onPresStartExam?: () => void;
}