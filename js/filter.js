document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Manage active classes
            filterBtns.forEach(b => {
                b.classList.remove('bg-primary', 'shadow-[0_0_15px_rgba(139,92,246,0.4)]', 'text-white');
                b.classList.add('bg-white/5', 'text-slate-400');

                // Handling light mode overrides
                if (document.documentElement.classList.contains('light')) {
                    b.classList.remove('bg-primary-light', 'text-white');
                    b.classList.add('bg-white/80', 'text-slate-600');
                }
            });

            btn.classList.add('bg-primary', 'shadow-[0_0_15px_rgba(139,92,246,0.4)]', 'text-white');
            btn.classList.remove('bg-white/5', 'text-slate-400', 'bg-white/80', 'text-slate-600');

            if (document.documentElement.classList.contains('light')) {
                btn.classList.add('bg-primary-light');
            }

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.classList.add('opacity-100', 'scale-100');
                        card.classList.remove('opacity-0', 'scale-95');
                    }, 10);
                } else {
                    card.classList.add('opacity-0', 'scale-95');
                    card.classList.remove('opacity-100', 'scale-100');
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300); // Wait for transition
                }
            });
        });
    });
});
