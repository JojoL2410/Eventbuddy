class Model extends EventTarget {
    constructor() {
        super();
        this.events = [
            { id: 1, title: "Web Workshop", date: "2026-03-15", time: "14:00", location: "Raum 101", description: "Grundlagen von HTML & CSS", status: "geplant", tags: ["Business", "Workshop"], participantIds: [1, 2] },
            { id: 2, title: "Jazz Night", date: "2026-03-20", time: "20:00", location: "Kulturbar", description: "Ein entspannter Abend mit Live-Jazz", status: "geplant", tags: ["Kultur"], participantIds: [3] },
            { id: 3, title: "Vereinsabend", date: "2026-04-05", time: "18:30", location: "Vereinsheim", description: "Monatlicher Vereinsabend", status: "geplant", tags: ["Privat"], participantIds: [1, 3] },
            { id: 4, title: "Fußball Turnier", date: "2026-05-12", time: "09:00", location: "Sportplatz West", description: "Jährliches Fußballturnier", status: "abgeschlossen", tags: ["Sport"], participantIds: [2, 3] }
        ];
        this.participants = [
            { id: 1, name: "Anna Schmidt", email: "anna@example.com" },
            { id: 2, name: "Max Mustermann", email: "max@example.com" },
            { id: 3, name: "Tom Weber", email: "tom@example.com" }
        ];
        this.tags = ["Business", "Kultur", "Privat", "Sport", "Workshop"];
    }
    _emit(type, detail = {}) {
        this.dispatchEvent(new CustomEvent(type, { detail }));
    }
    getFilteredEvents(filters) {
        return this.events.filter(event => {
            const statusMatch = filters.status.length === 0 || filters.status.includes(event.status.toLowerCase());
            const tagMatch = filters.tags.length === 0 || event.tags.some(t => filters.tags.includes(t.toLowerCase()));
            const participantMatch = filters.participants.length === 0 || (event.participantIds && event.participantIds.some(pId => filters.participants.includes(pId)));
            return statusMatch && tagMatch && participantMatch;
        });
    }
    addEvent(data) {
        const e = { id: Date.now(), participantIds: [], ...data };
        this.events.push(e);
        this._emit('eventsChanged');
        return e;
    }
    updateEvent(id, data) {
        const idx = this.events.findIndex(e => e.id === id);
        if (idx !== -1) { this.events[idx] = { ...this.events[idx], ...data }; this._emit('eventsChanged'); return this.events[idx]; }
    }
    deleteEvent(id) {
        this.events = this.events.filter(e => e.id !== id);
        this._emit('eventsChanged');
    }
    getEventById(id) { return this.events.find(e => e.id === id); }
    addParticipantToEvent(eventId, participantId) {
        const ev = this.getEventById(eventId);
        if (ev && !ev.participantIds.includes(participantId)) { ev.participantIds.push(participantId); this._emit('eventsChanged'); }
    }
    removeParticipantFromEvent(eventId, participantId) {
        const ev = this.getEventById(eventId);
        if (ev) { ev.participantIds = ev.participantIds.filter(id => id !== participantId); this._emit('eventsChanged'); }
    }
    addParticipant(data) {
        const p = { id: Date.now(), ...data };
        this.participants.push(p);
        this._emit('participantsChanged');
        return p;
    }
    updateParticipant(id, data) {
        const idx = this.participants.findIndex(p => p.id === id);
        if (idx !== -1) { this.participants[idx] = { ...this.participants[idx], ...data }; this._emit('participantsChanged'); }
    }
    deleteParticipant(id) {
        this.participants = this.participants.filter(p => p.id !== id);
        this.events.forEach(ev => { ev.participantIds = ev.participantIds.filter(pId => pId !== id); });
        this._emit('participantsChanged');
        this._emit('eventsChanged');
    }
    addTag(name) {
        const n = name.trim();
        if (!n || this.tags.map(t => t.toLowerCase()).includes(n.toLowerCase())) return false;
        this.tags.push(n);
        this._emit('tagsChanged');
        return true;
    }
    deleteTag(name) {
        if (this.events.some(e => e.tags.map(t => t.toLowerCase()).includes(name.toLowerCase()))) return false;
        this.tags = this.tags.filter(t => t.toLowerCase() !== name.toLowerCase());
        this._emit('tagsChanged');
        return true;
    }
}