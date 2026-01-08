document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('demo-reel');
    const container = document.querySelector('.video-container');
    const playBtn = document.getElementById('play-btn');
    const overlay = document.getElementById('video-overlay');

    const startVideo = () => {
        video.play();
        container.classList.add('playing');
        video.controls = true;
    };

    playBtn.addEventListener('click', startVideo);
    overlay.addEventListener('click', startVideo);

    // If user pauses video, show overlay again? 
    // Usually for reels, keep it clean.
    video.addEventListener('pause', () => {
        // Optional: container.classList.remove('playing');
    });

    video.addEventListener('play', () => {
        container.classList.add('playing');
        video.controls = true;
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.software-list li, .hero-text, .site-header h1').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
});
