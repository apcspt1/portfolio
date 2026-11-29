(() => {
    // 1. Sidebar Toggle and Collapse Logic (Skinny Lilac Handle)
    document.addEventListener("DOMContentLoaded", () => {
        const sidebar = document.getElementById("app-sidebar");
        const toggleBtn = document.getElementById("sidebar-toggle-btn");

        if (sidebar && toggleBtn) {
            toggleBtn.addEventListener("click", () => {
                sidebar.classList.toggle("collapsed");
                toggleBtn.innerHTML = sidebar.classList.contains("collapsed") ? "&#9654;" : "&#9664;";
            });
        }
    });

    // 2. Populate Sidebar with Hierarchical Page Contents & Indented Sub-items
    const wrapper = document.querySelector('main.page-content > .wrapper');
    const content = wrapper?.querySelector(':scope > .opencs_root');
    const sidebarNav = document.getElementById('sidebar-outline-nav');
    
    if (!content || !sidebarNav) return;

    const headings = [...content.querySelectorAll('h2, h3')]
        .filter((heading) => !heading.closest('[hidden], .hidden, [aria-hidden="true"]'))
        .filter((heading) => heading.textContent.trim());

    if (headings.length < 2) return;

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
})();