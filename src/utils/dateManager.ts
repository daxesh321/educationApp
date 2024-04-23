import moment from "moment";

export const formatNumberToTime = (number: number) => {
	const formattedTime = moment()
		.startOf("day")
		.add(number, "minutes")
		.format("mm:ss");
	return formattedTime;
};
