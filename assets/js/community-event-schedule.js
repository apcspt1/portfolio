const PACIFIC_TIME_ZONE = 'America/Los_Angeles';

export function expandSchedule(schedule) {
  if (!Array.isArray(schedule)) {
    throw new TypeError('The community event schedule must be an array.');
  }

  return schedule.flatMap(series => {
    if (
      !series
      || typeof series.id !== 'string'
      || typeof series.title !== 'string'
      || !Array.isArray(series.days)
      || typeof series.start_date !== 'string'
      || typeof series.end_date !== 'string'
    ) {
      return [];
    }

    const start = new Date(`${series.start_date}T00:00:00Z`);
    const end = new Date(`${series.end_date}T00:00:00Z`);
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || start > end) {
      return [];
    }

    const occurrences = [];
    for (const date = new Date(start); date <= end; date.setUTCDate(date.getUTCDate() + 1)) {
      if (!series.days.includes(date.getUTCDay())) continue;

      const key = date.toISOString().slice(0, 10);
      occurrences.push({
        id: `${series.id}:${key}`,
        seriesId: series.id,
        title: series.title,
        date: key,
        time: typeof series.time === 'string' ? series.time : '',
        endTime: typeof series.end_time === 'string' ? series.end_time : '',
        timeLabel: typeof series.time_label === 'string' ? series.time_label : '',
        ageGroup: series.age_group || '',
        grade: series.grade_label || '',
        grades: Array.isArray(series.grades) ? series.grades : [],
        category: series.category || '',
        location: typeof series.location === 'string' ? series.location : '',
        price: series.price || '',
        sessionType: series.session_type || '',
        daysLabel: series.days_label || '',
        minAttendance: series.min_attendance || '',
        startDate: series.start_date,
        endDate: series.end_date,
        official: true,
      });
    }

    return occurrences;
  });
}

export function isFutureEvent(event, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: PACIFIC_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const today = `${values.year}-${values.month}-${values.day}`;

  if (event.date > today) return true;
  if (event.date < today) return false;
  if (!event.endTime) return true;

  return `${values.hour}:${values.minute}:${values.second}` < `${event.endTime}:00`;
}

export function formatEventDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    timeZone: 'UTC',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00Z`));
}
