import { timeFromCalendar } from "@pigdata/components/SearchBar/SearchBar";
import { ALL_TIME, ONE_DAY, ONE_HOUR, ONE_MINUTE, ONE_MONTH, ONE_WEEK, ONE_YEAR, PREFIX_TIME_WORD, TIME_UNIT_DAY, TIME_UNIT_MINUTE, monthNames } from "../../../constants/TagContanst";
// import { parse } from 'date-fns-tz';

const parseFormattedTime = (formattedTime: string) => {
    const match = formattedTime.match(/^(\d+)([a-zA-Z]+)$/);

    if (!match) {
        throw new Error('Invalid formatted time string');
    }

    const value = parseInt(match[1], 10);
    const unit = match[2];

    return { value, unit };
};


export const formatDate = (date: Date): string => {

    const day = date.getDate();
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();

    return `${month} ${day}, ${year}, ${hours}:${minutes < 10 ? "0" : ""
        }${minutes} ${hours >= 12 ? "pm" : "am"}`;
};

export const generateTimeRange = (formattedTime: string): [Date, Date] => {
    const now = new Date();
    const { value, unit } = parseFormattedTime(formattedTime);

    let timeDifference = 0;

    switch (unit) {
        case 'm':
            timeDifference = value * ONE_MINUTE;
            break;
        case 'h':
            timeDifference = value * ONE_HOUR;
            break;
        case 'd':
            timeDifference = value * ONE_DAY;
            break;
        case 'w':
            timeDifference = value * ONE_WEEK;
            break;
        case 'mon':
            timeDifference = value * ONE_MONTH;
            break;
        case 'y':
            timeDifference = value * ONE_YEAR;
            break;
        default:
            throw new Error('Invalid time unit');
    }

    const timePassedDate = new Date(now.getTime() - timeDifference);
    return [now, timePassedDate]
}

export const generateTimes = (
    formattedTime: string
): { currentTime: string; timePassed: string } => {

    const calTimeRange = generateTimeRange(formattedTime);

    const currentFormattedTime = formatDate(calTimeRange[0]);
    const timePassedFormatted = formatDate(calTimeRange[1]);

    return {
        currentTime: currentFormattedTime,
        timePassed: timePassedFormatted,
    };
};


export const calculateTimePeriodFormatted = (dateRange: [Date | null, Date | null]): string => {
    const startDate = dateRange[0];
    const endDate = dateRange[1];
    if (!startDate || !endDate) {
        return '--'; // Return null if either date is null
    }

    const millisecondsDiff = endDate.getTime() - startDate.getTime();

    const minutes = Math.floor(millisecondsDiff / (1000 * 60));
    const hours = Math.floor(millisecondsDiff / (1000 * 60 * 60));
    const days = Math.floor(millisecondsDiff / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(millisecondsDiff / (1000 * 60 * 60 * 24 * 7));
    const months = Math.floor(millisecondsDiff / (1000 * 60 * 60 * 24 * 30.44)); // Approximate months
    const years = Math.floor(millisecondsDiff / (1000 * 60 * 60 * 24 * 365.25)); // Approximate years

    if (minutes < 60) {
        return `${minutes}m`;
    } else if (hours < 24) {
        return `${hours}h`;
    } else if (days < 7) {
        return `${days}d`;
    } else if (weeks < 4) {
        return `${weeks}w`;
    } else if (months < 12) {
        return `${months}mon`;
    } else {
        return `${years}y`;
    }
};

function parseDate(dateString: string) {

    const hasYear = /\d{4}/.test(dateString);

    if (!hasYear) {
        const currentYear = new Date().getFullYear();
        dateString += ` ${currentYear}`;
    }

    const parsedDate = new Date(dateString);

    return parsedDate;
}

function createTimeString(dateString: string, listWord: string[],) {
    const timeUnitPattern = listWord.join('|');

    const regex = new RegExp(`^(?:last|past)?\\s*(\\d+)?\\s*(${timeUnitPattern})?$`, 'i');

    const match = dateString.match(regex);

    if (match) {
        // If there's a match, return the captured number part
        return match[1] ? `${match[1]}${listWord}}` : `1${listWord}`;
    } else {
        // If there's no match, return null
        return null;
    }
}

const getYesterday = (): [Date | null, Date | null] => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const beginningOfYesterday = new Date(yesterday);
    beginningOfYesterday.setHours(0, 0, 0, 0);

    const endOfYesterday = new Date(yesterday);
    endOfYesterday.setHours(23, 59, 59, 999);

    return [beginningOfYesterday, endOfYesterday];
};

const getToday = (): [Date | null, Date | null] => {
    const today = new Date();
    const beginningOfToday = new Date(today);
    beginningOfToday.setHours(0, 0, 0, 0);
    const currentToday = new Date('now')
    return [beginningOfToday, currentToday]
}


function parseRelativeTime(dateString: string): [Date | null, Date | null] {
    if (dateString.toLowerCase() === 'yesterday') {
        const yesterdayTime = getYesterday()
        return yesterdayTime
    }
    if (dateString.toLocaleLowerCase() === 'today') {
        const todayTime = getToday();
        return todayTime
    }
    ALL_TIME.forEach((item) => {
        const searchString = createTimeString(dateString, item)
        if (searchString) {
            const result = generateTimeRange(searchString);
            return result
        }
    })
    return [null, null]
}

export const parseDateString = (dateString: string, baseDate: Date = new Date()): [Date | null, Date | null] => {
    const splitDates = dateString.split(/\s*-\s*/)
    switch (splitDates.length) {
        case 1: {
            const lastDate = parseDate(dateString);
            if (lastDate) return [lastDate, baseDate]
            else { const relativeResult = parseRelativeTime(dateString); return relativeResult }
        }
        case 2: {
            const firstDate = parseDate(splitDates[0]);
            const lastDate = parseDate(splitDates[1]);
            return [firstDate, lastDate]
        }
        default: return [null, null];
    }
    // const lastDate = parseDate(dateString)

    // return [lastDate, baseDate]
    // if (PREFIX_TIME_WORD.includes(dateString[0].toLowerCase())) {

    // }
};