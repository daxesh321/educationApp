export interface FeeItem {
	course_fees: number;
	installmentNo: string;
	payment: number;
	paymentDue: string;
	paymentGatewayId:  string;
	paymentMode: string;
	paymentOn: string;
	paymentRemarks: string;
	studentCourseId: string;
	studentId: string;
	studentPaymentId:  string;
	registrationAmount: string; // Add other fields as necessary
	branchName: string;
	batchNo: string;
	courseName: string;
	branchPhone: string;
	branchEmail: string;
	branchCin: string;
	address: string;
	paymentInWords: string;
	totalDueFees:string;
	createdAt:string;
	regPaymentMode:string
}
