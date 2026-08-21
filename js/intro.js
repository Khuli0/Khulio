(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var root = document.documentElement;
        var intro = document.getElementById('khulio-intro');
        if (!intro) return;

        var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var isMobile = window.matchMedia('(max-width: 639px)').matches;

        var exited = false;
        var autoTimer = null;

        function reveal() {
            if (exited) return;
            exited = true;

            if (autoTimer) clearTimeout(autoTimer);

            intro.classList.add('khulio-intro--exit');
            root.classList.add('khulio-intro-done');

            var finalize = function () {
                intro.classList.add('khulio-intro--hidden');
                intro.setAttribute('aria-hidden', 'true');
            };

            if (reducedMotion) {
                finalize();
                return;
            }

            var finished = false;
            var onTransitionEnd = function (event) {
                if (event.target !== intro || event.propertyName !== 'opacity') return;
                if (finished) return;
                finished = true;
                intro.removeEventListener('transitionend', onTransitionEnd);
                finalize();
            };
            intro.addEventListener('transitionend', onTransitionEnd);

            // Fallback in case transitionend doesn't fire (e.g. tab throttling)
            setTimeout(function () {
                if (!finished) {
                    finished = true;
                    intro.removeEventListener('transitionend', onTransitionEnd);
                    finalize();
                }
            }, 1100);
        }

        if (reducedMotion) {
            // Sem espera: vai direto para o Hero, de forma simples.
            reveal();
            return;
        }

        var duration = isMobile ? 1300 : 1850;
        autoTimer = setTimeout(reveal, duration);

        // Scroll / touch / teclado adiantam a transição, mas nunca bloqueiam o scroll
        var skipEvents = ['wheel', 'touchstart', 'keydown'];
        var onSkip = function () {
            reveal();
            skipEvents.forEach(function (type) {
                window.removeEventListener(type, onSkip);
            });
        };
        skipEvents.forEach(function (type) {
            window.addEventListener(type, onSkip, { passive: true });
        });
    });
})();
