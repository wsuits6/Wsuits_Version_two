document.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('.logo');

    logo.style.transition = 'transform 0.3s ease';

    logo.addEventListener('mouseover', () => {
        logo.style.transform = 'scale(1.1) rotate(10deg)';
    });

    logo.addEventListener('mouseout', () => {
        logo.style.transform = 'scale(1) rotate(12deg)';
    });
});