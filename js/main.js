document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Typewriter effect in Hero
    const titleEl = document.getElementById('typewriter');
    if (titleEl) {
        const words = ["Software Developer.", "MCA Student.", "AI Enthusiast."];
        let i = 0;

        function typeWriter(text, i, fnCallback) {
            if (i < text.length) {
                titleEl.innerHTML = text.substring(0, i + 1) + '<span aria-hidden="true" class="animate-pulse">|</span>';
                setTimeout(function () {
                    typeWriter(text, i + 1, fnCallback)
                }, 80);
            } else if (typeof fnCallback == "function") {
                setTimeout(fnCallback, 2000);
            }
        }

        function StartTextAnimation(i) {
            if (typeof words[i] == 'undefined') {
                setTimeout(function () {
                    StartTextAnimation(0);
                }, 1000);
                return;
            }
            if (i < words.length) {
                typeWriter(words[i], 0, function () {
                    let text = words[i];
                    function deleteText(j) {
                        if (j >= 0) {
                            titleEl.innerHTML = text.substring(0, j) + '<span aria-hidden="true" class="animate-pulse">|</span>';
                            setTimeout(function () {
                                deleteText(j - 1)
                            }, 40);
                        } else {
                            StartTextAnimation(i + 1);
                        }
                    }
                    deleteText(text.length);
                });
            }
        }
        StartTextAnimation(0);
    }

    // Custom Cursor
    const cursor = document.getElementById('custom-cursor');
    if (cursor && !window.matchMedia("(any-pointer: coarse)").matches) {
        document.addEventListener('mousemove', e => {
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        });

        const interactables = document.querySelectorAll('a, button, input, textarea, .glass-panel, .project-card');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('scale-[2.5]', 'bg-white/10');
                cursor.classList.remove('bg-primary/50');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('scale-[2.5]', 'bg-white/10');
                cursor.classList.add('bg-primary/50');
            });
        });
    }
});
