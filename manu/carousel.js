class Carousel {
    constructor(selector = '.carousel') {
        this.container = document.querySelector(selector);
        if (!this.container) return;

        this.track = this.container.querySelector('.carousel-track');
        this.slides = Array.from(this.container.querySelectorAll('.carousel-slide'));
        this.dotsContainer = this.container.parentElement.querySelector('.carousel-dots');

        this.current = 0;
        this.autoplayInterval = 3500;
        this.timer = null;
        this.isPaused = false;

        this.createDots();
        this.updateDots();
        this.calcSizes();

        window.addEventListener('resize', () => this.onResize());

    
        this.container.addEventListener('mouseenter', () => this.pause());
        this.container.addEventListener('mouseleave', () => this.play());

    
        this.container.addEventListener('touchstart', (e) => this.onTouchStart(e), {passive: true});
        this.container.addEventListener('touchmove', (e) => this.onTouchMove(e), {passive: true});
        this.container.addEventListener('touchend', () => this.onTouchEnd());

        this.play();
    }

    createDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.innerHTML = '';
        this.slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = 'dot';
            dot.addEventListener('click', () => this.goTo(i));
            this.dotsContainer.appendChild(dot);
        });
        this.dots = Array.from(this.dotsContainer.querySelectorAll('.dot'));
    }

    updateDots() {
        if (!this.dots) return;
        this.dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
    }

    calcSizes() {
        this.slideWidth = this.container.clientWidth;
        this.track.style.transform = `translateX(-${this.current * this.slideWidth}px)`;
    }

    onResize() {
        this.calcSizes();
    }

    goTo(index) {
        this.current = (index + this.slides.length) % this.slides.length;
        this.track.style.transform = `translateX(-${this.current * this.slideWidth}px)`;
        this.updateDots();
    }

    next() {
        this.goTo(this.current + 1);
    }

    prev() {
        this.goTo(this.current - 1);
    }

    play() {
        if (this.timer) return;
        this.isPaused = false;
        this.timer = setInterval(() => {
            if (!this.isPaused) this.next();
        }, this.autoplayInterval);
    }

    pause() {
        this.isPaused = true;
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }


    onTouchStart(e) {
        this.touchStartX = e.touches[0].clientX;
        this.isDragging = true;
        this.pause();
    }

    onTouchMove(e) {
        if (!this.isDragging) return;
        this.touchCurrentX = e.touches[0].clientX;
    }

    onTouchEnd() {
        if (!this.isDragging) return;
        const delta = this.touchStartX - (this.touchCurrentX ?? this.touchStartX);
        const threshold = 40;
        if (delta > threshold) this.next();
        else if (delta < -threshold) this.prev();
        this.isDragging = false;
        this.touchStartX = this.touchCurrentX = null;
        this.play();
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new Carousel('.carousel');
});