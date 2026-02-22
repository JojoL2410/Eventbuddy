class Navigation {
    constructor(onSectionChange) {
        this.onSectionChange = onSectionChange;
        this.navButtons = document.querySelectorAll('.navbar__menu .navbar__item, .navbar__profile-btn');

        this.navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const sectionId = btn.id.replace('btn-', 'site-');
                const targetId = sectionId === 'site-profile' ? 'site-login' : sectionId;
                this.showSite(targetId);
                if (this.onSectionChange) this.onSectionChange(targetId);
            });
        });
    }

    showSite(siteId) {
        document.querySelectorAll('.site').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(siteId);
        if (target) target.classList.add('active');

        this.navButtons.forEach(btn => btn.classList.remove('navbar__item--active'));
        const activeBtn = document.getElementById(siteId.replace('site-', 'btn-'));
        if (activeBtn) activeBtn.classList.add('navbar__item--active');
    }
}