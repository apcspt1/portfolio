---
layout: page
title: Events
permalink: /community/events/
hide_title: true
---

<div class="ocs__container ocs-community-calendar" id="community-calendar">
	<header class="ocs-community-calendar__header">
		<span class="ocs__badge">My Good Brain · Community Calendar</span>
		<h1>Community Events</h1>
		<p class="ocs__description">Browse My Good Brain's official recurring class schedule, or use this personal calendar to plan a gathering of your own. Official listings are read-only; personal events stay in this browser.</p>
	</header>

	<section class="ocs__events-note" aria-labelledby="events-note-title">
		<div class="ocs__events-note-gallery" role="group" aria-label="My Good Brain community events">
			<img src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/90ab2abe-a907-4e62-bd39-8c2b770fcd45/AdobeStock_671974002.jpeg?format=750w" alt="Caregiver and child making art together" loading="lazy">
			<img src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1789183497705-H88YY7UDSZ3JZURSZQ56/unsplash-image-QJ3g4T8Cxu4.jpg?format=750w" alt="Photo accompanying a My Good Brain story about comfort objects" loading="lazy">
			<img src="https://images.squarespace-cdn.com/content/v1/5ffdf49e3d30d07ea498ac3b/1713043146556-X6WIW8W7Z0U976EH9H89/IMG_5733.jpg?format=750w" alt="Photo from My Good Brain's Spring 2024 Tool Kit Program" loading="lazy">
		</div>
		<div>
			<p class="ocs__community-eyebrow">Make something together</p>
			<h2 id="events-note-title">Art can bring a community closer.</h2>
			<p>Explore creative programs for children and families. The official class listings below are based on the schedule provided for this site and are shown here without sending you to an external booking website.</p>
		</div>
		<a class="ocs__community-link" href="{{ '/programs/art-wellness-workshops/' | relative_url }}">Learn about library workshops <span aria-hidden="true">&rarr;</span></a>
	</section>

	<section class="ocs-calendar-filters" aria-labelledby="calendar-filters-title">
		<div class="ocs-calendar-filters__heading">
			<div>
				<p class="ocs__community-eyebrow">Make it easy to find</p>
				<h2 id="calendar-filters-title">Filter events</h2>
			</div>
			<button class="ocs__btn pill" type="button" id="calendar-clear-filters">Clear filters</button>
		</div>
		<div class="ocs-calendar-filters__row">
			<label for="calendar-filter-age">Age group
				<select id="calendar-filter-age">
					<option value="">Any age</option>
					<option value="Early childhood">Early childhood</option>
					<option value="Kids">Kids</option>
					<option value="Teens">Teens</option>
					<option value="Families">Families</option>
					<option value="All ages">All ages</option>
				</select>
			</label>
			<label for="calendar-filter-time">Time of day
				<select id="calendar-filter-time">
					<option value="">Any time</option>
					<option value="morning">Morning</option>
					<option value="afternoon">Afternoon</option>
					<option value="evening">Evening</option>
				</select>
			</label>
			<label for="calendar-filter-from">Date from
				<input id="calendar-filter-from" type="date">
			</label>
			<label for="calendar-filter-to">Date to
				<input id="calendar-filter-to" type="date">
			</label>
		</div>
		<details class="ocs-calendar-filters__more">
			<summary>More filters</summary>
			<div class="ocs-calendar-filters__row">
				<label for="calendar-filter-grade">Grade
					<select id="calendar-filter-grade">
						<option value="">Any grade</option>
						<option value="Pre-K">Pre-K</option>
						<option value="K-2">K-2</option>
						<option value="3-5">3-5</option>
						<option value="6-8">6-8</option>
						<option value="9-12">9-12</option>
					</select>
				</label>
				<label for="calendar-filter-category">Event type
					<select id="calendar-filter-category">
						<option value="">Any type</option>
						<option value="Art workshop">Art workshop</option>
						<option value="Wellness workshop">Wellness workshop</option>
						<option value="Community event">Community event</option>
						<option value="Class or camp">Class or camp</option>
						<option value="Other">Other</option>
					</select>
				</label>
				<label for="calendar-filter-location">Location
					<input id="calendar-filter-location" type="search" placeholder="Search location">
				</label>
			</div>
		</details>
		<p class="ocs-calendar-filters__status" id="calendar-filter-status" role="status" aria-live="polite"></p>
	</section>

	<section class="ocs__card" aria-label="Community events calendar">
		<div class="ocs-calendar-toolbar">
			<div class="ocs-calendar-toolbar__navigation">
				<button class="ocs__btn pill" type="button" id="calendar-previous" aria-label="Previous month">Previous</button>
				<button class="ocs__btn pill" type="button" id="calendar-today">Today</button>
				<button class="ocs__btn pill" type="button" id="calendar-next" aria-label="Next month">Next</button>
			</div>
			<h2 class="ocs-calendar-toolbar__month" id="calendar-month" aria-live="polite"></h2>
			<button class="ocs__btn accent fill" type="button" id="calendar-add-event">Add event</button>
		</div>

		<div class="ocs-calendar-weekdays" aria-hidden="true">
			<span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
		</div>
		<div class="ocs-calendar-grid" id="calendar-grid" role="grid" aria-label="Events calendar"></div>
		<p class="ocs-calendar-note">Use Previous to browse completed sessions. Official classes come from the shared My Good Brain schedule; personal events are saved in this browser on this device.</p>
	</section>

	<section class="ocs__card ocs-calendar-upcoming" aria-labelledby="calendar-upcoming-title">
		<h2 class="ocs__section-title" id="calendar-upcoming-title">Upcoming events</h2>
		<ul class="ocs-calendar-upcoming__list" id="calendar-upcoming-list"></ul>
	</section>

	<section class="ocs__card ocs-calendar-upcoming" aria-labelledby="calendar-schedule-title">
		<h2 class="ocs__section-title" id="calendar-schedule-title">My Good Brain class schedule</h2>
		<p class="ocs__text">Each recurring class is listed once here; every scheduled date appears on the calendar above. Age, grade, time, date range, location, and price reflect the supplied schedule.</p>
		<ul class="ocs-calendar-upcoming__list" id="calendar-sawyer-list"></ul>
		<details class="ocs-calendar-completed">
			<summary>Completed class listings</summary>
			<ul class="ocs-calendar-upcoming__list" id="calendar-sawyer-completed-list"></ul>
		</details>
	</section>
