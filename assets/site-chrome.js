(() => {
    const languages = {
        fr: { name: 'Français', label: 'Choisir la langue' },
        en: { name: 'English', label: 'Choose language' },
        ja: { name: '日本語', label: '言語を選択' }
    };
    const storageKey = 'iinegames-lang';
    const queryLanguage = new URLSearchParams(location.search).get('lang');
    let savedLanguage;
    try {
        savedLanguage = localStorage.getItem(storageKey);
    } catch {
        // The picker works for the current page when storage is unavailable.
    }
    function updateLanguage(choice) {
        document.documentElement.lang = Object.hasOwn(languages, choice) ? choice : 'en';
        const language = document.documentElement.lang;
        for (const picker of document.querySelectorAll('[data-language-picker]')) {
            const select = picker.querySelector('select');
            select.value = language;
            select.setAttribute('aria-label', languages[language].label);
            picker.querySelector('[data-language-code]').textContent = language.toUpperCase();
        }
    }
    const initialLanguage = queryLanguage || savedLanguage || navigator.language.split('-')[0];

    for (const picker of document.querySelectorAll('[data-language-picker]')) {
        picker.innerHTML = `
            <svg class="site-language-globe" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5"/>
                <path d="M2.5 12h19M12 2.5q-8 9.5 0 19 8-9.5 0-19z"/>
            </svg>
            <span data-language-code aria-hidden="true"></span>
            <svg class="site-language-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            <select></select>`;
        const select = picker.querySelector('select');
        for (const [code, { name }] of Object.entries(languages)) {
            const option = new Option(name, code);
            option.lang = code;
            select.add(option);
        }
        select.addEventListener('change', () => {
            updateLanguage(select.value);
            try {
                localStorage.setItem(storageKey, select.value);
            } catch {
                // Keep the selection in the current document.
            }
            if (queryLanguage && location.protocol !== 'file:') {
                const url = new URL(location.href);
                url.searchParams.set('lang', select.value);
                history.replaceState(null, '', url);
            }
            document.dispatchEvent(new Event('languageChanged'));
        });
    }
    updateLanguage(initialLanguage);

    const header = document.querySelector('[data-scroll-header]');
    if (header) {
        const updateHeader = () => header.classList.toggle('scrolled', scrollY > 50);
        addEventListener('scroll', updateHeader, { passive: true });
        addEventListener('pageshow', updateHeader);
        updateHeader();
    }
})();
