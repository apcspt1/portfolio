(() => {
    const root = document.querySelector('[data-program-hub]');
    if (!root) return;

    const tabs = [...root.querySelectorAll('[data-program-tab]')];
    const panels = [...root.querySelectorAll('[data-program-panel]')];
    if (!tabs.length || tabs.length !== panels.length) return;

    const activate = (tab, moveFocus = false) => {
        const selected = tab.dataset.programTab;
        tabs.forEach((item) => {
            const active = item === tab;
            item.setAttribute('aria-selected', String(active));
            item.tabIndex = active ? 0 : -1;
        });
        panels.forEach((panel) => {
            panel.hidden = panel.dataset.programPanel !== selected;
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

    const requestedSection = new URLSearchParams(window.location.search).get('section');
    activate(
        tabs.find((tab) => tab.dataset.programTab === requestedSection) ||
        tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ||
        tabs[0]
    );
})();
