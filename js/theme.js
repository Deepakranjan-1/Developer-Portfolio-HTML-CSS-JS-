document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const applyLightMode = (isLight) => {
        if (isLight) {
            htmlElement.classList.add('light');
            updateToggleIcon('light');
        } else {
            htmlElement.classList.remove('light');
            updateToggleIcon('dark');
        }
    };

    if (savedTheme === 'light' || (!savedTheme && !systemDark)) {
        applyLightMode(true);
    } else {
        applyLightMode(false);
    }

    themeToggle.addEventListener('click', () => {
        htmlElement.classList.toggle('light');
        const isLight = htmlElement.classList.contains('light');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        updateToggleIcon(isLight ? 'light' : 'dark');
    });

    function updateToggleIcon(theme) {
        const iconContainer = themeToggle;
        if (theme === 'light') {
            iconContainer.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" class="text-slate-800" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
        } else {
            iconContainer.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" class="text-white" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
        }
    }
});
