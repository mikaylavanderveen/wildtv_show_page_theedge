/**
 * Global wildtv.ca header — vanilla JS (all pages)
 *
 * 1. Mobile menu open/close (hamburger / X, backdrop, click outside)
 * 2. Watch / Shop accordions (mobile) and dropdowns (desktop keyboard)
 * 3. Mobile search panel
 * 4. Escape closes panels
 */

const DESKTOP_QUERY = '(min-width: 64rem)';

function isDesktop() {
    return window.matchMedia(DESKTOP_QUERY).matches;
}

function setNavOpen(open) {
    const toggle = document.getElementById('site-nav-toggle');
    const panel = document.getElementById('site-nav-panel');
    if (!toggle || !panel) return;

    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    panel.hidden = !open;
    document.documentElement.classList.toggle('nav-open', open);

    if (open) {
        panel.querySelector('.site-nav__list a, .site-nav__list button')?.focus();
    }
}

function setSearchOpen(open) {
    const toggle = document.getElementById('site-search-toggle');
    const panel = document.getElementById('site-search-panel-mobile');
    if (!toggle || !panel) return;

    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;

    if (open) {
        document.getElementById('search-input-mobile')?.focus();
    }
}

function setSubnavOpen(button, open) {
    const subnavId = button.getAttribute('aria-controls');
    const subnav = subnavId ? document.getElementById(subnavId) : null;
    const parent = button.closest('.site-nav__item--has-children');
    if (!subnav || !parent) return;

    button.setAttribute('aria-expanded', String(open));
    subnav.hidden = !open;
    parent.classList.toggle('is-open', open);
}

function initSiteNav() {
    const toggle = document.getElementById('site-nav-toggle');
    const panel = document.getElementById('site-nav-panel');
    if (!toggle || !panel) return;

    toggle.addEventListener('click', (event) => {
        event.stopPropagation();
        setNavOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close when tapping outside the menu panel (logo, search, page content, etc.)
    document.addEventListener('click', (event) => {
        if (isDesktop() || toggle.getAttribute('aria-expanded') !== 'true') return;
        if (panel.contains(event.target) || toggle.contains(event.target)) return;
        setNavOpen(false);
    });

    panel.addEventListener('click', (event) => {
        if (event.target.closest('.site-nav__link, .site-social__link')) {
            setNavOpen(false);
        }
    });
}

function initSubnavToggles() {
    document.querySelectorAll('.site-nav__subnav-toggle').forEach((button) => {
        button.addEventListener('click', () => {
            const isOpen = button.getAttribute('aria-expanded') === 'true';

            if (isDesktop()) {
                document.querySelectorAll('.site-nav__subnav-toggle').forEach((other) => {
                    if (other !== button) setSubnavOpen(other, false);
                });
            }
            setSubnavOpen(button, !isOpen);
        });
    });
}

function initSearch() {
    const toggle = document.getElementById('site-search-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', (event) => {
        event.stopPropagation();
        setSearchOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
}

function initEscapeKey() {
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;

        const searchToggle = document.getElementById('site-search-toggle');
        const searchPanel = document.getElementById('site-search-panel-mobile');

        if (searchPanel && !searchPanel.hidden) {
            setSearchOpen(false);
            searchToggle?.focus();
            return;
        }

        const openSubnav = document.querySelector(
            '.site-nav__subnav-toggle[aria-expanded="true"]'
        );
        if (openSubnav && !isDesktop()) {
            setSubnavOpen(openSubnav, false);
            openSubnav.focus();
            return;
        }

        const navToggle = document.getElementById('site-nav-toggle');
        if (navToggle?.getAttribute('aria-expanded') === 'true') {
            setNavOpen(false);
            navToggle.focus();
        }
    });
}

function syncLayoutForBreakpoint() {
    const panel = document.getElementById('site-nav-panel');
    const navToggle = document.getElementById('site-nav-toggle');

    if (isDesktop()) {
        panel.hidden = false;
        navToggle?.setAttribute('aria-expanded', 'false');
        navToggle?.setAttribute('aria-label', 'Menu');
        document.documentElement.classList.remove('nav-open');
        setSearchOpen(false);

        document.querySelectorAll('.site-nav__subnav').forEach((subnav) => {
            subnav.hidden = false;
        });
        document.querySelectorAll('.site-nav__subnav-toggle').forEach((btn) => {
            btn.setAttribute('aria-expanded', 'false');
            btn.closest('.site-nav__item--has-children')?.classList.remove('is-open');
        });
    } else {
        const menuOpen = navToggle?.getAttribute('aria-expanded') === 'true';
        panel.hidden = !menuOpen;

        document.querySelectorAll('.site-nav__subnav-toggle').forEach((btn) => {
            const open = btn.getAttribute('aria-expanded') === 'true';
            const subnav = document.getElementById(btn.getAttribute('aria-controls'));
            if (subnav) subnav.hidden = !open;
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initSiteNav();
    initSubnavToggles();
    initSearch();
    initEscapeKey();
    window.matchMedia(DESKTOP_QUERY).addEventListener('change', syncLayoutForBreakpoint);
    syncLayoutForBreakpoint();
});
