---
layout: post
title: Profile Architecture
description: How the profile settings page is built, what each module calls, and how it's tested.
permalink: /systems/profile/architecture/
show_reading_time: false
---


## The page

`/profile` (`pages/profile.md`) uses `layouts/profile.html`, which sits inside the
toolkit's `aesthetihawk` layout. The layout holds:

- the markup: the identity and Account cards, optional wellbeing reflection and
  Face ID cards, then the Gist card include. Face ID and the Gist card are built
  only when the site runs Spring (`spring` in `_config.yml` isn't `false`).
- one starter script that creates a Profile from Login's backends and calls
  `initProfilePage({ profile })`

Classes, persona selections and skill check-ins are not rendered or initialized by
the profile page. Their backend modules, saved data and API endpoints are unchanged.

## Modules

Page modules receive a `FlaskProfile` or
`SpringProfile` from `profile-backend.js` and import each other only with `./` paths.
When `springEnabled` is false, Account saves to Flask only and the page doesn't start
Face ID or include the Gist card.

| Module | Runs | Endpoints |
|---|---|---|
| `profile-backend.js` | Loads and saves account, classes, personas, skills and Face ID | Flask and optionally Spring |
| `profile-page.js` | Starts the Account, wellbeing and optional Face ID UI | none |
| `profile-account.js` | The Account form | Flask `GET /api/id`; for each changed field, Flask `PUT /api/user` and, with Spring, Spring `POST /api/person/update` |
| `profile-classes.js` | Existing class-management API module; not initialized by the profile page | Flask `GET`/`POST /api/user/class`; with Spring, Spring `PUT /api/groups/class-memberships` |
| `profile-personas.js` | Existing persona API module; not initialized by the profile page | Flask `GET /api/persona`, `GET /api/user/personas`, `POST /api/user/persona` |
| `profile-skills.js` | Existing skill check-in API module; not initialized by the profile page | Flask `POST /api/user/skill-snapshot` |
| `profile-checkin.js` | The optional three-question wellbeing reflection | none; answers stay in the browser |
| `profile-face.js` | Face ID status and the camera scanner | Spring `GET /api/person/get`, `POST /api/face/register` |
| `gist-connection.js` | The Gist card | Spring `GET`/`PUT`/`DELETE /api/gist-connection` |
| `ai-connections.js` | Optional AI grading card | Spring `GET /api/ai-connections`, `PUT`/`DELETE /api/ai-connections/{gemini\|groq}` |
| `profile-model.js` | Pure helpers: changed fields, initials, persona sections, legacy setup steps | none |

## What saves when

Each available part saves on its own, so no single Save button covers the whole page:

- Account's Save covers only its five fields: name, User ID, email, student ID and
  high school.
- Existing class, persona, and skill API modules retain their previous save behavior,
  but the profile page no longer starts those modules. No saved data is deleted.
- Registering a face and saving a Gist token each save right away.
- The optional wellbeing reflection is not persisted or sent to a service.
- Gemini and Groq keys also save independently, including from Gist and Account saves.
  Their include supplies `javaURI` to the module as `apiBase`; the module never imports
  shared configuration via a parent path. Like Gist, the card and its starter are omitted
  when `spring: false`. It uses existing OCS cards, fields, status pills and links with
  no page stylesheet. Personal keys remain optional and are not a setup-checklist requirement.

## Rules the code depends on

- The Account form records its loaded values only after `/api/id` fills the fields.
  Recording them earlier made every field look changed, so Save re-sent all of them.
- A User ID change is confirmed first and saved after the other fields, in case the
  session stops working once it changes.
- The layout reads `site.spring` and creates a profile using `springEnabled` from `config.js`.
  Both treat a missing setting as Spring on, so the cards on the page and the calls
  the modules make always agree.
- `config.js` and `pages/profile.md` have `regenerate: true` in their front matter.
  Incremental builds don't notice a change to `_config.yml`, so without it they would
  keep the old `springEnabled` after `spring` changes.
- Text that must keep an accent color is in an element preset themes don't recolor,
  such as the avatar's `<abbr>` (see "Avatars" in `_sass/open-coding/README.md`).

## Testing

- `node --test _projects/systems/profile/tests/*.test.mjs`.
- In a browser, run the local site with Flask (`localhost:8587`) and Spring
  (`localhost:8585`), or answer their requests with stubs. Check:
  - Save sends only the edited field.
  - Hidden class/persona/skill UI does not make class, persona, or skill API requests.
  - Account Save still sends only edited fields; Face ID is still available with Spring.
  - The scanner opens and closes.
- Build again with `spring: false` and check that the page has no Face ID or Gist
  card, no class/persona/skill sections, and nothing on the page calls Spring.
