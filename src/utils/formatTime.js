import {format, getTime} from 'date-fns';

export function fToMnNow(date) {
  if (!date) return '';

  const now = new Date();
  const dateTime = getTime(new Date(date));
  const timeDifference = now - dateTime;
  const seconds = Math.floor(timeDifference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  let timeAgo;
  if (days > 2) {
    timeAgo = days > 2 && format(date, 'MM.dd HH:mm');
  } else if (days > 0) {
    timeAgo = days === 1 ? 'Өдрийн өмнө' : `${days} өдрийн өмнө`;
  } else if (hours > 0) {
    timeAgo = hours === 1 ? 'Цагийн өмнө' : `${hours} цагийн өмнө`;
  } else if (minutes > 0) {
    timeAgo = minutes === 1 ? 'Минутын өмнө' : `${minutes} минутын өмнө`;
  } else {
    timeAgo = 'Саяхан';
  }

  return timeAgo;
}

export function fToMnNowDate(date) {
  if (!date) return '';

  const dateTime = new Date(date);

  return format(dateTime, 'yyyy.MM.dd');
}
export function fToMnNowHour(date) {
  if (!date) return '';

  const dateTime = new Date(date);

  return format(dateTime, 'MM.dd HH:MM');
}

export function fToMnGetDayandTomorrow() {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const formattedToday = format(today, 'yyyy.MM.dd');
  const formattedTomorrow = format(tomorrow, 'yyyy.MM.dd');

  return `'${formattedToday}','${formattedTomorrow}'`;
}

export function fToMnGetMountData(getmonth) {
  const today = new Date(getmonth);

  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0); // 0 gets the last day of the previous month

  const formattedFirst = format(firstDay, 'yyyy.M.d');
  const formattedLast = format(lastDay, 'yyyy.M.d');

  return `'${formattedFirst}','${formattedLast}'`;
}
export function fToMnGetDateTomorrow(date) {
  const start_date = new Date(date?.startDate);
  const end_date = new Date(date?.endDate);
  end_date.setDate(end_date.getDate() + 1);

  const formattedStart = format(start_date, 'yyyy-MM-dd');
  const formattedEnd = format(end_date, 'yyyy-MM-dd');

  return {formattedStart, formattedEnd};
}
export function fToMnGetDateFirst(date) {
  const start_date = new Date(date);

  const formattedStart = format(start_date, 'yyyy-MM-dd');

  return formattedStart;
}
export function fToMnGetDateLast(date) {
  const end_date = new Date(date);

  const formattedEnd = format(end_date, 'yyyy-MM-dd');

  return formattedEnd;
}

export function formatDuration(duration) {
  if (duration < 60000) {
    // Less than 1 minute → Show in seconds
    return `${Math.floor(duration / 1000)} секунд`;
  } else if (duration < 3600000) {
    // Less than 1 hour → Show in minutes
    return `${Math.floor(duration / 60000)} мин`;
  } else if (duration < 86400000) {
    // Less than 1 day → Show in hours
    return `${Math.floor(duration / 3600000)} цаг`;
  } else {
    // More than a day → Show in days
    return `${Math.floor(duration / 86400000)} өдөр`;
  }
}

export function fToMonth(date) {
  if (!date) return '';

  const dateTime = new Date(date);

  return format(dateTime, 'MM');
}

export function fToDay(date) {
  if (!date) return '';

  const dateTime = new Date(date);

  return format(dateTime, 'dd');
}

