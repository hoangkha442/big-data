import { ITable } from "./Search";

export interface IListing {
    [key: string]: any;
}
// export const convertTableToListingsArray = (
//     table: ITable,
//     ...fieldNames: string[]
//   ): IListing[] => {
//     const fieldIndices = fieldNames.map((eachField) =>
//       table.fields.indexOf(eachField)
//     );
//     return table.columns.map((row, index) => {
//       const rowData: IListing = { Index: index };
//       fieldNames.forEach((eachField, i) => {
//         const fieldIndex = fieldIndices[i];
//         rowData[eachField] = fieldIndex !== -1 ? row[fieldIndex] : null;
//       });
//       return rowData;
//     });
//   };
  
export const getColor = (score: number): string => {
  if (score >= 0 && score <= 4) {
    return '#0ac46a';
  } else if (score > 4 && score <= 7) {
    return '#ded11d';
  } else if (score > 7 && score <= 10) {
    return '#fc4830';
  } else {
    return 'none';
  }
};

export const translatePage = (page: string): string => {
  if (page === "GVM OverView") {
    return "GVM Tổng quan"
  } else if (page === "GVM Details") {
    return "GVM Chi tiết"
  } else {
    return "GVM"
  }
}

export const translateTime = (time: string): string => {
  if (time === "minute(s)") {
    return "phút"
  } else if (time === "day(s)") {
    return "ngày"
  } else if (time === "hour(s)") {
    return "giờ"
  } else if (time === "month(s)") {
    return "tháng"
  } else if (time === "year(s)") {
    return "năm"
  } else {
    return "undefined"
  }
}

export function interpolateColors(color1: string, color2: string, numberOfColors: number): string[] {
  if (numberOfColors === 1) {
      return [color1];
  } else if (numberOfColors === 2) {
      return [color1, color2];
  }

  const parsedColor1 = parseInt(color1.substr(1), 16);
  const parsedColor2 = parseInt(color2.substr(1), 16);

  const r1 = (parsedColor1 >> 16) & 255;
  const g1 = (parsedColor1 >> 8) & 255;
  const b1 = parsedColor1 & 255;

  const r2 = (parsedColor2 >> 16) & 255;
  const g2 = (parsedColor2 >> 8) & 255;
  const b2 = parsedColor2 & 255;

  const colors: string[] = [];

  for (let i = 0; i < numberOfColors; i++) {
      const r = Math.floor(r1 + (i * (r2 - r1)) / (numberOfColors - 1));
      const g = Math.floor(g1 + (i * (g2 - g1)) / (numberOfColors - 1));
      const b = Math.floor(b1 + (i * (b2 - b1)) / (numberOfColors - 1));
      const interpolatedColor = `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
      colors.push(interpolatedColor);
  }

  return colors;
}

export function convertTimeSec(durationStr: string): number {
  // Define conversion factors
  const conversionFactors: { [key: string]: number } = {
      'm': 60,               // minutes to seconds
      'h': 3600,             // hours to seconds
      'd': 86400,            // days to seconds
      'w': 604800,           // weeks to seconds
      'mon': 2592000,        // months (approx) to seconds
      'y': 31536000          // years (approx) to seconds
  };

  // Extract the number part and the unit part from the input string
  const match = durationStr.match(/^(\d+)([a-zA-Z]+)$/);

  if (!match) {
      throw new Error("Invalid duration format");
  }

  const number = parseInt(match[1]);
  const unit = match[2];

  // Get the conversion factor for the unit
  const factor = conversionFactors[unit];
  
  if (!factor) {
      throw new Error("Unknown time unit");
  }

  // Calculate the total number of seconds
  return number * factor;
}