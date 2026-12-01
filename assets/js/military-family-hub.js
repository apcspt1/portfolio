(() => {
    const root = document.querySelector('.ocs__military-hub');
    if (!root) return;

    const tabs = [...root.querySelectorAll('[data-military-tab]')];
    const panels = [...root.querySelectorAll('[data-military-panel]')];
    if (!tabs.length || tabs.length !== panels.length) return;

    const activate = (tab, moveFocus = false) => {
        const selected = tab.dataset.militaryTab;
        tabs.forEach((item) => {
            const active = item === tab;
            item.setAttribute('aria-selected', String(active));
            item.tabIndex = active ? 0 : -1;
        });
        panels.forEach((panel) => {
            panel.hidden = panel.dataset.militaryPanel !== selected;
        });
        if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activate(tab));
        tab.addEventListener('keydown', (event) => {
            let nextIndex;
            if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                nextIndex = (index + 1) % tabs.length;
            } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                nextIndex = (index - 1 + tabs.length) % tabs.length;
            } else if (event.key === 'Home') {
                nextIndex = 0;
            } else if (event.key === 'End') {
                nextIndex = tabs.length - 1;
            } else {
                return;
            }
            event.preventDefault();
            activate(tabs[nextIndex], true);
        });
    });

    const initialTab = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    activate(initialTab);
})();