export function fLogoMain() {
  const default_image = require('../assets/image/Shape.png');

  return default_image;
}
export function fToMnNowNotif(date) {
  if (!date) return '';

  const now = new Date();
  const dateTime = getTime(new Date(date));
  const timeDifference = now - dateTime;
  const seconds = Math.floor(timeDifference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  let timeAgo;
  if (days > 2) {
    timeAgo = days > 2 && format(date, 'yyyy.MM.dd HH:mm');
  } else if (days > 0) {
    timeAgo = days === 1 ? 'Өдрийн өмнө' : `${days} өдрийн өмнө`;
  } else if (hours > 0) {
    timeAgo = hours === 1 ? 'Цагийн өмнө' : `${hours} цагийн өмнө`;
  } else if (minutes > 0) {
    timeAgo = minutes === 1 ? 'Минутын өмнө' : `${minutes} минутын өмнө`;
  } else {
    timeAgo = 'Саяхан';
  }

  return timeAgo;
}
export function MaskEmail(email) {
  if (!email || typeof email !== 'string') return '';

  const [localPart, domain] = email.split('@');
  if (!localPart || !domain) return email;

  if (localPart.length <= 2) {
    return localPart[0] + '•••' + '@' + domain;
  }

  const firstChar = localPart[0];
  const lastChar = localPart[localPart.length - 1];
  const masked = '•'.repeat(localPart.length - 2);

  return `${firstChar}${masked}${lastChar}@${domain}`;
}
export function SDuration(start, end) {
  if (!start && end) return '';

  const startDate = new Date(start);
  const endDate = new Date(end);
  const minus = endDate - startDate;
  const notInteger = minus / (1000 * 60 * 60 * 24);
  const duration = Math.round(notInteger);

  return duration;
}
export function SDayArray(date) {
  if (!date) return '';

  const year = date.getFullYear();
  const month = date.getMonth(); // Months are zero-based
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayInfo = {
      dayNumber: day,
      dayName: new Intl.DateTimeFormat('en-US', {weekday: 'short'}).format(
        date,
      ),
    };
    daysArray.push({dayInfo, date});
  }
  return daysArray;
}

export function formatDate(timestamp) {
  const date = new Date(timestamp);

  // Ensure valid date
  if (isNaN(date)) {
    throw new Error('Invalid timestamp');
  }

  // Extract year, month, and day
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
  const day = String(date.getDate()).padStart(2, '0');

  // Manual weekday mapping in Mongolian
  const weekdayNames = [
    'Ням', // Sunday
    'Даваа', // Monday
    'Мягмар', // Tuesday
    'Лхагва', // Wednesday
    'Пүрэв', // Thursday
    'Баасан', // Friday
    'Бямба', // Saturday
  ];
  const weekdayName = weekdayNames[date.getDay()]; // getDay() returns 0 (Sunday) to 6 (Saturday)

  // Combine weekday name and formatted date
  return {weekdayName, formattedDate: `${year}.${month}.${day}`};
}
export function getMongolianWeekday(date) {
  if (!date) return ''; // Handle invalid date
  const weekdayNames = [
    'Ням', // Sunday
    'Даваа', // Monday
    'Мягмар', // Tuesday
    'Лхагва', // Wednesday
    'Пүрэв', // Thursday
    'Баасан', // Friday
    'Бямба', // Saturday
  ];

  const dayIndex = new Date(date).getDay(); // Get day index (0-6)
  return weekdayNames[dayIndex]; // Return corresponding weekday name
}

export function SDayArrayWithoutTime() {
  const current = new Date();

  const year = current.getFullYear();
  const month = current.getMonth(); // Months are zero-based
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayInfo = {
      dayNumber: day,
      dayName: new Intl.DateTimeFormat('en-US', {weekday: 'short'}).format(
        date,
      ),
    };
    daysArray.push({dayInfo, date});
  }
  return daysArray;
}

export function GetGreeting() {
  const hours = new Date().getHours(); // Get current hour (0-23)

  if (hours < 12) {
    return 'Өглөөний мэнд,';
  } else if (hours < 18) {
    return 'Өдрийн мэнд,';
  } else {
    return 'Оройн мэнд,';
  }
}

export function formatCurrency(amount) {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
export function formatNumberPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '’');
}

export function isNewPost(postDate) {
  const postTime = new Date(postDate).getTime(); // Convert to timestamp
  const now = new Date().getTime(); // Current time
  const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

  return now - postTime <= sevenDaysInMs; // True if within 7 days, false otherwise
}

export function formatPrice(num) {
  if (num < 1_000_000) {
    return num.toLocaleString() + '₮'; // Below 1M, use "₮"
  } else if (num < 1_000_000_000) {
    return (
      (num / 1_000_000).toLocaleString(undefined, {maximumFractionDigits: 1}) +
      ' сая'
    );
  } else {
    return (
      (num / 1_000_000_000).toLocaleString(undefined, {
        maximumFractionDigits: 1,
      }) + ' тэрбум'
    );
  }
}

export function formatpercent(num, before_num) {
  if (before_num < num) {
    return true;
  }
  return false;
}
export function formatMN(value) {
  const num = parseFloat(value);

  if (num >= 1000) {
    return (num / 1000).toFixed(2).replace(/\.00$/, '') + ' сая';
  }

  if (num >= 1) {
    return Math.floor(num) + ' мян';
  }

  return num;
}
