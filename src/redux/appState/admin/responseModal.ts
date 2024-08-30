export interface AdminDashboardResponse {
	status: boolean;
	code: number;
	message: string;
	result: {
		walkinFollowUpsCount: string;
		totalStudentsCount: string;
		totalFeesDueCount:string;
		totalFacultyCount: string;
		courseWiseEnrollment: [
			{
				course_name: string;
				enrollment_count: string;
			},
		];
		todaysBirthdays: [];
		totalCollectionMonthWise: [
			{
				month: string;
				total_collection: number;
			},
			
		];
		inquiriesMonthWise: [
			{
				month: string;
				telephonic_inquiries_count: number;
				walkin_inquiries_count: number;
				enrollments_count: number;
			},
			
		];
	};
}
