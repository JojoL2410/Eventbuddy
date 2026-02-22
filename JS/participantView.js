class ParticipantView{
    render(participants) {
        const container = document.querySelector('.participant-list');
        container.innerHTML = '';
        if (!participants.length) {
            container.innerHTML = '<p class="no-results">Keine Teilnehmer vorhanden.</p>';
            return;
        }
        participants.forEach(p => {
            container.insertAdjacentHTML('beforeend', `
                <li class="participant-item" data-id="${p.id}">
                    <div class="participant-item__avatar">${initials(p.name)}</div>
                    <div class="participant-item__info">
                        <h3 class="participant-item__name">${esc(p.name)}</h3>
                        <p class="participant-item__email">${esc(p.email)}</p>
                    </div>
                    <div class="participant-item__actions">
                        <button class="btn-action btn-edit-p">EDIT</button>
                        <button class="btn-action btn-delete-p">DELETE</button>
                    </div>
                </li>`);
        });
    }

    showEditForm(participant) {
        const item = document.querySelector(`.participant-item[data-id="${participant.id}"]`);
        if (!item) return;
        item.innerHTML = `
            <div class="participant-item__edit-form">
                <input type="text"  class="form__input edit-name"  value="${esc(participant.name)}"  placeholder="Name">
                <input type="email" class="form__input edit-email" value="${esc(participant.email)}" placeholder="E-Mail">
                <button class="btn-action btn-save-p">SPEICHERN</button>
                <button class="btn-action btn-cancel-p">ABBRECHEN</button>
            </div>`;
    }

    showAddForm() {
        if (document.getElementById('participant-add-form')) return;

        const container = document.querySelector('.participant-list');
        const formHtml = `
            <li class="participant-item" id="participant-add-form">
                <div class="participant-item__edit-form">
                    <input type="text"  class="form__input add-name"  placeholder="Name *">
                    <input type="email" class="form__input add-email" placeholder="E-Mail *">
                    <button class="btn-action btn-save-add-p">HINZUFÜGEN</button>
                    <button class="btn-action btn-cancel-add-p">ABBRECHEN</button>
                </div>
            </li>`;
        container.insertAdjacentHTML('beforeend', formHtml);
        document.querySelector('.add-name').focus();
    }
    bindActions({ onDelete, onStartEdit, onSaveEdit }) {
        const container = document.querySelector('.participant-list');
        container.addEventListener('click', e => {
            const item = e.target.closest('.participant-item');
            if (!item) return;
            const id = parseInt(item.dataset.id, 10);

            if (e.target.classList.contains('btn-delete-p')) onDelete(id);

            if (e.target.classList.contains('btn-edit-p')) onStartEdit(id);

            if (e.target.classList.contains('btn-save-p')) {
                const name  = item.querySelector('.edit-name').value.trim();
                const email = item.querySelector('.edit-email').value.trim();
                if (!name || !email) { alert('Name und E-Mail sind erforderlich.'); return; }
                onSaveEdit(id, { name, email });
            }

            if (e.target.classList.contains('btn-cancel-p')) onSaveEdit(null, null);
        });
    }
    bindAdd(handler) {
        document.getElementById('btn-add-participant').addEventListener('click', () => {
            this.showAddForm();
        });

        document.querySelector('.participant-list').addEventListener('click', e => {
            if (e.target.classList.contains('btn-save-add-p')) {
                const form  = document.getElementById('participant-add-form');
                if (!form) return;
                const name  = form.querySelector('.add-name').value.trim();
                const email = form.querySelector('.add-email').value.trim();
                if (!name || !email) { alert('Name und E-Mail sind erforderlich.'); return; }
                handler({ name, email });
                form.remove();
            }
            if (e.target.classList.contains('btn-cancel-add-p')) {
                const form = document.getElementById('participant-add-form');
                if (form) form.remove();
            }
        });
    }
}