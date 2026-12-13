import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fakeEvent, installFakeDom, settle } from '../../messages/tests/fake-dom.mjs';
import { createBackends } from '../../login/js/backend.js';
import { createProfile } from '../js/profile-backend.js';
import { initProfilePage } from '../js/profile-page.js';

const FLASK = 'http://flask.test';
const SPRING = 'http://spring.test';
const fetchOptions = {
    method: 'GET', mode: 'cors', cache: 'default', credentials: 'include',
    headers: { 'Content-Type': 'application/json', 'X-Origin': 'client' },
};

const logged = [];
console.error = (...args) => logged.push(args[0]);
console.warn = (...args) => logged.push(args[0]);

function servers({ spring, refuse = {} }) {
    const user = {
        id: 7, uid: 'adalovelace', name: 'Ada Lovelace', email: 'ada@example.com',
        sid: '1234567', school: 'Del Norte High School', role: 'User', pfp: null,
        class: ['CSA'], active: true, is_admin: false, is_teacher: false, limited: false,
    };
    const person = { id: 42, uid: 'adalovelace', name: 'Ada Lovelace', faceData: null };
    const requests = [];
    globalThis.fetch = async (url, options) => {
        const { origin, pathname } = new URL(url);
        const key = `${options.method} ${origin}${pathname}`;
        const body = options.body === undefined ? undefined : JSON.parse(options.body);
        requests.push({ key, origin, body });
        if (origin === SPRING && !spring) throw new TypeError('Failed to fetch');

        const answer = refuse[key] ?? (() => {
            if (key === `GET ${FLASK}/api/id`) return { body: user };
            if (key === `PUT ${FLASK}/api/user`) {
                Object.assign(user, body);
                return { body: user };
            }
            if (key === `GET ${SPRING}/api/person/get`) return { body: person };
            if (key === `POST ${SPRING}/api/person/update`) {
                Object.assign(person, body);
                return { body: person };
            }
            return { status: 404, body: { message: `no route for ${key}` } };
        })();
        const status = answer.status ?? 200;
        return { ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(answer.body ?? {}) };
    };
    return { requests };
}

function buildPage({ spring }) {
    const { document, window } = installFakeDom();
    document.getElementById = id => document.documentElement.querySelector(`[id="${id}"]`);
    window.location = { href: 'https://site.test/profile', reload() {} };
    window.confirm = () => true;

    const add = (parent, tag, id, attributes = {}) => {
        const node = document.createElement(tag);
        if (id) node.id = id;
        for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
        parent.append(node);
        return node;
    };
    const { body } = document;
    for (const [tag, id] of [
        ['abbr', 'profileAvatar'], ['h2', 'profileName'], ['p', 'profileHandle'], ['p', 'profileSchool'],
    ]) add(body, tag, id);

    const account = add(body, 'form', 'profileSettingsForm');
    add(account, 'p', 'saveStatus');
    add(account, 'button', 'saveChangesBtn', { type: 'submit' });
    for (const id of ['nameChangeInput', 'uidChangeInput', 'emailChangeInput', 'sidChangeInput']) add(account, 'input', id);
    add(account, 'select', 'schoolChangeInput');
    add(body, 'form', 'wellbeingCheckinForm');
    add(body, 'p', 'wellbeingCheckinResult');

    if (spring) {
        add(body, 'span', 'regStatusText');
        add(body, 'button', 'openScannerBtn');
        const scanner = add(body, 'div', 'webcamOverlay', { class: 'ocs__modal hidden' });
        add(scanner, 'button', null, { 'data-close-scanner': '' });
        for (const [tag, id] of [
            ['video', 'webcamControl'], ['canvas', 'captureCanvas'], ['p', 'scannerStatus'], ['button', 'captureFaceBtn'],
        ]) add(scanner, tag, id);
    }

    return id => document.getElementById(id);
}

async function openProfile({ spring, refuse = {} }) {
    logged.length = 0;
    const { requests } = servers({ spring, refuse });
    const byId = buildPage({ spring });
    initProfilePage({
        profile: createProfile(createBackends({ pythonURI: FLASK, javaURI: SPRING, fetchOptions, springEnabled: spring })),
    });
    await settle();
    return { requests, byId };
}

const writes = requests => requests.filter(request => !request.key.startsWith('GET ')).map(({ key, body }) => [key, body]);

async function editAndSave(byId, id, value) {
    byId(id).value = value;
    byId('profileSettingsForm').dispatchEvent(fakeEvent('input'));
    byId('profileSettingsForm').dispatchEvent(fakeEvent('submit'));
    await settle();
}

test('Flask-only profile keeps account editing and does not request hidden class, persona, or skill data', async () => {
    const { requests, byId } = await openProfile({ spring: false });
    assert.equal(byId('profileName').textContent, 'Ada Lovelace');
    assert.deepEqual(requests.map(request => request.key), [`GET ${FLASK}/api/id`]);

    await editAndSave(byId, 'emailChangeInput', 'ada@new.example');

    assert.deepEqual(writes(requests), [
        [`PUT ${FLASK}/api/user`, { email: 'ada@new.example' }],
    ]);
    assert.equal(byId('saveStatus').textContent, 'Saved');
    assert.deepEqual(logged, []);
});

test("with Spring, Account still saves the edited field to Flask and Spring, and Face ID stays available", async () => {
    const { requests, byId } = await openProfile({ spring: true });
    assert.equal(byId('regStatusText').textContent, 'Not registered');

    await editAndSave(byId, 'emailChangeInput', 'ada@new.example');

    assert.deepEqual(writes(requests), [
        [`PUT ${FLASK}/api/user`, { email: 'ada@new.example' }],
        [`POST ${SPRING}/api/person/update`, { email: 'ada@new.example' }],
    ]);
    assert.deepEqual(requests.filter(request => request.key === `GET ${FLASK}/api/persona` || request.key.includes('/api/user/class') || request.key.includes('/skill-snapshot')), []);
    assert.equal(byId('saveStatus').textContent, 'Saved');
    assert.deepEqual(logged, []);
});

test('a refused account save is surfaced to the student', async () => {
    const refuse = { [`POST ${SPRING}/api/person/update`]: { status: 403 } };
    const { byId } = await openProfile({ spring: true, refuse });

    await editAndSave(byId, 'sidChangeInput', '7654321');

    assert.equal(byId('saveStatus').textContent, "Couldn't save: Spring didn't accept it. Try again.");
});

test('when nobody is signed in, the account form says so', async () => {
    const refuse = { [`GET ${FLASK}/api/id`]: { status: 401, body: { message: 'Token is missing' } } };
    const { byId } = await openProfile({ spring: false, refuse });
    assert.equal(byId('saveStatus').textContent, "Couldn't load your account. Are you signed in?");
});
