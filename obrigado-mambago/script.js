// display marquee only after scrolling 250px
window.addEventListener('scroll', function() {
    const marquee = document.getElementById('sticky-marquee');
    if (window.scrollY < 250) {
        marquee.style.transform = 'translateY(100px)';
    } else {
        marquee.style.transform = '';
    }
});

// toggle logic with smooth animation
document.querySelectorAll('.toggle-item').forEach(item => {
    item.querySelector('.toggle-header').addEventListener('click', () => {
        const content = item.querySelector('.toggle-content');

        content.style.display = content.style.display === 'none' ? 'block' : 'none';
    });
});

// infinite marquee logic
const marquee = document.querySelector('#marquee');
const marqueeContent = marquee.innerHTML;
marquee.innerHTML += marqueeContent.repeat(2);
let marqueePosition = 0;
function animateMarquee() {
    marqueePosition -= 1;
    marquee.style.transform = `translateX(${marqueePosition}px)`;
    requestAnimationFrame(animateMarquee);
}
window.addEventListener('DOMContentLoaded', () => {
    animateMarquee();
});