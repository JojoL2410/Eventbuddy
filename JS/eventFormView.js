class EventFormView{
    constructor() {
        this._editingId = null;
        this._submitHandler = null;
        this._cancelHandler = null;
    }

    renderAddForm(tags) { this._editingId = null; this._render('NEUES EVENT', null, tags); }
    renderEditForm(event, tags) { this._editingId = event.id; this._render('EVENT BEARBEITEN', event, tags); }

    _render(title, event, tags) {
        const section = document.getElementById('site-event-form');
        const selTags = event ? event.tags.map(t => t.toLowerCase()) : [];
        const datetimeVal = event ? `${event.date}T${event.time}` : '';

        section.innerHTML = `
            <main class="event-form">
                <header class="event-form__header">
                    <h2 class="event-form__title">${title}</h2>
                </header>
                <form class="form" id="the-event-form" novalidate>
                    <div class="form__group">
                        <label for="ev-title" class="form__label">TITEL *</label>
                        <input type="text" id="ev-title" class="form__input" value="${esc(event?.title || '')}" required>
                        <span class="form__error" id="err-title"></span>
                    </div>
                    <div class="form__group">
                        <label for="ev-datetime" class="form__label">DATUM & UHRZEIT *</label>
                        <input type="datetime-local" id="ev-datetime" class="form__input" value="${datetimeVal}" required>
                        <span class="form__error" id="err-datetime"></span>
                    </div>
                    <div class="form__group">
                        <label for="ev-location" class="form__label">ORT *</label>
                        <input type="text" id="ev-location" class="form__input" value="${esc(event?.location || '')}" required>
                        <span class="form__error" id="err-location"></span>
                    </div>
                    <div class="form__group">
                        <label for="ev-description" class="form__label">BESCHREIBUNG</label>
                        <textarea id="ev-description" class="form__textarea" rows="3">${esc(event?.description || '')}</textarea>
                    </div>
                    <div class="form__group">
                        <label for="ev-status" class="form__label">STATUS</label>
                        <select id="ev-status" class="form__select">
                            <option value="geplant" ${(!event || event.status === 'geplant') ? 'selected' : ''}>Geplant</option>
                            <option value="abgeschlossen" ${event?.status === 'abgeschlossen' ? 'selected' : ''}>Abgeschlossen</option>
                        </select>
                    </div>
                    <div class="form__group">
                        <label class="form__label">TAGS WÄHLEN</label>
                        <div class="form__tag-selection" id="form-tags">
                            ${tags.map(t => `
                                <button type="button"
                                    class="btn-tag ${selTags.includes(t.toLowerCase()) ? 'btn-tag--selected' : ''}"
                                    data-tag="${esc(t)}">
                                    ${esc(t).toUpperCase()}
                                </button>`).join('')}
                        </div>
                    </div>
                    <div class="form__actions">
                        <button type="submit" class="btn btn--primary">${event ? 'SPEICHERN' : 'HINZUFÜGEN'}</button>
                        <button type="button" class="btn btn--outline" id="btn-form-cancel">ABBRECHEN</button>
                    </div>
                </form>
            </main>`;

        document.getElementById('form-tags').addEventListener('click', e => {
            if (e.target.classList.contains('btn-tag'))
                e.target.classList.toggle('btn-tag--selected');
        });

        document.getElementById('the-event-form').addEventListener('submit', e => {
            e.preventDefault();
            if (this._submitHandler) this._submitHandler();
        });

        document.getElementById('btn-form-cancel').addEventListener('click', () => {
            if (this._cancelHandler) this._cancelHandler();
        });
    }
    bindSubmit(handler) {
        this._submitHandler = () => {
            const titleEl = document.getElementById('ev-title');
            const dtEl    = document.getElementById('ev-datetime');
            const locEl   = document.getElementById('ev-location');

            document.querySelectorAll('.form__error').forEach(el => el.textContent = '');
            let valid = true;
            if (!titleEl.value.trim()) { document.getElementById('err-title').textContent = 'Pflichtfeld'; valid = false; }
            if (!dtEl.value)           { document.getElementById('err-datetime').textContent = 'Pflichtfeld'; valid = false; }
            if (!locEl.value.trim())   { document.getElementById('err-location').textContent = 'Pflichtfeld'; valid = false; }
            if (!valid) return;

            const [date, time] = dtEl.value.split('T');
            handler(this._editingId, {
                title:       titleEl.value.trim(),
                date, time,
                location:    locEl.value.trim(),
                description: document.getElementById('ev-description').value.trim(),
                status:      document.getElementById('ev-status').value,
                tags:        Array.from(document.querySelectorAll('.btn-tag--selected')).map(el => el.dataset.tag)
            });
        };
    }
    bindCancel(handler) {
        this._cancelHandler = handler;
    }
}