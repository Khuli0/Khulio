// ==========================================================================
// Khulio Web — Lógica de interação (tema, menu mobile, scroll reveal)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    /* ---------------------------------------------------------------------
       Theme Toggle (Dark / Light)
    --------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('theme-toggle-sun-icon');
    const moonIcon = document.getElementById('theme-toggle-moon-icon');

    const updateToggleIcons = () => {
        if (document.documentElement.classList.contains('dark')) {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        } else {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    };

    // Initial setup based on localStorage or OS preference (default to dark)
    if (localStorage.getItem('theme') === 'light') {
        document.documentElement.classList.remove('dark');
    } else {
        document.documentElement.classList.add('dark');
    }
    updateToggleIcons();

    // Toggle Theme Action
    themeToggleBtn.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
        updateToggleIcons();
    });

    /* ---------------------------------------------------------------------
       Mobile Menu Logic
    --------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    /* ---------------------------------------------------------------------
       Smart Scroll Reveal
    --------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');
    const checkReveal = () => {
        const triggerHeight = window.innerHeight * 0.88;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < triggerHeight) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', checkReveal);
    checkReveal();
});
