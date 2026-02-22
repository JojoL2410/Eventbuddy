class EventView {
    render(events) {
        this.setupMobileFilter();
        const container = document.querySelector('.event-grid');
        container.innerHTML = '';
        if (!events.length) { container.innerHTML = '<p class="no-results">Keine Events gefunden.</p>'; return; }
        events.forEach(ev => {
            const tagHtml = ev.tags.map(t => `<span class="tag">${esc(t).toUpperCase()}</span>`).join('');
            container.insertAdjacentHTML('beforeend', `
                <li class="event-card" data-id="${ev.id}">
                    <div class="event-card__status badge badge--${ev.status}">${ev.status.toUpperCase()}</div>
                    <h3 class="event-card__title">${esc(ev.title)}</h3>
                    <p class="event-card__info">${fmtDate(ev.date)}, ${ev.time}</p>
                    <p class="event-card__info">${esc(ev.location)}</p>
                    <div class="event-card__tags">${tagHtml}</div>
                </li>`);
        });
    }
    renderFilterSidebar(participants, tags) {
        const personList = document.querySelector('#box-persons .filter__box-list');
        if (personList) personList.innerHTML = participants.map(p =>
            `<li class="filter__box-item">
                <input type="checkbox" id="person-${p.id}" class="filter__checkbox">
                <label for="person-${p.id}" class="filter__label">${esc(p.name)}</label>
            </li>`).join('');

        const tagList = document.querySelector('#box-tags .filter__box-list');
        if (tagList) tagList.innerHTML = tags.map(t =>
            `<li class="filter__box-item">
                <input type="checkbox" id="ftag-${esc(t.toLowerCase())}" class="filter__checkbox">
                <label for="ftag-${esc(t.toLowerCase())}" class="filter__label">${esc(t)}</label>
            </li>`).join('');
    }
    bindFilters(handler) {
        document.querySelector('.filter').addEventListener('change', () => {
            handler({
                status: Array.from(document.querySelectorAll('#box-status input:checked')).map(el => el.id.replace('status-', '')),
                tags: Array.from(document.querySelectorAll('#box-tags input:checked')).map(el => el.nextElementSibling.textContent.trim().toLowerCase()),
                participants: Array.from(document.querySelectorAll('#box-persons input:checked')).map(el => parseInt(el.id.replace('person-', '')))
            });
        });
    }
    bindEventClick(handler) {
        document.querySelector('.event-grid').addEventListener('click', e => {
            const card = e.target.closest('.event-card');
            if (card) handler(parseInt(card.dataset.id));
        });
    }
    bindAddEvent(handler) {
        document.getElementById('btn-add-event').addEventListener('click', handler);
    }

    setupMobileFilter() {
        console.log("Filter-Setup gestartet...");
        const filterContainer = document.querySelector('.filter');
        if (!filterContainer) return;

        if (document.querySelector('.filter__toggle-btn')) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'filter__toggle-btn';
        toggleBtn.innerHTML = '<span>Filter & Optionen</span> <span>▼</span>';

        filterContainer.prepend(toggleBtn);

        toggleBtn.addEventListener('click', () => {
            filterContainer.classList.toggle('open');
        });
    }
}