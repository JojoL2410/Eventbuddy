class Controller {
    constructor() {
        this.model           = new Model();
        this.eventView       = new EventView();
        this.eventDetailView = new EventDetailView();
        this.eventFormView   = new EventFormView();
        this.participantView = new ParticipantView();
        this.tagView         = new TagView();
        this.nav             = new Navigation(id => this.updateUI(id));
        this._filters        = { status: [], tags: [], participants: [] };
        this._formOrigin     = 'site-events';
        this._init();
    }

    _init() {
        this.model.addEventListener('eventsChanged', () => {
            this.eventView.render(this.model.getFilteredEvents(this._filters));
            this.eventView.renderFilterSidebar(this.model.participants, this.model.tags);
        });
        this.model.addEventListener('participantsChanged', () => {
            this.participantView.render(this.model.participants);
            this.eventView.renderFilterSidebar(this.model.participants, this.model.tags);
        });
        this.model.addEventListener('tagsChanged', () => {
            this.tagView.render(this.model.tags);
            this.eventView.renderFilterSidebar(this.model.participants, this.model.tags);
        });

        this.eventView.bindFilters(f => {
            this._filters = f;
            this.eventView.render(this.model.getFilteredEvents(f));
        });

        this.eventView.bindEventClick(id => {
            const ev = this.model.getEventById(id);
            if (ev) {
                this.eventDetailView.render(ev, this.model.participants);
                this.nav.showSite('site-event-details');
            }
        });

        this.eventView.bindAddEvent(() => {
            this._formOrigin = 'site-events';
            this.eventFormView.renderAddForm(this.model.tags);
            this.nav.showSite('site-event-form');
        });

        this.eventDetailView.bindAll({
            onEdit: id => {
                const ev = this.model.getEventById(id);
                if (ev) {
                    this._formOrigin = 'site-event-details';
                    this.eventFormView.renderEditForm(ev, this.model.tags);
                    this.nav.showSite('site-event-form');
                }
            },
            onDelete: id => {
                if (confirm('Event wirklich löschen?')) {
                    this.model.deleteEvent(id);
                    this.nav.showSite('site-events');
                    this.updateUI('site-events');   // ← war vorher vergessen
                }
            },
            onBack: () => {
                this.nav.showSite('site-events');
                this.updateUI('site-events');
            },
            onAssign: (evId, pId) => {
                this.model.addParticipantToEvent(evId, pId);
                this.eventDetailView.render(this.model.getEventById(evId), this.model.participants);
            },
            onRemove: (evId, pId) => {
                this.model.removeParticipantFromEvent(evId, pId);
                this.eventDetailView.render(this.model.getEventById(evId), this.model.participants);
            }
        });

        this.eventFormView.bindSubmit((editingId, data) => {
            if (editingId) {
                this.model.updateEvent(editingId, data);
                this.eventDetailView.render(this.model.getEventById(editingId), this.model.participants);
                this.nav.showSite('site-event-details');
            } else {
                this.model.addEvent(data);
                this.nav.showSite('site-events');
                this.updateUI('site-events');
            }
        });

        this.eventFormView.bindCancel(() => {
            this.nav.showSite(this._formOrigin);
            this.updateUI(this._formOrigin);
        });


        this.participantView.bindAdd(data => {
            this.model.addParticipant(data);
        });
        this.participantView.bindActions({
            onDelete: id => {
                if (confirm('Teilnehmer wirklich löschen?')) this.model.deleteParticipant(id);
            },
            onStartEdit: id => {
                const p = this.model.participants.find(p => p.id === id);
                if (p) this.participantView.showEditForm(p);
            },
            onSaveEdit: (id, data) => {
                if (id && data) this.model.updateParticipant(id, data);
                this.participantView.render(this.model.participants);
            }
        });

        this.tagView.bindAdd(name => {
            if (!this.model.addTag(name)) alert('Tag existiert bereits.');
        });
        this.tagView.bindDelete(name => {
            if (confirm(`Tag "${name}" wirklich löschen?`)) {
                if (!this.model.deleteTag(name))
                    alert('Tag kann nicht gelöscht werden – er wird noch in Events verwendet.');
            }
        });

        this.nav.showSite('site-events');
        this.updateUI('site-events');
    }

    updateUI(id) {
        switch (id) {
            case 'site-events':
                this.eventView.renderFilterSidebar(this.model.participants, this.model.tags);
                this.eventView.render(this.model.getFilteredEvents(this._filters));
                break;
            case 'site-participants':
                this.participantView.render(this.model.participants);
                break;
            case 'site-tags':
                this.tagView.render(this.model.tags);
                break;
        }
    }
}

new Controller();