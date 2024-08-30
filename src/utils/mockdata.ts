import {Asset} from "@assets/images";
import {SvgIcons} from "@assets/svg/svgIcons";
import {COLORS} from "@shared/theme/colors";

export const FacultyeventMothData = [
	{
		lectureTimeTableId: "0c14ae83-b89e-4013-957c-c56f907c9061",
		type: "lecture",
		startTime: "09:00",
		endTime: "10:00",
		date: "2024-06-25T00:00:00.000Z",
		branch: {
			branchId: "5b75d082-a4fc-45aa-8481-e75bef6c1d1f",
			branchName: "shiverangini",
			state: {
				state_id: "22fa5f5e-4530-4b1a-99d9-892922f8a2d4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "08eb6886-6304-4e3f-bfee-bac262f21d19",
				city_name: "Surat",
				state_id: "d86c0bbc-1509-4f67-aa9d-1951149c9a1b"
			},
			area: {
				area_id: "546c79c7-125f-4710-90ae-85c1eb35ab78",
				area_name: "Maninagar",
				city_id: "3bedc864-872a-45da-bd78-7fbb33df8811"
			}
		},
		faculty: {
			facultyId: "b1034460-45cd-451a-b832-3c24cb0b7600",
			user: {
				facultyName: "anisha"
			}
		},
		courseModule: {
			moduleId: "bd3c0596-b212-4d3f-b17d-df8766dc2f0c",
			moduleName: "Physics",
			courseDetails: {
				courseName: "Science",
				courseId: "ea95db65-1252-4257-b86a-ece18e0c58e3"
			}
		},
		branch_classroom: {
			branchClassroomId: "80503173-ecb8-4a55-89e7-4dbeb417da77",
			classNo: 1,
			className: "abc"
		},
		batch: {
			batchId: "77136d75-3465-4ba3-91ad-4862e0b0dac5",
			batchNo: "2"
		},
		attendanceDetails: [
			{id: "1", name: "Charlie Dokidis"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		]
	},
	{
		lectureTimeTableId: "560d9d6c-4fcf-4a9c-9746-62118649e813",
		type: "online_exam",
		startTime: "09:00",
		endTime: "10:00",
		date: "2024-06-21T00:00:00.000Z",
		branch: {
			branchId: "934a8668-8b89-4783-809f-91502b698d5a",
			branchName: "paldi",
			state: {
				state_id: "d86c0bbc-1509-4f67-aa9d-1951149c9a1b",
				state_name: "Gujarat"
			},
			city: {
				city_id: "3bedc864-872a-45da-bd78-7fbb33df8811",
				city_name: "Ahmedabad",
				state_id: "d86c0bbc-1509-4f67-aa9d-1951149c9a1b"
			},
			area: {
				area_id: "65d16c89-0688-4a4e-9fa8-a67c59f9223a",
				area_name: "Vastrapur",
				city_id: "3bedc864-872a-45da-bd78-7fbb33df8811"
			}
		},
		faculty: {
			facultyId: "b1034460-45cd-451a-b832-3c24cb0b7600",
			user: {
				facultyName: "anisha"
			}
		},
		courseModule: {
			moduleId: "bc3f0fa1-49a2-487d-b327-8f8672d93eff",
			moduleName: "communication",
			courseDetails: {
				courseName: "Arts",
				courseId: "94a1d7de-9bc2-44c8-ab9e-ba3c6b7b5a29"
			}
		},
		branch_classroom: {
			branchClassroomId: "0b2ebb16-9265-448a-9e20-478c293c9028",
			classNo: 4,
			className: "test2"
		},
		batch: {
			batchId: "fe713ec5-b0cb-4bf1-bd08-ef5a9e8d6887",
			batchNo: "1"
		},
		attendanceDetails: [
			{id: "1", name: "Drashti Gajjar"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		]
	},
	{
		lectureTimeTableId: "89aa5850-5152-4d7b-9c83-3838ee301b51",
		type: "lecture",
		startTime: "09:00",
		endTime: "10:00",
		date: "2024-06-20T00:00:00.000Z",
		branch: {
			branchId: "934a8668-8b89-4783-809f-91502b698d5a",
			branchName: "paldi",
			state: {
				state_id: "d86c0bbc-1509-4f67-aa9d-1951149c9a1b",
				state_name: "Gujarat"
			},
			city: {
				city_id: "3bedc864-872a-45da-bd78-7fbb33df8811",
				city_name: "Ahmedabad",
				state_id: "d86c0bbc-1509-4f67-aa9d-1951149c9a1b"
			},
			area: {
				area_id: "65d16c89-0688-4a4e-9fa8-a67c59f9223a",
				area_name: "Vastrapur",
				city_id: "3bedc864-872a-45da-bd78-7fbb33df8811"
			}
		},
		faculty: {
			facultyId: "b1034460-45cd-451a-b832-3c24cb0b7600",
			user: {
				facultyName: "anisha"
			}
		},
		courseModule: {
			moduleId: "bc3f0fa1-49a2-487d-b327-8f8672d93eff",
			moduleName: "communication",
			courseDetails: {
				courseName: "Arts",
				courseId: "94a1d7de-9bc2-44c8-ab9e-ba3c6b7b5a29"
			}
		},
		branch_classroom: {
			branchClassroomId: "0b2ebb16-9265-448a-9e20-478c293c9028",
			classNo: 4,
			className: "test2"
		},
		batch: {
			batchId: "fe713ec5-b0cb-4bf1-bd08-ef5a9e8d6887",
			batchNo: "1"
		},
		attendanceDetails: [
			{id: "1", name: "Daxesh Panchal"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		]
	},
	{
		lectureTimeTableId: "b9b60b77-ae32-470d-b890-ee84903304e9",
		type: "lecture",
		startTime: "09:00",
		endTime: "10:00",
		date: "2024-06-24T00:00:00.000Z",
		branch: {
			branchId: "5b75d082-a4fc-45aa-8481-e75bef6c1d1f",
			branchName: "shiverangini",
			state: {
				state_id: "22fa5f5e-4530-4b1a-99d9-892922f8a2d4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "08eb6886-6304-4e3f-bfee-bac262f21d19",
				city_name: "Surat",
				state_id: "d86c0bbc-1509-4f67-aa9d-1951149c9a1b"
			},
			area: {
				area_id: "546c79c7-125f-4710-90ae-85c1eb35ab78",
				area_name: "Maninagar",
				city_id: "3bedc864-872a-45da-bd78-7fbb33df8811"
			}
		},
		faculty: {
			facultyId: "b1034460-45cd-451a-b832-3c24cb0b7600",
			user: {
				facultyName: "anisha"
			}
		},
		courseModule: {
			moduleId: "bd3c0596-b212-4d3f-b17d-df8766dc2f0c",
			moduleName: "Physics",
			courseDetails: {
				courseName: "Science",
				courseId: "ea95db65-1252-4257-b86a-ece18e0c58e3"
			}
		},
		branch_classroom: {
			branchClassroomId: "80503173-ecb8-4a55-89e7-4dbeb417da77",
			classNo: 1,
			className: "abc"
		},
		batch: {
			batchId: "77136d75-3465-4ba3-91ad-4862e0b0dac5",
			batchNo: "2"
		},
		attendanceDetails: [
			{id: "1", name: "Alex Johnson"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Charlie Dokidis"}
		]
	},
	{
		lectureTimeTableId: "ce7f0de7-69d9-44cc-9cba-a67522e099e5",
		type: "lecture",
		startTime: "09:00",
		endTime: "10:00",
		date: "2024-06-23T00:00:00.000Z",
		branch: {
			branchId: "5b75d082-a4fc-45aa-8481-e75bef6c1d1f",
			branchName: "shiverangini",
			state: {
				state_id: "22fa5f5e-4530-4b1a-99d9-892922f8a2d4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "08eb6886-6304-4e3f-bfee-bac262f21d19",
				city_name: "Surat",
				state_id: "d86c0bbc-1509-4f67-aa9d-1951149c9a1b"
			},
			area: {
				area_id: "546c79c7-125f-4710-90ae-85c1eb35ab78",
				area_name: "Maninagar",
				city_id: "3bedc864-872a-45da-bd78-7fbb33df8811"
			}
		},
		faculty: {
			facultyId: "b1034460-45cd-451a-b832-3c24cb0b7600",
			user: {
				facultyName: "anisha"
			}
		},
		courseModule: {
			moduleId: "bd3c0596-b212-4d3f-b17d-df8766dc2f0c",
			moduleName: "Physics",
			courseDetails: {
				courseName: "Science",
				courseId: "ea95db65-1252-4257-b86a-ece18e0c58e3"
			}
		},
		branch_classroom: {
			branchClassroomId: "80503173-ecb8-4a55-89e7-4dbeb417da77",
			classNo: 1,
			className: "abc"
		},
		batch: {
			batchId: "77136d75-3465-4ba3-91ad-4862e0b0dac5",
			batchNo: "2"
		},
		attendanceDetails: [
			{id: "1", name: "Jane Smith"},
			{id: "2", name: "Charlie Dokidis"},
			{id: "3", name: "Alex Johnson"},
			{id: "4", name: "John Doe"}
		]
	}
];

export const StudentTimeTableData = [
	{
		lectureTimeTableId: "7025fb4f-a6cd-4c6b-9890-710506b10999",
		type: "lecture",
		facultyId: "6fd3adc9-3529-41b4-ac0c-b691cadc436e",
		startTime: "09:00 AM",
		endTime: "10:00 AM",
		date: "2024-05-23T00:00:00.000Z",
		branch: {
			branchId: "0d9d8ab2-7343-4c72-814b-367d64a57860",
			branchName: "ranip",
			state: {
				state_id: "8a91dc8e-d965-44e1-a2dc-015c56f99ef4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "084c13e3-c209-4b07-83a4-d9e91237779e",
				city_name: "Gandhinagar",
				state_id: "fd289850-9a7d-43b4-b31a-90c509eecccc"
			},
			area: {
				area_id: "02279b25-5ab6-4d61-8fef-f67528488872",
				area_name: "Maninagar",
				city_id: "e58971cb-b66f-4ffe-b882-0f641dab7604"
			}
		},
		course_modules_topic: {
			topicId: "e07f499a-ccbe-494a-8e62-6c0720f6e58a",
			topicName: "Financial Accounting",
			documentUrl: null,
			videoUrls: null,
			courseDetails: {
				courseName: "USA T",
				courseId: "14a299d9-fc40-4885-83ad-9d2b1126119d"
			},
			course_module: {
				courseModuleName: "science",
				courseModuleId: "5691803e-dada-46e8-a44e-5162de5a5183"
			}
		},
		branch_classroom: {
			branchClassroomId: "a0cc5d34-7683-4e6b-86f8-ba67f53b5715",
			classNo: 2,
			className: "def"
		},
		batch: {
			batchId: "9deb201c-22c0-41b0-ba08-f304381852b0",
			batchNo: "3"
		},
		attendanceData: [
			{id: "1", name: "Charlie Dokidis"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		],
		courseModulesCount: 0,
		courseModuleTopicsCount: 0,
		documentUrlsCount: 0,
		videoUrlsCount: 0
	},
	{
		lectureTimeTableId: "a11dc601-f9b2-4741-b7a6-4d516ee5a5d8",
		type: "online_exam",
		facultyId: "6fd3adc9-3529-41b4-ac0c-b691cadc436e",
		startTime: "09:00 AM",
		endTime: "10:00 AM",
		date: "2024-05-18T00:00:00.000Z",
		branch: {
			branchId: "0d9d8ab2-7343-4c72-814b-367d64a57860",
			branchName: "ranip",
			state: {
				state_id: "8a91dc8e-d965-44e1-a2dc-015c56f99ef4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "084c13e3-c209-4b07-83a4-d9e91237779e",
				city_name: "Gandhinagar",
				state_id: "fd289850-9a7d-43b4-b31a-90c509eecccc"
			},
			area: {
				area_id: "02279b25-5ab6-4d61-8fef-f67528488872",
				area_name: "Maninagar",
				city_id: "e58971cb-b66f-4ffe-b882-0f641dab7604"
			}
		},
		course_modules_topic: {
			topicId: "e07f499a-ccbe-494a-8e62-6c0720f6e58a",
			topicName: "Managerial and Cost Accounting",
			documentUrl: null,
			videoUrls: null,
			courseDetails: {
				courseName: "USA T",
				courseId: "14a299d9-fc40-4885-83ad-9d2b1126119d"
			},
			course_module: {
				courseModuleName: "science",
				courseModuleId: "5691803e-dada-46e8-a44e-5162de5a5183"
			}
		},
		branch_classroom: {
			branchClassroomId: "a0cc5d34-7683-4e6b-86f8-ba67f53b5715",
			classNo: 2,
			className: "def"
		},
		batch: {
			batchId: "9deb201c-22c0-41b0-ba08-f304381852b0",
			batchNo: "3"
		},
		attendanceData: [
			{id: "1", name: "Charlie Dokidis"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		],
		courseModulesCount: 0,
		courseModuleTopicsCount: 0,
		documentUrlsCount: 0,
		videoUrlsCount: 0
	},
	{
		lectureTimeTableId: "bf64f986-0f98-457e-8d46-d6d7b2aa42df",
		type: "online_exam",
		facultyId: "6fd3adc9-3529-41b4-ac0c-b691cadc436e",
		startTime: "09:00 AM",
		endTime: "10:00 AM",
		date: "2024-05-19T00:00:00.000Z",
		branch: {
			branchId: "0d9d8ab2-7343-4c72-814b-367d64a57860",
			branchName: "ranip",
			state: {
				state_id: "8a91dc8e-d965-44e1-a2dc-015c56f99ef4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "084c13e3-c209-4b07-83a4-d9e91237779e",
				city_name: "Gandhinagar",
				state_id: "fd289850-9a7d-43b4-b31a-90c509eecccc"
			},
			area: {
				area_id: "02279b25-5ab6-4d61-8fef-f67528488872",
				area_name: "Maninagar",
				city_id: "e58971cb-b66f-4ffe-b882-0f641dab7604"
			}
		},
		course_modules_topic: {
			topicId: "e07f499a-ccbe-494a-8e62-6c0720f6e58a",
			topicName: "production",
			documentUrl: null,
			videoUrls: null,
			courseDetails: {
				courseName: "USA T",
				courseId: "14a299d9-fc40-4885-83ad-9d2b1126119d"
			},
			course_module: {
				courseModuleName: "science",
				courseModuleId: "5691803e-dada-46e8-a44e-5162de5a5183"
			}
		},
		branch_classroom: {
			branchClassroomId: "a0cc5d34-7683-4e6b-86f8-ba67f53b5715",
			classNo: 2,
			className: "def"
		},
		batch: {
			batchId: "9deb201c-22c0-41b0-ba08-f304381852b0",
			batchNo: "3"
		},
		attendanceData: [
			{id: "1", name: "Charlie Dokidis"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		],

		courseModulesCount: 1,
		courseModuleTopicsCount: 1,
		documentUrlsCount: 0,
		videoUrlsCount: 0
	},
	{
		lectureTimeTableId: "d6a3cd6f-c93d-4ca2-a3a6-a3a51e45b941",
		type: "lecture",
		facultyId: "6fd3adc9-3529-41b4-ac0c-b691cadc436e",
		startTime: "09:00 AM",
		endTime: "10:00 AM",
		date: "2024-06-26T00:00:00.000Z",
		branch: {
			branchId: "0d9d8ab2-7343-4c72-814b-367d64a57860",
			branchName: "ranip",
			state: {
				state_id: "8a91dc8e-d965-44e1-a2dc-015c56f99ef4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "084c13e3-c209-4b07-83a4-d9e91237779e",
				city_name: "Gandhinagar",
				state_id: "fd289850-9a7d-43b4-b31a-90c509eecccc"
			},
			area: {
				area_id: "02279b25-5ab6-4d61-8fef-f67528488872",
				area_name: "Maninagar",
				city_id: "e58971cb-b66f-4ffe-b882-0f641dab7604"
			}
		},
		course_modules_topic: {
			topicId: "e07f499a-ccbe-494a-8e62-6c0720f6e58a",
			topicName: "Taxation",
			documentUrl: null,
			videoUrls: null,
			courseDetails: {
				courseName: "USA T",
				courseId: "14a299d9-fc40-4885-83ad-9d2b1126119d"
			},
			course_module: {
				courseModuleName: "science",
				courseModuleId: "5691803e-dada-46e8-a44e-5162de5a5183"
			}
		},
		branch_classroom: {
			branchClassroomId: "a0cc5d34-7683-4e6b-86f8-ba67f53b5715",
			classNo: 2,
			className: "def"
		},
		batch: {
			batchId: "9deb201c-22c0-41b0-ba08-f304381852b0",
			batchNo: "3"
		},
		attendanceData: [
			{id: "1", name: "Charlie Dokidis"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		],
		courseModulesCount: 0,
		courseModuleTopicsCount: 0,
		documentUrlsCount: 0,
		videoUrlsCount: 0
	},
	{
		lectureTimeTableId: "d6a3cd6f-c93d-4ca2-a3a6-a3a51e45b941",
		type: "offline_exam",
		facultyId: "6fd3adc9-3529-41b4-ac0c-b691cadc436e",
		startTime: "09:00 AM",
		endTime: "10:00 AM",
		date: "2024-06-26T00:00:00.000Z",
		branch: {
			branchId: "0d9d8ab2-7343-4c72-814b-367d64a57860",
			branchName: "ranip",
			state: {
				state_id: "8a91dc8e-d965-44e1-a2dc-015c56f99ef4",
				state_name: "Uttranchal"
			},
			city: {
				city_id: "084c13e3-c209-4b07-83a4-d9e91237779e",
				city_name: "Gandhinagar",
				state_id: "fd289850-9a7d-43b4-b31a-90c509eecccc"
			},
			area: {
				area_id: "02279b25-5ab6-4d61-8fef-f67528488872",
				area_name: "Maninagar",
				city_id: "e58971cb-b66f-4ffe-b882-0f641dab7604"
			}
		},
		course_modules_topic: {
			topicId: "e07f499a-ccbe-494a-8e62-6c0720f6e58a",
			topicName: "Taxation",
			documentUrl: null,
			videoUrls: null,
			courseDetails: {
				courseName: "USA T",
				courseId: "14a299d9-fc40-4885-83ad-9d2b1126119d"
			},
			course_module: {
				courseModuleName: "science",
				courseModuleId: "5691803e-dada-46e8-a44e-5162de5a5183"
			}
		},
		branch_classroom: {
			branchClassroomId: "a0cc5d34-7683-4e6b-86f8-ba67f53b5715",
			classNo: 2,
			className: "def"
		},
		batch: {
			batchId: "9deb201c-22c0-41b0-ba08-f304381852b0",
			batchNo: "3"
		},
		attendanceData: [
			{id: "1", name: "Charlie Dokidis"},
			{id: "2", name: "John Doe"},
			{id: "3", name: "Jane Smith"},
			{id: "4", name: "Alex Johnson"}
		],
		courseModulesCount: 0,
		courseModuleTopicsCount: 0,
		documentUrlsCount: 0,
		videoUrlsCount: 0
	}
];

export const eventData = [
	{
		timetableData: {
			timetableId: "7025fb4f-a6cd-4c6b-9890-710506b10999",
			branchId: "0d9d8ab2-7343-4c72-814b-367d64a57860",
			branchClassroomId: "a0cc5d34-7683-4e6b-86f8-ba67f53b5715",
			courseModuleId: "dcd61bb7-2ffd-49ff-b7ff-557ed08bb608",
			batchId: "9deb201c-22c0-41b0-ba08-f304381852b0",
			type: "lecture",
			facultyId: "6fd3adc9-3529-41b4-ac0c-b691cadc436e",
			startTime: "09:00",
			endTime: "10:00",
			date: "2024-05-2000:00:00.000Z",
			branch: {
				branchId: "0d9d8ab2-7343-4c72-814b-367d64a57860",
				branchName: "ranip",
				state: {
					state_id: "8a91dc8e-d965-44e1-a2dc-015c56f99ef4",
					state_name: "Uttranchal"
				},
				city: {
					city_id: "084c13e3-c209-4b07-83a4-d9e91237779e",
					city_name: "Gandhinagar",
					state_id: "fd289850-9a7d-43b4-b31a-90c509eecccc"
				},
				area: {
					area_id: "02279b25-5ab6-4d61-8fef-f67528488872",
					area_name: "Maninagar",
					city_id: "e58971cb-b66f-4ffe-b882-0f641dab7604"
				}
			},
			branch_classroom: {
				branchClassroomId: "a0cc5d34-7683-4e6b-86f8-ba67f53b5715",
				classNo: 2,
				className: "def"
			},
			batch: {
				batchId: "9deb201c-22c0-41b0-ba08-f304381852b0",
				batchNo: "3"
			},
			faculty: {
				facultyId: "6fd3adc9-3529-41b4-ac0c-b691cadc436e",
				user: {
					facultyName: "kevin"
				}
			},
			course_modules: []
		},
		totalItems: 4,
		totalPages: 1,
		currentPage: 1
	}
];

export const data = [
	{label: "Item 1", value: "1"},
	{label: "Item 2", value: "2"},
	{label: "Item 3", value: "3"},
	{label: "Item 4", value: "4"},
	{label: "Item 5", value: "5"},
	{label: "Item 6", value: "6"},
	{label: "Item 7", value: "7"},
	{label: "Item 8", value: "8"}
];

export const attendanceData = [
	{id: "1", name: "Charlie Dokidis"},
	{id: "2", name: "John Doe"},
	{id: "3", name: "Jane Smith"},
	{id: "4", name: "Alex Johnson"}
];

export const topics = {
	"Introduction to US Accounting": [
		"Overview",
		"History",
		"Principles",
		"Current Practices"
	],
	"Financial Accounting": [
		"Financial Statements",
		"Accounting Cycle",
		"Assets and Liabilities",
		"Equity"
	],
	"Managerial and Cost Accounting": [
		"Cost Behaviors",
		"Costing Methods",
		"Budgeting",
		"Performance Measurement"
	],
	Taxation: [
		"Tax Principles",
		"Corporate Tax",
		"Individual Tax",
		"Tax Planning"
	],
	Auditing: [
		"Audit Process",
		"Internal Controls",
		"Types of Audits",
		"Audit Reports"
	],
	"Business Law and Ethics": [
		"Legal Environment",
		"Business Ethics",
		"Contracts",
		"Employment Law"
	]
};
export const caQuestions = [
	{
		question:
			"Which of the following financial statements reports a company’s financial position at a specific point in time?",
		options: [
			{option: "Income Statement", correct: false},
			{option: "Statement of Cash Flows", correct: false},
			{option: "Balance Sheet", correct: true},
			{option: "Statement of Retained Earnings", correct: false}
		]
	},
	{
		question: "What is the primary purpose of an income statement?",
		options: [
			{
				option:
					"To show the financial position of a company at a specific point in time",
				correct: false
			},
			{
				option:
					"To provide a summary of a company’s revenues and expenses over a period of time",
				correct: true
			},
			{
				option: "To list a company’s assets, liabilities, and equity",
				correct: false
			},
			{
				option: "To calculate the return on investment for shareholders",
				correct: false
			}
		]
	},
	{
		question: "What does ROI stand for?",
		options: [
			{option: "Return on Interest", correct: false},
			{option: "Rate of Interest", correct: false},
			{option: "Return on Investment", correct: true},
			{option: "Rate of Investment", correct: false}
		]
	},
	{
		question:
			"Which accounting principle states that revenue should be recognized when it is earned, regardless of when payment is received?",
		options: [
			{option: "Matching Principle", correct: false},
			{option: "Conservatism Principle", correct: false},
			{option: "Revenue Recognition Principle", correct: true},
			{option: "Materiality Principle", correct: false}
		]
	},
	{
		question: "What is the formula for calculating Return on Assets (ROA)?",
		options: [
			{option: "Net Income / Total Equity", correct: false},
			{option: "Net Income / Total Liabilities", correct: false},
			{option: "Net Income / Total Assets", correct: true},
			{option: "Total Equity / Total Assets", correct: false}
		]
	},
	{
		question: "Which of the following is a current asset?",
		options: [
			{option: "Land", correct: false},
			{option: "Equipment", correct: false},
			{option: "Accounts Receivable", correct: true},
			{option: "Buildings", correct: false}
		]
	},
	{
		question: "What does GAAP stand for?",
		options: [
			{option: "Generally Accepted Accounting Principles", correct: true},
			{option: "Generally Acknowledged Accounting Procedures", correct: false},
			{option: "General Accounting Assessment Principles", correct: false},
			{option: "General Accounting and Auditing Practices", correct: false}
		]
	},
	{
		question:
			"Which financial statement shows the changes in a company’s cash and cash equivalents over a period of time?",
		options: [
			{option: "Income Statement", correct: false},
			{option: "Balance Sheet", correct: false},
			{option: "Statement of Cash Flows", correct: true},
			{option: "Statement of Retained Earnings", correct: false}
		]
	},
	{
		question: "What is the purpose of the Sarbanes-Oxley Act?",
		options: [
			{option: "To regulate taxation laws", correct: false},
			{option: "To regulate financial institutions", correct: false},
			{
				option: "To prevent accounting fraud and improve corporate governance",
				correct: true
			},
			{option: "To regulate international trade agreements", correct: false}
		]
	},
	{
		question:
			"Which financial statement summarizes a company’s revenues and expenses over a period of time?",
		options: [
			{option: "Balance Sheet", correct: false},
			{option: "Income Statement", correct: true},
			{option: "Statement of Cash Flows", correct: false},
			{option: "Statement of Retained Earnings", correct: false}
		]
	},
	{
		question: "What is depreciation?",
		options: [
			{option: "An increase in the value of an asset", correct: false},
			{option: "A decrease in the value of an asset", correct: true},
			{option: "A method of calculating profit", correct: false},
			{option: "A method of calculating revenue", correct: false}
		]
	},
	{
		question: "Which of the following is a long-term liability?",
		options: [
			{option: "Accounts Payable", correct: false},
			{option: "Short-term Loan", correct: false},
			{option: "Bonds Payable", correct: true},
			{option: "Accrued Expenses", correct: false}
		]
	},
	{
		question: "What is the purpose of an audit?",
		options: [
			{option: "To prepare financial statements", correct: false},
			{option: "To verify the accuracy of financial statements", correct: true},
			{option: "To calculate taxes owed", correct: false},
			{option: "To calculate return on investment", correct: false}
		]
	},
	{
		question:
			"Which accounting principle states that expenses should be recorded in the same period as the revenues they generate?",
		options: [
			{option: "Revenue Recognition Principle", correct: false},
			{option: "Matching Principle", correct: true},
			{option: "Conservatism Principle", correct: false},
			{option: "Materiality Principle", correct: false}
		]
	},
	{
		question: "What is the purpose of the Statement of Cash Flows?",
		options: [
			{
				option:
					"To report a company’s financial position at a specific point in time",
				correct: false
			},
			{
				option:
					"To summarize a company’s revenues and expenses over a period of time",
				correct: false
			},
			{
				option:
					"To show the changes in a company’s cash and cash equivalents over a period of time",
				correct: true
			},
			{
				option:
					"To provide a summary of a company’s shareholders’ equity over a period of time",
				correct: false
			}
		]
	}
];

export const payFeesData = [
	{
		feesAmount: "₹ 1000.00",
		InstalmentId: "1st Instalment",
		paidDetails: "Paid on 20 Jan 2024",
		receipt: true
	},
	{
		feesAmount: "₹ 1000.00",
		InstalmentId: "2nd Instalment",
		paidDetails: "Today, 20 Feb 2024",
		receipt: false
	},
	{
		feesAmount: "₹ 1000.00",
		InstalmentId: "3rd Instalment",
		paidDetails: "Due at 20 Mar 2024",
		receipt: false
	}
];

export const courseData = [
	{
		studentCourseId: "2edc6bf0-0a1a-4425-9aff-2579d60694ae",
		courseFees: "10000",
		courseName: "science",
		courseId: "b64680e3-a24f-4dc2-b43f-4f30c51eb635",
		area: "Maninagar",
		city: "Ahmedabad",
		totalModuleCount: 1,
		totalTopicCount: 2,
		totalDocumentCount: 0,
		totalVideoCount: 0,
		totalMcqCount: 5,
		modules: [
			{
				courseModuleId: "c7e621a0-1dec-449b-86d3-d8f4b342acd8",
				courseModuleName: "force",
				topics: [
					{
						courseModuleTopicId: "78e68c5d-e481-4ad9-9ae3-afaab397d47f",
						courseModuleTopicName: "force_1",
						courseDocumentUrls: [],
						courseVideoUrls: []
					},
					{
						courseModuleTopicId: "86bbd539-c2e9-4294-8542-675786e02dcb",
						courseModuleTopicName: "force_2",
						courseDocumentUrls: [],
						courseVideoUrls: []
					}
				],
				topicCount: 2,
				documentCount: 0,
				videoCount: 0,
				mcqCount: 5
			}
		]
	},
	{
		studentCourseId: "2edc6bf0-0a1a-4425-9aff-2579d60694ae",
		courseFees: "10000",
		courseName: "science",
		courseId: "b64680e3-a24f-4dc2-b43f-4f30c51eb635",
		area: "Maninagar",
		city: "Ahmedabad",
		totalModuleCount: 1,
		totalTopicCount: 2,
		totalDocumentCount: 0,
		totalVideoCount: 0,
		totalMcqCount: 5,
		modules: [
			{
				courseModuleId: "c7e621a0-1dec-449b-86d3-d8f4b342acd8",
				courseModuleName: "Physics",
				topics: [
					{
						courseModuleTopicId: "78e68c5d-e481-4ad9-9ae3-afaab397d47f",
						courseModuleTopicName: "force_1",
						courseDocumentUrls: [],
						courseVideoUrls: []
					},
					{
						courseModuleTopicId: "86bbd539-c2e9-4294-8542-675786e02dcb",
						courseModuleTopicName: "force_2",
						courseDocumentUrls: [],
						courseVideoUrls: []
					}
				],
				topicCount: 2,
				documentCount: 0,
				videoCount: 0,
				mcqCount: 5
			}
		]
	},
	{
		studentCourseId: "2edc6bf0-0a1a-4425-9aff-2579d60694ae",
		courseFees: "10000",
		courseName: "Maths",
		courseId: "b64680e3-a24f-4dc2-b43f-4f30c51eb635",
		area: "Ranip",
		city: "Ahmedabad",
		totalModuleCount: 1,
		totalTopicCount: 2,
		totalDocumentCount: 0,
		totalVideoCount: 0,
		totalMcqCount: 5,
		modules: [
			{
				courseModuleId: "c7e621a0-1dec-449b-86d3-d8f4b342acd8",
				courseModuleName: "Maths",
				topics: [
					{
						courseModuleTopicId: "78e68c5d-e481-4ad9-9ae3-afaab397d47f",
						courseModuleTopicName: "force_1",
						courseDocumentUrls: [],
						courseVideoUrls: []
					},
					{
						courseModuleTopicId: "86bbd539-c2e9-4294-8542-675786e02dcb",
						courseModuleTopicName: "force_2",
						courseDocumentUrls: [],
						courseVideoUrls: []
					},
					{
						courseModuleTopicId: "86bbd539-c2e9-4294-8542-675786e02dcb",
						courseModuleTopicName: "force_2",
						courseDocumentUrls: [],
						courseVideoUrls: []
					}
				],
				topicCount: 2,
				documentCount: 0,
				videoCount: 0,
				mcqCount: 5
			}
		]
	},
	{
		studentCourseId: "2edc6bf0-0a1a-4425-9aff-2579d60694ae",
		courseFees: "10000",
		courseName: "Physics",
		courseId: "b64680e3-a24f-4dc2-b43f-4f30c51eb635",
		area: "Nikol",
		city: "Ahmedabad",
		totalModuleCount: 1,
		totalTopicCount: 2,
		totalDocumentCount: 0,
		totalVideoCount: 0,
		totalMcqCount: 5,
		modules: [
			{
				courseModuleId: "c7e621a0-1dec-449b-86d3-d8f4b342acd8",
				courseModuleName: "English",
				topics: [
					{
						courseModuleTopicId: "78e68c5d-e481-4ad9-9ae3-afaab397d47f",
						courseModuleTopicName: "force_1",
						courseDocumentUrls: [],
						courseVideoUrls: []
					}
				],
				topicCount: 2,
				documentCount: 0,
				videoCount: 0,
				mcqCount: 5
			}
		]
	}
];

export const adminDashboardData = [
	{
		id: "1",
		icon: SvgIcons.TELEPHONY_ICON,
		count: "65",
		description: "Telephonic Followups"
	},
	{
		id: "2",
		icon: SvgIcons.WALKING_ICON,
		count: "43",
		description: "Walk-In Followups"
	},
	{
		id: "3",
		icon: SvgIcons.TOTAL_STUDENT_ICON,
		count: "256",
		description: "Total Students"
	},
	{
		id: "4",
		icon: SvgIcons.FEES_DEADLINE_ICON,
		count: "₹5.5k",
		description: "Fees dues in next 3 days"
	},
	{
		id: "5",
		icon: SvgIcons.TOTAL_FEES_ICON,
		count: "₹60k",
		description: "Total Fees Due"
	},
	{
		id: "6",
		icon: SvgIcons.FACULTY_ICON,
		count: "20",
		description: "Total Faculty"
	}
];

export const monthlyErnollmentData = [
	{
		month: "July 2023",
		total_collection: 0
	},
	{
		month: "August 2023",
		total_collection: 0
	},
	{
		month: "September 2023",
		total_collection: 0
	},
	{
		month: "October 2023",
		total_collection: 0
	},
	{
		month: "November 2023",
		total_collection: 0
	},
	{
		month: "December 2023",
		total_collection: 0
	},
	{
		month: "January 2024",
		total_collection: 0
	},
	{
		month: "February 2024",
		total_collection: 0
	},
	{
		month: "March 2024",
		total_collection: 0
	},
	{
		month: "April 2024",
		total_collection: 0
	},
	{
		month: "May 2024",
		total_collection: 0
	},
	{
		month: "June 2024",
		total_collection: 0
	},
	{
		month: "July 2024",
		total_collection: "2.7k"
	}
];

export const InquiryData = [
	{
		value: 40,
		label: "Jan",
		spacing: 2,
		labelWidth: 30,
		labelTextStyle: {color: "gray"},
		frontColor: COLORS.PRIMARY_COLOR
	},
	{value: 20, frontColor: COLORS.BLACK, spacing: 2},
	{value: 50, frontColor: COLORS.GRAY20},
	{
		value: 50,
		label: "Feb",
		spacing: 2,
		labelWidth: 30,
		labelTextStyle: {color: "gray"},
		frontColor: COLORS.PRIMARY_COLOR
	},
	{value: 40, frontColor: COLORS.BLACK, spacing: 2},
	{value: 45, frontColor: COLORS.GRAY20},
	{
		value: 75,
		label: "Mar",
		spacing: 2,
		labelWidth: 30,
		labelTextStyle: {color: "gray"},
		frontColor: COLORS.PRIMARY_COLOR
	},
	{value: 25, frontColor: COLORS.BLACK, spacing: 2},
	{value: 55, frontColor: COLORS.GRAY20},
	{
		value: 30,
		label: "Apr",
		spacing: 2,
		labelWidth: 30,
		labelTextStyle: {color: "gray"},
		frontColor: COLORS.PRIMARY_COLOR
	},
	{value: 20, frontColor: COLORS.BLACK, spacing: 2},
	{value: 35, frontColor: COLORS.GRAY20},
	{
		value: 60,
		label: "May",
		spacing: 2,
		labelWidth: 30,
		labelTextStyle: {color: "gray"},
		frontColor: COLORS.PRIMARY_COLOR
	},
	{value: 40, frontColor: COLORS.BLACK, spacing: 2},
	{value: 55, frontColor: COLORS.GRAY20},
	{
		value: 65,
		label: "Jun",
		spacing: 2,
		labelWidth: 30,
		labelTextStyle: {color: "gray"},
		frontColor: COLORS.PRIMARY_COLOR
	},
	{value: 30, frontColor: COLORS.BLACK, spacing: 2},
	{value: 20, frontColor: COLORS.GRAY20}
];

export const yAxisLabelTextData = ["0k", "1k", "2k", "3k", "4k", "5k", "6k"];

export const inquiryOverViewData = ["0", "0.5", "1", "1.5", "2", "2.5", "3"];
