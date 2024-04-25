import moment from "moment";

export const formatNumberToTime = (number: number) => {
	const formattedTime = moment()
		.startOf("day")
		.add(number, "seconds")
		.format("mm:ss");
	return formattedTime;
};
