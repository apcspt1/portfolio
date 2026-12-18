import { volunteerAPI, fetchOptions } from './api/config.js';
import { expandSchedule, formatEventDate, isFutureEvent } from './community-event-schedule.js';

const form = document.getElementById('ocs-volunteer-event-signup');
const options = document.getElementById('volunteer-event-options');
const searchInput = document.getElementById('volunteer-event-search');
const searchStatus = document.getElementById('volunteer-event-search-status');
const submitButton = document.getElementById('volunteer-event-submit-button');
const status = document.getElementById('volunteer-event-submit-status');
const remindersElement = document.getElementById('volunteer-event-reminders');
const scheduleElement = document.getElementById('mgb-official-schedule');
const REMINDER_TOKEN_KEY = 'mgbVolunteerEventReminderToken';
let reminderTokens = [];
let reminderTokensLoaded = false;

if (
  form instanceof HTMLFormElement
  && options instanceof HTMLDivElement
  && searchInput instanceof HTMLInputElement
  && searchStatus instanceof HTMLParagraphElement
  && submitButton instanceof HTMLButtonElement
  && status instanceof HTMLParagraphElement
) {
  let occurrences = [];
  const selectedEventIds = new Set();
  let scheduleError = null;
  try {
    if (!(scheduleElement instanceof HTMLScriptElement)) {
      throw new Error('The official event schedule is not available on this page.');
    }
    occurrences = expandSchedule(JSON.parse(scheduleElement.textContent || ''));
  } catch (error) {
    scheduleError = error;
    console.error('Could not load the official community event schedule:', error);
  }

  function renderOptions() {
    const upcoming = occurrences
      .filter(event => isFutureEvent(event))
      .sort((left, right) => `${left.date} ${left.time}`.localeCompare(`${right.date} ${right.time}`));
    const upcomingIds = new Set(upcoming.map(event => event.id));
    selectedEventIds.forEach(id => {
      if (!upcomingIds.has(id)) selectedEventIds.delete(id);
    });
    const query = searchInput.value.trim().toLocaleLowerCase();
    const matchingEvents = query
      ? upcoming.filter(event => [
        event.title,
        event.date,
        formatEventDate(event.date),
        event.time,
        event.timeLabel,
        event.location,
        event.ageGroup,
        event.grade,
        event.category,
      ].join(' ').toLocaleLowerCase().includes(query))
      : upcoming;
    options.replaceChildren();

    if (scheduleError) {
      options.textContent = 'The event list could not be loaded. Please try again later.';
      searchStatus.textContent = '';
      submitButton.disabled = true;
      return;
    }
    if (upcoming.length === 0) {
      options.textContent = 'There are no upcoming events available for signup right now.';
      searchStatus.textContent = '';
      submitButton.disabled = true;
      return;
    }
    if (matchingEvents.length === 0) {
      options.textContent = 'No upcoming events match your search.';
      searchStatus.textContent = `Showing 0 of ${upcoming.length} upcoming events.`;
      submitButton.disabled = false;
      return;
    }

    searchStatus.textContent = query
      ? `Showing ${matchingEvents.length} of ${upcoming.length} upcoming events.`
      : `${upcoming.length} upcoming events available.`;

    const eventsByMonth = new Map();
    matchingEvents.forEach(event => {
      const month = event.date.slice(0, 7);
      if (!eventsByMonth.has(month)) eventsByMonth.set(month, []);
      eventsByMonth.get(month).push(event);
    });

    Array.from(eventsByMonth.entries()).forEach(([month, monthEvents], index) => {
      const monthGroup = document.createElement('details');
      monthGroup.className = 'ocs__volunteer-event-month';
      monthGroup.open = index === 0 || Boolean(query);

      const monthLabel = new Intl.DateTimeFormat(undefined, {
        timeZone: 'UTC',
        month: 'long',
        year: 'numeric',
      }).format(new Date(`${month}-01T12:00:00Z`));
      const summary = document.createElement('summary');
      summary.textContent = `${monthLabel} (${monthEvents.length} events)`;

      const monthOptions = document.createElement('div');
      monthOptions.className = 'ocs__volunteer-event-month-options';
      monthEvents.forEach(event => {
        const label = document.createElement('label');
        label.className = 'ocs__volunteer-event-option';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = 'events';
        checkbox.value = event.id;
        checkbox.checked = selectedEventIds.has(event.id);

        const details = document.createElement('span');
        const title = document.createElement('strong');
        title.textContent = event.title;
        details.append(title);

        const dateText = document.createElement('span');
        dateText.textContent = `${formatEventDate(event.date)}${event.timeLabel ? ` · ${event.timeLabel}` : ''}`;
        details.append(dateText);

        if (event.location) {
          const location = document.createElement('span');
          location.className = 'ocs__volunteer-event-location';
          location.textContent = event.location;
          details.append(location);
        }

        label.append(checkbox, details);
        monthOptions.append(label);
      });

      monthGroup.append(summary, monthOptions);
      options.append(monthGroup);
    });

    submitButton.disabled = false;
  }

  searchInput.addEventListener('input', renderOptions);

  async function renderReminders() {
    if (!(remindersElement instanceof HTMLDivElement)) return;

    if (!reminderTokensLoaded) {
      reminderTokensLoaded = true;
      try {
        const savedTokens = JSON.parse(
          window.localStorage.getItem(REMINDER_TOKEN_KEY) || '[]',
        );
        if (Array.isArray(savedTokens)) {
          reminderTokens = savedTokens.filter(
            token => typeof token === 'string' && token.length > 0,
          );
        }
      } catch (error) {
        console.error('Could not read volunteer reminder access from this browser:', error);
      }
    }

    if (reminderTokens.length === 0) {
      remindersElement.hidden = true;
      return;
    }

    remindersElement.hidden = false;
    remindersElement.setAttribute('aria-busy', 'true');
    try {
      const reminderResults = [];
      const validTokens = [];
      for (const token of reminderTokens) {
        const response = await fetch(`${volunteerAPI}/events/reminders`, {
          ...fetchOptions,
          method: 'GET',
          headers: {
            ...fetchOptions.headers,
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401) continue;
        if (!response.ok) {
          throw new Error(`The server returned error ${response.status}.`);
        }

        const body = await response.json();
        if (!Array.isArray(body.reminders)) {
          throw new Error('The server returned an invalid reminder list.');
        }
        validTokens.push(token);
        reminderResults.push(...body.reminders);
      }
      reminderTokens = validTokens;
      window.localStorage.setItem(REMINDER_TOKEN_KEY, JSON.stringify(reminderTokens));

      remindersElement.replaceChildren();
      if (reminderTokens.length === 0) {
        remindersElement.textContent = 'Reminder access is no longer available in this browser. Sign up again to save reminders here.';
        return;
      }
      if (reminderResults.length === 0) {
        remindersElement.textContent = 'No volunteer events are within the next 7 days.';
        return;
      }

      const uniqueReminders = Array.from(
        new Map(reminderResults.map(reminder => [reminder.event_id, reminder])).values(),
      ).sort((left, right) => (
        `${left.event_date} ${left.event_time}`.localeCompare(`${right.event_date} ${right.event_time}`)
      ));
      const groups = [
        {
          category: 'urgent',
          heading: 'Urgent volunteer events (within 24 hours)',
        },
        {
          category: 'upcoming',
          heading: 'Upcoming volunteer events (within 7 days)',
        },
      ];
      groups.forEach(({ category, heading }) => {
        const events = uniqueReminders.filter(event => event.category === category);
        if (events.length === 0) return;

        const title = document.createElement('h3');
        title.textContent = heading;
        remindersElement.append(title);
        const list = document.createElement('ul');
        events.forEach(event => {
          const item = document.createElement('li');
          if (category === 'urgent') item.className = 'ocs__volunteer-reminder--urgent';
          item.textContent = `${event.event_title} — ${formatEventDate(event.event_date)} at ${event.event_time} PT${event.event_location ? ` · ${event.event_location}` : ''}`;
          list.append(item);
        });
        remindersElement.append(list);
      });
    } catch (error) {
      console.error('Could not load volunteer event reminders:', error);
      remindersElement.textContent = 'Your reminders could not be loaded right now. Please try again later.';
    } finally {
      remindersElement.setAttribute('aria-busy', 'false');
    }
  }

  options.addEventListener('change', event => {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (!event.target.checked) {
      selectedEventIds.delete(event.target.value);
      return;
    }
    selectedEventIds.add(event.target.value);

    const selectedCount = selectedEventIds.size;
    if (selectedCount > 50) {
      event.target.checked = false;
      selectedEventIds.delete(event.target.value);
      status.dataset.state = 'error';
      status.textContent = 'Choose no more than 50 events in one signup.';
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || submitButton.disabled) return;

    const selectedIds = Array.from(selectedEventIds);
    if (selectedIds.length === 0) {
      status.dataset.state = 'error';
      status.textContent = 'Choose at least one upcoming event before submitting.';
      options.querySelector('input')?.focus();
      return;
    }
    if (selectedIds.length > 50) {
      status.dataset.state = 'error';
      status.textContent = 'Choose no more than 50 events in one signup.';
      return;
    }

    const selectedEvents = selectedIds
      .map(id => occurrences.find(occurrence => occurrence.id === id))
      .filter(event => event && isFutureEvent(event))
      .map(({ id, title, date, time, endTime, location }) => ({
        id,
        title,
        date,
        time,
        end_time: endTime,
        location,
      }));

    if (selectedEvents.length !== selectedIds.length) {
      renderOptions();
      status.dataset.state = 'error';
      status.textContent = 'One or more selected events have ended. Please review the updated event list.';
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Submitting…';
    form.setAttribute('aria-busy', 'true');
    status.dataset.state = 'loading';
    status.textContent = 'Submitting your event signup…';

    try {
      const formData = new FormData(form);
      const response = await fetch(`${volunteerAPI}/events`, {
        ...fetchOptions,
        method: 'POST',
        body: JSON.stringify({
          name: String(formData.get('name') ?? '').trim(),
          email: String(formData.get('email') ?? '').trim(),
          events: selectedEvents,
          message: String(formData.get('message') ?? '').trim(),
        }),
      });

      if (!response.ok) {
        let errorMessage = `The server returned error ${response.status}. Please try again.`;
        try {
          const errorBody = await response.json();
          if (typeof errorBody.message === 'string' && errorBody.message.trim()) {
            errorMessage = errorBody.message;
          }
        } catch (parseError) {
          console.error('Could not read event signup error response:', parseError);
        }
        throw new Error(errorMessage);
      }

      const responseBody = await response.json();
      if (typeof responseBody.reminder_token !== 'string' || !responseBody.reminder_token) {
        throw new Error('Your signup was submitted, but reminder access could not be created.');
      }

      if (!reminderTokens.includes(responseBody.reminder_token)) {
        reminderTokens.push(responseBody.reminder_token);
      }
      let reminderStorageAvailable = true;
      try {
        window.localStorage.setItem(REMINDER_TOKEN_KEY, JSON.stringify(reminderTokens));
      } catch (error) {
        reminderStorageAvailable = false;
        console.error('Could not save volunteer reminder access in this browser:', error);
      }

      form.reset();
      selectedEventIds.clear();
      status.dataset.state = 'success';
      status.textContent = reminderStorageAvailable
        ? 'Thank you! Your event signup has been submitted.'
        : 'Your signup was submitted. Reminders are available in this page, but this browser cannot save them for later.';
      await renderReminders();
    } catch (error) {
      console.error('Volunteer event signup failed:', error);
      status.dataset.state = 'error';
      status.textContent = error instanceof Error
        ? `We couldn't submit your signup: ${error.message}`
        : "We couldn't submit your signup. Please try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Sign up for selected events';
      form.setAttribute('aria-busy', 'false');
      renderOptions();
    }
  });

  renderOptions();
  renderReminders();
  window.setInterval(renderOptions, 60_000);
  window.setInterval(renderReminders, 60_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      renderOptions();
      renderReminders();
    }
  });
}
