export interface ErrorsState {
	message: string;
	code: number;
	errorData: object;
}

export interface ProfileImageRequestData {
	status: boolean;
	code: number;
	message: string;
	result: {
		file: {
			fieldname: string;
			originalname: string;
			encoding: string;
			mimetype: string;
			destination: string;
			filename: string;
			path: string;
			size: number;
		};
	};
}

export interface ProfileImageUrlData {
	status: boolean;
	code: number;
	message:string
	result: {
		userPhotoUrl:string;
	};
}

export interface ProfilrImageResponse{
	imagePath:string
}