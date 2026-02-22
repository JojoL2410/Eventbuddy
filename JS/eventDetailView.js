class EventDetailView {
    constructor() { this._currentId = null; }
    render(event, allParticipants) {
        this._currentId = event.id;
        const section = document.getElementById('site-event-details');
        const assigned   = allParticipants.filter(p => event.participantIds.includes(p.id));
        const unassigned = allParticipants.filter(p => !event.participantIds.includes(p.id));
        const tagHtml    = event.tags.map(t => `<span class="tag">${esc(t).toUpperCase()}</span>`).join('') || '—';

        const assignedHtml = assigned.length
            ? assigned.map(p => `
                <li class="participant-row">
                    <div class="participant-row__info">
                        <span class="participant-row__name">${esc(p.name)}</span>
                        <span class="participant-row__email">${esc(p.email)}</span>
                    </div>
                    <button class="btn-action btn-remove-participant" data-pid="${p.id}">ENTFERNEN</button>
                </li>`).join('')
            : '<p class="no-results">Keine Teilnehmer zugeordnet.</p>';

        const addHtml = unassigned.length
            ? `<div class="event-details__add-participant">
                <select id="participant-select" class="form__select">
                    <option value="">-- auswählen --</option>
                    ${unassigned.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}
                </select>
                <button class="btn btn--secondary btn-assign-participant">HINZUFÜGEN</button>
            </div>`
            : '<p class="no-results">Alle Teilnehmer bereits zugeordnet.</p>';

        section.innerHTML = `
            <main class="event-details">
                <header class="event-details__header">
                    <div class="badge badge--${esc(event.status)}">${event.status.toUpperCase()}</div>
                    <div class="event-details__actions">
                        <button class="btn btn--outline btn-edit-event">BEARBEITEN</button>
                        <button class="btn btn--outline btn-delete-event">LÖSCHEN</button>
                    </div>
                </header>
                <h1 class="event-details__title">${esc(event.title)}</h1>
                <section class="event-details__section">
                    <h2 class="event-details__sub-title">DETAILS</h2>
                    <div class="event-details__grid">
                        <span class="event-details__label">DATUM</span>
                        <span class="event-details__value">${fmtDate(event.date)}, ${esc(event.time)}</span>
                        <span class="event-details__label">ORT</span>
                        <span class="event-details__value">${esc(event.location)}</span>
                        <span class="event-details__label">BESCHREIBUNG</span>
                        <span class="event-details__value">${esc(event.description) || '—'}</span>
                        <span class="event-details__label">TAGS</span>
                        <div class="event-details__tags">${tagHtml}</div>
                    </div>
                </section>
                <section class="event-details__section">
                    <h2 class="event-details__sub-title">TEILNEHMER</h2>
                    <ul class="event-details__participant-list">${assignedHtml}</ul>
                    <div class="event-details__assign">
                        <h3 class="event-details__sub-title--sm">TEILNEHMER ZUORDNEN</h3>
                        ${addHtml}
                    </div>
                </section>
                <button class="btn btn--outline btn-back-to-events">← ZURÜCK</button>
            </main>`;
    }
    bindAll({ onEdit, onDelete, onBack, onAssign, onRemove }) {
        const section = document.getElementById('site-event-details');
        section.addEventListener('click', e => {
            if (e.target.classList.contains('btn-edit-event'))   onEdit(this._currentId);
            if (e.target.classList.contains('btn-delete-event')) onDelete(this._currentId);
            if (e.target.classList.contains('btn-back-to-events')) onBack();

            if (e.target.classList.contains('btn-assign-participant')) {
                const sel = document.getElementById('participant-select');
                if (sel && sel.value !== '') {
                    onAssign(this._currentId, parseInt(sel.value, 10));
                }
            }
            if (e.target.classList.contains('btn-remove-participant')) {
                onRemove(this._currentId, parseInt(e.target.dataset.pid, 10));
            }
        });
    }
}