</div>

<dialog class="ocs-calendar-dialog ocs__mgb-calendar-dialog" id="calendar-event-dialog" aria-labelledby="calendar-dialog-title">
	<form class="ocs-calendar-dialog__form" id="calendar-event-form">
		<input type="hidden" id="calendar-event-id">
		<h2 id="calendar-dialog-title">Add an event</h2>
		<label for="calendar-event-title">Event title</label>
		<input id="calendar-event-title" name="title" type="text" maxlength="120" required>
		<div class="ocs-calendar-dialog__row">
			<div><label for="calendar-event-date">Date</label><input id="calendar-event-date" name="date" type="date" required></div>
			<div><label for="calendar-event-time">Time (optional)</label><input id="calendar-event-time" name="time" type="time"></div>
		</div>
		<div class="ocs-calendar-dialog__row">
			<div>
				<label for="calendar-event-age">Age group (optional)</label>
				<select id="calendar-event-age" name="ageGroup">
					<option value="">Not specified</option>
					<option value="All ages">All ages</option>
					<option value="Early childhood">Early childhood</option>
					<option value="Kids">Kids</option>
					<option value="Teens">Teens</option>
					<option value="Families">Families</option>
				</select>
			</div>
			<div>
				<label for="calendar-event-grade">Grade (optional)</label>
				<select id="calendar-event-grade" name="grade">
					<option value="">Not specified</option>
					<option value="Pre-K">Pre-K</option>
					<option value="K-2">K-2</option>
					<option value="3-5">3-5</option>
					<option value="6-8">6-8</option>
					<option value="9-12">9-12</option>
				</select>
			</div>
		</div>
		<label for="calendar-event-category">Event type (optional)</label>
		<select id="calendar-event-category" name="category">
			<option value="">Not specified</option>
			<option value="Art workshop">Art workshop</option>
			<option value="Wellness workshop">Wellness workshop</option>
			<option value="Community event">Community event</option>
			<option value="Other">Other</option>
		</select>
		<label for="calendar-event-location">Location (optional)</label>
		<input id="calendar-event-location" name="location" type="text" maxlength="160">
		<label for="calendar-event-description">Description (optional)</label>
		<textarea id="calendar-event-description" name="description" rows="3" maxlength="1000"></textarea>
		<p class="ocs-calendar-dialog__error" id="calendar-event-error" role="alert" hidden></p>
		<div class="ocs-calendar-dialog__actions">
			<button class="ocs__btn pill" type="button" id="calendar-event-cancel">Cancel</button>
			<button class="ocs__btn alert-red" type="button" id="calendar-event-delete" hidden>Delete</button>
			<button class="ocs__btn accent fill" type="submit">Save event</button>
		</div>
	</form>
</dialog>

<script type="application/json" id="mgb-official-schedule">{{ site.data.mgb_sawyer_events | jsonify }}</script>
<script type="module" src="{{ '/assets/js/community-events-calendar.js' | relative_url }}"></script>
