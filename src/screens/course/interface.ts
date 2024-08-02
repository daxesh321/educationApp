export interface CourseData {
	area: string;
	batchEndDate: string;
	batchStartDate: string;
	city: string;
	courseExamFormat: Array<string>;
	courseFees: string;
	courseId: string;
	courseName: string;
	modules: [
		{
			courseModuleId: string;
			courseModuleName: string;
			descriptiveCount: number;
			documentCount: number;
			mcqCount: number;
			topicCount: number;
			topics: Array<object>;
			videoCount: number;
		}
	];
	paymentHistory: Array<object>;
	studentCourseId: string;
	totalDescriptiveCount: number;
	totalDocumentCount: number;
	totalMcqCount: number;
	totalModuleCount: number;
	totalTopicCount: number;
	totalVideoCount: number;
	userStatus: string;
}
export interface CourseDetail {
    studentCourseId: string;
    courseFees: string;
    courseName: string;
    courseExamFormat: string[];
    userStatus: string;
    courseId: string;
    batchEndDate: string;
    batchStartDate?: string; // Marked as optional
    totalModuleCount: number;
    totalTopicCount: number;
    totalDocumentCount: number;
    totalVideoCount: number;
    totalMcqCount: number;
    totalDescriptiveCount?: number; // Marked as optional
    modules: Module[];
    paymentHistory: Payment[];
}

export interface Module {
    courseModuleId: string;
    courseModuleName: string;
    topics: Topic[];
    topicCount: number;
    documentCount: number;
    videoCount: number;
    mcqCount: number;
    descriptiveCount: number;
}

export interface Topic {
    courseModuleTopicId: string;
    courseModuleTopicName: string;
    courseDocumentUrls: DocumentUrl[];
    courseVideoUrls: VideoUrl[];
    courseShortUrl: string[];
    courseVideoUrlPath: VideoUrlPath[];
    topicMcqCount: number;
    topicDescriptiveCount: number;
}

export interface DocumentUrl {
    url: string;
    pages?: number; // Marked as optional
    originalPath?: string; // Marked as optional
}

export interface VideoUrl {
    url: string;
    duration: number;
    shortId: string;
    originalUrl: string;
    isExpired: boolean;
}

export interface VideoUrlPath {
    url: string;
}

export interface Payment {
    paymentOn: string;
    paymentDue: string;
    payment: number;
}

export interface StudentCourseDetailsData {
	result: CourseDetail[];
}

