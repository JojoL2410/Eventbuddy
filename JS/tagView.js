class TagView{
    render(tags) {
        const container = document.querySelector('.tag-list');
        container.innerHTML = '';
        if (!tags.length) { container.innerHTML = '<p class="no-results">Keine Tags vorhanden.</p>'; return; }
        tags.forEach(t => {
            container.insertAdjacentHTML('beforeend', `
                <li class="tag-item" data-tag="${esc(t)}">
                    <span class="tag">${esc(t).toUpperCase()}</span>
                    <button class="btn-action btn-delete-tag">LÖSCHEN</button>
                </li>`);
        });
    }
    bindAdd(handler) {
        const input = document.querySelector('.tag-display__input');
        document.getElementById('btn-add-tag').addEventListener('click', () => {
            if (input.value.trim()) { handler(input.value.trim()); input.value = ''; }
        });
        input.addEventListener('keydown', e => {
            if (e.key === 'Enter' && input.value.trim()) { handler(input.value.trim()); input.value = ''; }
        });
    }
    bindDelete(handler) {
        document.querySelector('.tag-list').addEventListener('click', e => {
            if (e.target.classList.contains('btn-delete-tag')) {
                handler(e.target.closest('.tag-item').dataset.tag);
            }
        });
    }
}