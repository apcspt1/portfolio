import { volunteerAPI, fetchOptions } from './api/config.js';
import { expandSchedule, formatEventDate, isFutureEvent } from './community-event-schedule.js';

const form = document.getElementById('ocs-volunteer-event-signup');
const options = document.getElementById('volunteer-event-options');
const submitButton = document.getElementById('volunteer-event-submit-button');
const status = document.getElementById('volunteer-event-submit-status');
const scheduleElement = document.getElementById('mgb-official-schedule');

if (
  form instanceof HTMLFormElement
  && options instanceof HTMLDivElement
  && submitButton instanceof HTMLButtonElement
  && status instanceof HTMLParagraphElement
) {
  let occurrences = [];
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
    const selectedIds = new Set(
      Array.from(options.querySelectorAll('input:checked'), input => input.value),
    );
    const upcoming = occurrences
      .filter(event => isFutureEvent(event))
      .sort((left, right) => `${left.date} ${left.time}`.localeCompare(`${right.date} ${right.time}`));
    options.replaceChildren();

    if (scheduleError) {
      options.textContent = 'The event list could not be loaded. Please try again later.';
      submitButton.disabled = true;
      return;
    }
    if (upcoming.length === 0) {
      options.textContent = 'There are no upcoming events available for signup right now.';
      submitButton.disabled = true;
      return;
    }

    const eventsByMonth = new Map();
    upcoming.forEach(event => {
      const month = event.date.slice(0, 7);
      if (!eventsByMonth.has(month)) eventsByMonth.set(month, []);
      eventsByMonth.get(month).push(event);
    });

    Array.from(eventsByMonth.entries()).forEach(([month, monthEvents], index) => {
      const monthGroup = document.createElement('details');
      monthGroup.className = 'ocs__volunteer-event-month';
      monthGroup.open = index === 0;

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
        checkbox.checked = selectedIds.has(event.id);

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

  options.addEventListener('change', event => {
    if (!(event.target instanceof HTMLInputElement) || !event.target.checked) return;

    const selectedCount = form.querySelectorAll('input[name="events"]:checked').length;
    if (selectedCount > 50) {
      event.target.checked = false;
      status.dataset.state = 'error';
      status.textContent = 'Choose no more than 50 events in one signup.';
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || submitButton.disabled) return;

    const selectedIds = Array.from(
      form.querySelectorAll('input[name="events"]:checked'),
      input => input.value,
    );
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

      form.reset();
      status.dataset.state = 'success';
      status.textContent = 'Thank you! Your event signup has been submitted.';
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
  window.setInterval(renderOptions, 60_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) renderOptions();
  });
}
