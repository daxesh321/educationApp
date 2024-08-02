export interface Course {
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
    totalMCQCount?: number; // make this optional
    paymentHistory: [];
    modules: Module[];
  }

  export interface Module {
    courseModuleId: string;
    courseModuleName: string;
    topics: Topic[];
    topicCount: number;
    documentCount: number;
    videoCount: number;
    mcqCount: number;
  }

  export interface SelectedCourse {
    courseModuleIds: string[];
    courseModuleTopicIds: string[];
  }

  export interface Topic {
    courseModuleTopicId: string;
    courseModuleTopicName: string;
    courseDocumentUrls: string[];
    courseVideoUrls: string[];
  }