import { Asset } from "@assets/images";
import { COLORS } from "@shared/theme/colors";

export const studentsData = [
	{
		title: "Pending Fees",
		value: "$2545.25",
		color: COLORS.PRIMARY_COLOR
	},
	{
		title: "Enrollee Students",
		value: "254",
		color: COLORS.PURPLE
	},
	{
		title: "Faculties Fees",
		value: "$2545.25",
		color: COLORS.PURPLE10
	}
];

 export const graphData = {
	labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
	datasets: [
		{
			data: [4, 6, 9, 5, 3, 5, 1, 8],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.RED70 // Student fees color
		},
		{
			data: [5, 4, 2, 3, 6, 8, 6, 2],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.YELLOW20 // Faculty fees color
		}
	]
	// legend: ["Student fees", "Faculty Fees"]
};

export const todaygraphData = {
	labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
	datasets: [
		{
			data: [4, 6, 9, 5, 3, 5, 1, 8],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.RED70 // Student fees color
		},
		{
			data: [5, 4, 2, 3, 6, 8, 6, 2],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.YELLOW20 // Faculty fees color
		}
	]
	// legend: ["Student fees", "Faculty Fees"]
};

export const weekGraphData = {
	labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
	datasets: [
		{
			data: [5, 4, 2, 3, 6, 8, 6, 2],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.RED70 // Student fees color
		},
		{
			data: [4, 6, 9, 5, 3, 5, 1, 8],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.YELLOW20 // Faculty fees color
		}
	]
	// legend: ["Student fees", "Faculty Fees"]
};

export const monthGraphData = {
	labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
	datasets: [
		{
			data: [ 3, 5, 1, 8,2,9,7,4],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.RED70 // Student fees color
		},
		{
			data: [ 6, 8, 6, 2,9,1,4,5,],
			strokeWidth: 3,
			color: (opacity = 1) => COLORS.YELLOW20 // Faculty fees color
		}
	]
	// legend: ["Student fees", "Faculty Fees"]
};

export const enrolleeStudentData=[
	{
		image:Asset.AVATAR,
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		image:Asset.AVATAR,
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		image:Asset.AVATAR,
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		image:Asset.AVATAR,
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		image:Asset.AVATAR,
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	}
]

export const topLectureData=[
	{
		
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	},
	{
		
	name:"Courtney Henry",
	time:"8 Sep, 2020",
	view:"View"
	}
]

export const data = [1, 2, 3, 4, 5, 6];