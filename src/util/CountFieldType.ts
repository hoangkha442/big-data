import { IListing } from "./ConvertType";

export const countFieldTypes = (
  table: IListing[],
  fieldName: string,
  IP: string
): [string, number][] => {
  const counts: { [key: string]: number } = {};

  table.forEach((item) => {
    if (fieldName in item && item.IP === IP) {
      const fieldType = item[fieldName];
      counts[fieldType] = counts[fieldType] ? counts[fieldType] + 1 : 1;
    }
  });

  return Object.entries(counts).map(([fieldType, count]) => [fieldType, count]);
};

export const countFieldTypesNoIp = (
  table: IListing[],
  fieldName: string
): [string, number][] => {
  const counts: { [key: string]: number } = {};

  table.forEach((item) => {
    if (fieldName in item) {
      const fieldType = item[fieldName];
      counts[fieldType] = counts[fieldType] ? counts[fieldType] + 1 : 1;
    }
  });

  return Object.entries(counts).map(([fieldType, count]) => [fieldType, count]);
};

export const countIP = (table: IListing[], IP: string) => {
  let totalCount = 0;

  table.forEach((item) => {
    if (item.IP === IP) {
      totalCount++;
    }
  });

  return totalCount.toString();
};

export const spanTime = (timeEarliest: string, timeLatest: string) => {
  const earliestDate = new Date(timeEarliest);
  const latestDate = new Date(timeLatest);

  const diffTime = (latestDate.getTime() - earliestDate.getTime()) / 60000;
  if (diffTime <= 60) {
    return '1m';
  } else if (diffTime <= 720) {
    return '5m';
  } else if (diffTime <= 1440) {
    return '10m';
  } else if (diffTime <= 2880) {
    return '20m';
  } else if (diffTime <= 10800) {
    return '1h';
  } else if (diffTime <= 20160) {
    return '2h';
  } else if (diffTime <= 40320) {
    return '4h';
  } else if (diffTime < 80640) {
    return '1d';
  } else if (diffTime < 403200) {
    return '1w';
  } else {
    return '';
  }
};

export const spanTimeRange = (timeFrom: number, unitFrom: string, timeTo: number, unitTo: string) => {
  let convertedTimeFrom = timeFrom;
  if (unitFrom === "h") {
    convertedTimeFrom *= 60;
  } else if (unitFrom === "d") {
    convertedTimeFrom *= 60 * 24;
  } else if (unitFrom === "mon") {
    convertedTimeFrom *= 60 * 24 * 30;
  } else if (unitFrom === "y") {
    convertedTimeFrom *= 60 * 24 * 365;
  }
  let convertedTimeTo = timeTo;
  if (unitTo === "h") {
    convertedTimeTo *= 60;
  } else if (unitTo === "d") {
    convertedTimeTo *= 60 * 24;
  } else if (unitTo === "mon") {
    convertedTimeTo *= 60 * 24 * 30;
  } else if (unitTo === "y") {
    convertedTimeTo *= 60 * 24 * 365;
  }
  const diffTime = convertedTimeFrom - convertedTimeTo;
  if (diffTime <= 60) {
    return '1m';
  } else if (diffTime <= 720) {
    return '5m';
  } else if (diffTime <= 1440) {
    return '10m';
  } else if (diffTime <= 2880) {
    return '20m';
  } else if (diffTime <= 10800) {
    return '1h';
  } else if (diffTime <= 20160) {
    return '2h';
  } else if (diffTime <= 40320) {
    return '4h';
  } else if (diffTime < 80640) {
    return '1d';
  } else if (diffTime < 403200) {
    return '1w';
  } else {
    return '';
  }
}

export const diffTime = (timeFrom: number, unitFrom: string, timeTo: number, unitTo: string) => {
  let convertedTimeFrom = timeFrom;
  if (unitFrom === "h") {
    convertedTimeFrom *= 60;
  } else if (unitFrom === "d") {
    convertedTimeFrom *= 60 * 24;
  } else if (unitFrom === "mon") {
    convertedTimeFrom *= 60 * 24 * 30;
  } else if (unitFrom === "y") {
    convertedTimeFrom *= 60 * 24 * 365;
  }
  let convertedTimeTo = timeTo;
  if (unitTo === "h") {
    convertedTimeTo *= 60;
  } else if (unitTo === "d") {
    convertedTimeTo *= 60 * 24;
  } else if (unitTo === "mon") {
    convertedTimeTo *= 60 * 24 * 30;
  } else if (unitTo === "y") {
    convertedTimeTo *= 60 * 24 * 365;
  }
  const diffTime = convertedTimeFrom - convertedTimeTo;
  return diffTime * 60
}

export const convertInterval = (timeInt: string, unitInt: string) => {
  let convertedTimeInt = parseFloat(timeInt) * 60 * 1000;

  if (unitInt === "h") {
    convertedTimeInt *= 60;
  } else if (unitInt === "d") {
    convertedTimeInt *= 60 * 24;
  } else if (unitInt === "mon") {
    convertedTimeInt *= 60 * 24 * 30;
  } else if (unitInt === "y") {
    convertedTimeInt *= 60 * 24 * 365;
  } else if (unitInt === 's') {
    convertedTimeInt /= 60
  }
  return convertedTimeInt;
};

export function formatDate(createTime: string): string {
  const date = new Date(createTime);
  const formattedDate = date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
  });

  return formattedDate.replace(',', '\n');
}