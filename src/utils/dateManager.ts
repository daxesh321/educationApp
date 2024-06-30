import {DATE_FORMAT, DATE_MONTH_YEAR_FORMAT_TYPE} from "@shared/constant/appConfig";
import moment from "moment";

export const formatNumberToTime = (number: number) => {
	const formattedTime = moment()
		.startOf("day")
		.add(number, "seconds")
		.format("mm:ss");
	return formattedTime;
};

export const getCurrentTime = (type:string)=>{
	return moment().format(type)
}
export const getFormattedDate = (val: any, type: string) => {
	let lastSyncDate = "";
	switch (type) {
		case DATE_FORMAT.DDMMYYYY:
			lastSyncDate = moment(val).format("DD/MM/YYYY");
			break;
		case DATE_FORMAT.YYYYMMDD:
			lastSyncDate = moment(val).format("YYYY/MM/DD");
			break;
		case DATE_FORMAT.YYYY_MM_DD:
			lastSyncDate = moment(val).format("YYYY-MM-DD");
			break;
		case DATE_FORMAT.MMM_TO_YYYY_MM_DD:
			lastSyncDate = moment(val, "MMM").format("YYYY-MM-DD");
			break;
		case DATE_FORMAT.MMM:
			lastSyncDate = moment(val).format("MMM");
			break;
		case DATE_FORMAT.YYYY:
			lastSyncDate = moment(val).format("YYYY");
			break;
		case DATE_FORMAT.DDD_MMM_DD:
			lastSyncDate = moment(val).format(DATE_FORMAT.DDD_MMM_DD);
			break;
		case DATE_FORMAT.DDMMMYYYY:
			lastSyncDate = moment(val).format(DATE_FORMAT.DDMMMYYYY);
			break;
		case DATE_FORMAT.DDDD_DD_MMM_YYYY:
			lastSyncDate = moment(val).format(DATE_FORMAT.DDDD_DD_MMM_YYYY);
			break;
		default:
			break;
	}
	return lastSyncDate;
};

export const getCurrentDate = () => {
	return new Date();
};

export const getDateMonthYear = (value: any, type: string) => {
	switch (type) {
	  case DATE_MONTH_YEAR_FORMAT_TYPE.MONTH:
		return moment(value).format('MMM').toUpperCase();
	  case DATE_MONTH_YEAR_FORMAT_TYPE.YEAR:
		return moment(value, 'YYYY-MM-DD').format('YYYY');
	  case DATE_MONTH_YEAR_FORMAT_TYPE.DATE:
		return moment(value, 'YYYY-MM-DD').format('DD');
	  case DATE_MONTH_YEAR_FORMAT_TYPE.DAY:
		return moment(value, 'YYYY-MM-DD').format('ddd');
	}
  };

  
  export const getDaysArray = (month: string, year: string) => {
	const dateString = `${month} ${year}`;
	const dateFormat = moment(dateString, "MMM YYYY").format("YYYY-MM-DD");
	const date = new Date(dateFormat);
	const monthIndex = date.getMonth();
	date.setDate(1);
	const allDays = [];
  
	while (date.getMonth() === monthIndex) {
	  const d = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
	  allDays.push(d);
	  date.setDate(date.getDate() + 1);
	}
  
	return allDays;
  };
