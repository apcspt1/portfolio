// Starts the account form, optional wellbeing reflection, and Spring-only Face ID.
// Class, persona, and skill data remain in the backend but are not rendered on this page.
import { initAccountForm } from './profile-account.js';
import { initFaceRegistration } from './profile-face.js';
import { initWellbeingCheckin } from './profile-checkin.js';
import { initialsOf } from './profile-model.js';

const byId = id => document.getElementById(id);

function renderIdentity(user) {
    const name = user.name?.trim() || 'Your profile';
    byId('profileName').textContent = name;
    const avatar = byId('profileAvatar');
    avatar.textContent = initialsOf(user.name);
    avatar.title = name;
    byId('profileHandle').textContent = [user.uid && `@${user.uid}`, user.email].filter(Boolean).join(' · ');
    byId('profileSchool').textContent = user.school || '';
}

export function initProfilePage({ profile }) {
    initAccountForm({
        profile,
        form: byId('profileSettingsForm'),
        saveButton: byId('saveChangesBtn'),
        status: byId('saveStatus'),
        onSaved: renderIdentity,
    }).then(user => {
        if (user) renderIdentity(user);
    }).catch(error => console.error('Error starting the account form:', error));

    initWellbeingCheckin({
        form: byId('wellbeingCheckinForm'),
        result: byId('wellbeingCheckinResult'),
    });

    if (!profile.usesSpring) return;

    initFaceRegistration({
        profile,
        pill: byId('regStatusText'),
        openButton: byId('openScannerBtn'),
        modal: byId('webcamOverlay'),
        video: byId('webcamControl'),
        canvas: byId('captureCanvas'),
        status: byId('scannerStatus'),
        captureButton: byId('captureFaceBtn'),
    }).catch(error => console.error('Error starting the Face ID check:', error));
}
