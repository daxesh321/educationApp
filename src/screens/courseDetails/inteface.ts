export interface CourseDocumentUrl {
	url: string;
	pages: number;
	originalPath: string;
	shortId:string;
}

export interface CourseVideoUrl {
	url: string;
	duration: number;
	shortId: string;
	originalUrl: string;
	isExpired: boolean;
	isAccessible:boolean
}

export interface CourseModuleTopic {
	courseModuleTopicId: string;
	courseModuleTopicName: string;
	courseVideoUrls: Array<CourseVideoUrl>;
	courseDocumentUrls: CourseDocumentUrl[];
}

export interface Module {
	courseModuleId: string;
	courseModuleName: string;
	topicCount: number;
	videoCount: number;
	documentCount: number;
	topics: CourseModuleTopic[];
}

export interface CourseDetailsData {
	studentCourseId: string;
	modules: Module[];
}

export interface ExpandedTopics {
	[key: string]: boolean;
}

export interface ExpandedModules {
	[key: string]: boolean;
}