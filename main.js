document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll('[data-work-education-radio-button]');
    const slider = document.getElementById('experience-slider');
    const sections = slider.querySelectorAll('[data-section]');

    buttons.forEach(b => {
        b.addEventListener('click', () => {
            const value = b.getAttribute('data-value');
            buttons.forEach(btn => {
                const isSelected = btn === b;
                btn.setAttribute('data-selected', String(isSelected));
                btn.setAttribute('aria-pressed', String(isSelected));
            });
            slider.setAttribute('data-showing', value);
            sections.forEach(section => {
                const isHidden = section.getAttribute('data-section') !== value;
                section.setAttribute('aria-hidden', String(isHidden));
                section.inert = isHidden;
            });
        });
    });
});

