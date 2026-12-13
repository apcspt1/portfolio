(() => {
  'use strict';

  const root = document.getElementById('community-calendar');
  if (!root) return;

  const storageKey = 'mgb-community-events-v1';
  const monthLabel = document.getElementById('calendar-month');
  const calendarGrid = document.getElementById('calendar-grid');
  const upcomingList = document.getElementById('calendar-upcoming-list');
  const dialog = document.getElementById('calendar-event-dialog');
  const form = document.getElementById('calendar-event-form');
  const eventId = document.getElementById('calendar-event-id');
  const titleInput = document.getElementById('calendar-event-title');
  const dateInput = document.getElementById('calendar-event-date');
  const timeInput = document.getElementById('calendar-event-time');
  const ageGroupInput = document.getElementById('calendar-event-age');
  const gradeInput = document.getElementById('calendar-event-grade');
  const categoryInput = document.getElementById('calendar-event-category');
  const locationInput = document.getElementById('calendar-event-location');
  const descriptionInput = document.getElementById('calendar-event-description');
  const deleteButton = document.getElementById('calendar-event-delete');
  const errorMessage = document.getElementById('calendar-event-error');
  const ageFilter = document.getElementById('calendar-filter-age');
  const timeFilter = document.getElementById('calendar-filter-time');
  const fromDateFilter = document.getElementById('calendar-filter-from');
  const toDateFilter = document.getElementById('calendar-filter-to');
  const gradeFilter = document.getElementById('calendar-filter-grade');
  const categoryFilter = document.getElementById('calendar-filter-category');
  const locationFilter = document.getElementById('calendar-filter-location');
  const filterStatus = document.getElementById('calendar-filter-status');
  const scheduleList = document.getElementById('calendar-sawyer-list');
  const completedScheduleList = document.getElementById('calendar-sawyer-completed-list');

  const today = new Date();
  let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let events = loadEvents();
  const officialSchedule = loadOfficialSchedule();
  const officialEvents = expandSchedule(officialSchedule);

  function loadEvents() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved) ? saved.filter(event => event && event.id && event.title && event.date) : [];
    } catch (error) {
      console.warn('Could not load saved community events.', error);
      return [];
    }
  }

  function loadOfficialSchedule() {
    try {
      const source = document.getElementById('mgb-official-schedule');
      const schedule = JSON.parse(source?.textContent || '[]');
      if (!Array.isArray(schedule)) throw new TypeError('Official schedule must be a list.');
      return schedule;
    } catch (error) {
      console.error('Could not load the supplied My Good Brain schedule.', error);
      return [];
    }
  }

  function expandSchedule(schedule) {
    return schedule.flatMap(series => {
      if (!series.id || !series.start_date || !series.end_date || !Array.isArray(series.days)) return [];
      const start = parseDate(series.start_date);
      const end = parseDate(series.end_date);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) return [];

      const occurrences = [];
      for (const date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
        if (!series.days.includes(date.getDay())) continue;
        const key = dateKey(date);
        occurrences.push({
          id: `${series.id}:${key}`,
          seriesId: series.id,
          title: series.title,
          date: key,
          time: series.time,
          timeLabel: series.time_label,
          ageGroup: series.age_group,
          grade: series.grade_label,
          grades: series.grades || [],
          category: series.category,
          location: series.location,
          price: series.price,
          sessionType: series.session_type,
          daysLabel: series.days_label,
          minAttendance: series.min_attendance,
          startDate: series.start_date,
          endDate: series.end_date,
          official: true,
        });
      }
      return occurrences;
    });
  }

  function saveEvents() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(events));
      return true;
    } catch (error) {
      console.error('Could not save community events.', error);
      errorMessage.textContent = 'Could not save this event in your browser. Check available storage and try again.';
      errorMessage.hidden = false;
      return false;
    }
  }

  function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseDate(value) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  function formatDate(date, options) {
    return new Intl.DateTimeFormat(undefined, options).format(date);
  }

  function hasActiveFilters() {
    return [
      ageFilter,
      timeFilter,
      fromDateFilter,
      toDateFilter,
      gradeFilter,
      categoryFilter,
      locationFilter
    ].some(filter => filter.value);
  }

  function getFilteredEvents() {
    const locationQuery = locationFilter.value.trim().toLocaleLowerCase();
    return [...events, ...officialEvents].filter(event => {
      if (ageFilter.value && event.ageGroup && event.ageGroup !== 'All ages' && event.ageGroup !== ageFilter.value) return false;
      if (gradeFilter.value) {
        const grades = event.grades || (event.grade ? [event.grade] : []);
        if (!grades.includes(gradeFilter.value)) return false;
      }
      if (categoryFilter.value && event.category !== categoryFilter.value) return false;
      if (fromDateFilter.value && event.date < fromDateFilter.value) return false;
      if (toDateFilter.value && event.date > toDateFilter.value) return false;
      if (locationQuery && !(event.location || '').toLocaleLowerCase().includes(locationQuery)) return false;
      if (timeFilter.value) {
        if (!event.time) return false;
        const hour = Number(event.time.split(':')[0]);
        if (!Number.isInteger(hour) || hour < 0 || hour > 23) return false;
        if (timeFilter.value === 'morning' && hour >= 12) return false;
        if (timeFilter.value === 'afternoon' && (hour < 12 || hour >= 18)) return false;
        if (timeFilter.value === 'evening' && hour < 18) return false;
      }
      return true;
    });
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderCalendar() {
    const visibleEvents = getFilteredEvents();
    monthLabel.textContent = formatDate(visibleMonth, { month: 'long', year: 'numeric' });
    calendarGrid.setAttribute('aria-label', `${monthLabel.textContent} calendar`);
    calendarGrid.replaceChildren();
    filterStatus.textContent = `Showing ${visibleEvents.length} matching ${visibleEvents.length === 1 ? 'event' : 'events'} across the schedule.`;

    const firstOfMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
    const mondayOffset = (firstOfMonth.getDay() + 6) % 7;
    const gridStart = new Date(firstOfMonth);
    gridStart.setDate(firstOfMonth.getDate() - mondayOffset);

    for (let index = 0; index < 42; index += 1) {
      const cellDate = new Date(gridStart);
      cellDate.setDate(gridStart.getDate() + index);
      const key = dateKey(cellDate);
      const dayEvents = visibleEvents
        .filter(event => event.date === key)
        .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
      const cell = createElement('div', 'ocs-calendar-day');
      cell.setAttribute('role', 'gridcell');
      if (cellDate.getMonth() !== visibleMonth.getMonth()) cell.classList.add('is-outside-month');
      if (key === dateKey(today)) cell.classList.add('is-today');

      const addDateButton = createElement('button', 'ocs-calendar-day__date', String(cellDate.getDate()));
      addDateButton.type = 'button';
      addDateButton.setAttribute('aria-label', `Add event on ${formatDate(cellDate, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}`);
      addDateButton.addEventListener('click', () => openDialog(key));
      cell.append(addDateButton);

      const eventContainer = createElement('div', 'ocs-calendar-day__events');
      dayEvents.slice(0, 3).forEach(event => {
        const label = `${event.time ? `${displayTime(event.time)} ` : ''}${event.title}`;
        const eventClass = event.official ? 'ocs-calendar-event ocs-calendar-event--official' : 'ocs-calendar-event';
        const eventButton = createElement(event.official ? 'span' : 'button', eventClass, label);
        if (event.official) {
          eventButton.title = `${event.timeLabel || ''} · ${event.location || ''}`;
        } else {
          eventButton.type = 'button';
          eventButton.title = 'Edit event';
          eventButton.addEventListener('click', () => openDialog(key, event));
        }
        eventContainer.append(eventButton);
      });
      if (dayEvents.length > 3) {
        eventContainer.append(createElement('span', 'ocs-calendar-day__more', `+${dayEvents.length - 3} more`));
      }
      cell.append(eventContainer);
      calendarGrid.append(cell);
    }

    renderUpcomingEvents(visibleEvents);
  }

  function renderUpcomingEvents(filteredEvents) {
    upcomingList.replaceChildren();
    const todayKey = dateKey(today);
    const upcomingPersonal = filteredEvents
      .filter(event => !event.official && event.date >= todayKey)
      .map(event => ({ ...event, official: false }));
    const nextBySeries = new Map();
    filteredEvents
      .filter(event => event.official && event.date >= todayKey)
      .forEach(event => {
        const current = nextBySeries.get(event.seriesId);
        if (!current || event.date < current.date) nextBySeries.set(event.seriesId, event);
      });
    const upcoming = [...upcomingPersonal, ...nextBySeries.values()]
      .filter(event => filteredEvents.some(filtered => filtered.id === event.id))
      .sort((a, b) => `${a.date} ${a.time || ''}`.localeCompare(`${b.date} ${b.time || ''}`));

    if (upcoming.length === 0) {
      const emptyText = hasActiveFilters()
        ? 'No upcoming events match these filters.'
        : 'No upcoming events. Select a date or use “Add event” to create one.';
      upcomingList.append(createElement('li', 'ocs-calendar-empty', emptyText));
    } else {
      upcoming.forEach(event => {
        const item = createElement('li', 'ocs-calendar-upcoming__item');
        const dateText = formatDate(parseDate(event.date), { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
        const timeText = event.timeLabel || (event.time ? displayTime(event.time) : '');
        item.append(createElement('time', 'ocs-calendar-upcoming__date', `${dateText}${timeText ? ` · ${timeText}` : ''}`));
        item.append(createElement('strong', 'ocs-calendar-upcoming__title', event.title));

        if (event.official) {
          const scheduleDetails = [
            event.ageGroup && `Ages: ${event.ageGroup}`,
            event.grade && `Grades: ${event.grade}`,
            event.sessionType,
            event.price,
          ].filter(Boolean).join(' · ');
          item.append(createElement('span', 'ocs-calendar-upcoming__details', scheduleDetails));
          item.append(createElement('span', 'ocs-calendar-upcoming__details', `${event.daysLabel} · ${formatDate(parseDate(event.startDate), { month: 'short', day: 'numeric', year: 'numeric' })} – ${formatDate(parseDate(event.endDate), { month: 'short', day: 'numeric', year: 'numeric' })}`));
          if (event.minAttendance) item.append(createElement('span', 'ocs-calendar-upcoming__details', event.minAttendance));
          if (event.location) item.append(createElement('span', 'ocs-calendar-upcoming__location', event.location));
        } else {
          const details = [event.category, event.ageGroup, event.grade].filter(Boolean).join(' · ');
          if (details) item.append(createElement('span', 'ocs-calendar-upcoming__details', details));
          if (event.location) item.append(createElement('span', 'ocs-calendar-upcoming__location', event.location));
          if (event.description) item.append(createElement('p', 'ocs-calendar-upcoming__description', event.description));
          const editButton = createElement('button', 'ocs-calendar-upcoming__edit', 'Edit');
          editButton.type = 'button';
          editButton.addEventListener('click', () => openDialog(event.date, event));
          item.append(editButton);
        }
        upcomingList.append(item);
      });
    }

    renderScheduleLists(todayKey);
  }

  function renderScheduleLists(todayKey) {
    scheduleList.replaceChildren();
    completedScheduleList.replaceChildren();
    if (officialSchedule.length === 0) {
      scheduleList.append(createElement('li', 'ocs-calendar-empty', 'The supplied schedule could not be loaded. Please try again later.'));
      return;
    }

    const nextBySeries = new Map();
    officialEvents
      .filter(event => event.date >= todayKey)
      .forEach(event => {
        const current = nextBySeries.get(event.seriesId);
        if (!current || event.date < current.date) nextBySeries.set(event.seriesId, event);
      });

    officialSchedule.forEach(series => {
      const next = nextBySeries.get(series.id);
      const list = next ? scheduleList : completedScheduleList;
      list.append(createScheduleItem(series, next, todayKey));
    });
  }

  function createScheduleItem(series, next, todayKey) {
      const item = createElement('li', 'ocs-calendar-upcoming__item');
      const status = !next
        ? 'Completed'
        : series.start_date <= todayKey
          ? 'In progress'
          : series.session_type?.includes('Starting soon') ? 'Starting soon' : 'Upcoming';
      item.append(createElement('span', 'ocs-calendar-upcoming__date', status));
      item.append(createElement('strong', 'ocs-calendar-upcoming__title', series.title));
      const dateLabel = `${formatDate(parseDate(series.start_date), { month: 'short', day: 'numeric', year: 'numeric' })} – ${formatDate(parseDate(series.end_date), { month: 'short', day: 'numeric', year: 'numeric' })}`;
      const details = [
        series.ages && `Ages: ${series.ages}`,
        series.grade_label && `Grades: ${series.grade_label}`,
        series.days_label,
        series.time_label,
        dateLabel,
        series.session_type,
        series.price,
        series.min_attendance,
      ].filter(Boolean).join(' · ');
      item.append(createElement('span', 'ocs-calendar-upcoming__details', details));
      if (next) {
        const nextLabel = formatDate(parseDate(next.date), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
        item.append(createElement('span', 'ocs-calendar-upcoming__details', `Next session: ${nextLabel}`));
      } else {
        const lastSession = officialEvents
          .filter(event => event.seriesId === series.id)
          .reduce((latest, event) => !latest || event.date > latest ? event.date : latest, '');
        if (lastSession) {
          item.append(createElement('span', 'ocs-calendar-upcoming__details', `Last session: ${formatDate(parseDate(lastSession), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}`));
        }
      }
      if (series.location) item.append(createElement('span', 'ocs-calendar-upcoming__location', series.location));
      return item;
  }

  function displayTime(value) {
    const [hourValue, minuteValue = '00'] = value.split(':');
    const hour = Number(hourValue);
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) return value;
    const clockHour = ((hour + 11) % 12) + 1;
    return `${clockHour}${minuteValue === '00' ? '' : `:${minuteValue}`}${hour < 12 ? 'am' : 'pm'}`;
  }

  function openDialog(date, event) {
    form.reset();
    eventId.value = event?.id || '';
    titleInput.value = event?.title || '';
    dateInput.value = event?.date || date || dateKey(today);
    timeInput.value = event?.time || '';
    ageGroupInput.value = event?.ageGroup || '';
    gradeInput.value = event?.grade || '';
    categoryInput.value = event?.category || '';
    locationInput.value = event?.location || '';
    descriptionInput.value = event?.description || '';
    document.getElementById('calendar-dialog-title').textContent = event ? 'Edit event' : 'Add an event';
    deleteButton.hidden = !event;
    errorMessage.hidden = true;
    errorMessage.textContent = '';
    dialog.showModal();
    titleInput.focus();
  }

  document.getElementById('calendar-previous').addEventListener('click', () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
    renderCalendar();
  });

  document.getElementById('calendar-next').addEventListener('click', () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
    renderCalendar();
  });

  document.getElementById('calendar-today').addEventListener('click', () => {
    visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    renderCalendar();
  });

  document.getElementById('calendar-add-event').addEventListener('click', () => openDialog(dateKey(today)));
  document.getElementById('calendar-event-cancel').addEventListener('click', () => dialog.close());
  document.getElementById('calendar-clear-filters').addEventListener('click', () => {
    ageFilter.value = '';
    timeFilter.value = '';
    fromDateFilter.value = '';
    toDateFilter.value = '';
    gradeFilter.value = '';
    categoryFilter.value = '';
    locationFilter.value = '';
    renderCalendar();
  });

  [ageFilter, timeFilter, fromDateFilter, toDateFilter, gradeFilter, categoryFilter, locationFilter]
    .forEach(filter => filter.addEventListener('input', renderCalendar));

  form.addEventListener('submit', event => {
    event.preventDefault();
    errorMessage.hidden = true;
    const nextEvent = {
      id: eventId.value || (globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`),
      title: titleInput.value.trim(),
      date: dateInput.value,
      time: timeInput.value,
      ageGroup: ageGroupInput.value,
      grade: gradeInput.value,
      category: categoryInput.value,
      location: locationInput.value.trim(),
      description: descriptionInput.value.trim()
    };
    if (!nextEvent.title || !nextEvent.date) return;

    const existingIndex = events.findIndex(item => item.id === nextEvent.id);
    if (existingIndex >= 0) events[existingIndex] = nextEvent;
    else events.push(nextEvent);
    if (!saveEvents()) return;

    visibleMonth = new Date(parseDate(nextEvent.date).getFullYear(), parseDate(nextEvent.date).getMonth(), 1);
    renderCalendar();
    dialog.close();
  });

  deleteButton.addEventListener('click', () => {
    if (!eventId.value) return;
    events = events.filter(event => event.id !== eventId.value);
    if (!saveEvents()) return;
    renderCalendar();
    dialog.close();
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  renderCalendar();
})();
