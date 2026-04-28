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