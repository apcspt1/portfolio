(() => {
    const wrapper = document.querySelector('main.page-content > .wrapper.ocs__page-with-outline');
    const content = wrapper?.querySelector(':scope > .opencs_root');
    const sidebar = wrapper?.querySelector('[data-page-outline]');
    const sidebarNav = sidebar?.querySelector('[data-page-outline-nav]');

    if (!content || !sidebar || !sidebarNav) return;

    const headings = [...content.querySelectorAll('h2, h3')]
        .filter((heading) => !heading.closest('[hidden], .hidden, [aria-hidden="true"]'))
        .filter((heading) => heading.textContent.trim());

    if (headings.length < 2) {
        sidebar.remove();
        wrapper.classList.remove('ocs__page-with-outline');
        return;
    }

    const usedIds = new Set([...document.querySelectorAll('[id]')].map((element) => element.id));
    const makeId = (text) => {
        const base = text.normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || 'section';
        let id = base;
        let suffix = 2;
        while (usedIds.has(id)) id = `${base}-${suffix++}`;
        usedIds.add(id);
        return id;
    };

    const list = document.createElement('ol');
    let currentParentList = list;

    headings.forEach((heading) => {
        if (!heading.id) heading.id = makeId(heading.textContent);

        const level = heading.tagName.toLowerCase(); // 'h2' or 'h3'
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent.trim();
        link.dataset.level = heading.tagName.slice(1);
        item.append(link);

        if (level === 'h2') {
            // Main category item
            list.append(item);
            // Create a sub-list container for subsequent h3s under this h2
            const subList = document.createElement('ol');
            item.append(subList);
            currentParentList = subList;
        } else if (level === 'h3') {
            // Indented sub-content item under the current h2 parent
            currentParentList.append(item);
        }
    });

    sidebarNav.append(list);

    const links = [...sidebarNav.querySelectorAll('a')];
    const setCurrent = (heading) => {
        links.forEach((link) => {
            if (link.hash === `#${heading.id}`) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            if (visible[0]) setCurrent(visible[0].target);
        }, { rootMargin: '-15% 0px -70% 0px' });
        headings.forEach((heading) => observer.observe(heading));
    }
})();