// Slider JavaScript - Separate from main.js

class CardSlider {
    constructor(container) {
        this.container = container;
        this.wrapper = container.querySelector('.slider-wrapper');
        this.cards = Array.from(container.querySelectorAll('.slider-card'));
        this.prevBtn = container.querySelector('.slider-prev');
        this.nextBtn = container.querySelector('.slider-next');
        this.currentPosition = 0;
        this.cardsPerView = 4;
        this.totalCards = this.cards.length;
        this.cardWidth = 0;
        this.gap = 20;

        this.init();
        this.setupEventListeners();
        this.updateResponsiveCardsPerView();
        window.addEventListener('resize', () => this.updateResponsiveCardsPerView());
    }

    init() {
        // Calculate initial card width
        this.updateCardWidth();

        // Set initial position
        this.updateSliderPosition();

        // Update button states
        this.updateButtonStates();
    }

    updateCardWidth() {
        if (this.cards.length > 0) {
            const cardStyle = window.getComputedStyle(this.cards[0]);
            this.cardWidth = this.cards[0].offsetWidth + parseInt(cardStyle.marginLeft) + parseInt(cardStyle.marginRight);
        }
    }

    updateResponsiveCardsPerView() {
        const width = window.innerWidth;

        if (width <= 576) {
            this.cardsPerView = 1;
        } else if (width <= 768) {
            this.cardsPerView = 2;
        } else if (width <= 992) {
            this.cardsPerView = 3;
        } else {
            this.cardsPerView = 4;
        }

        this.updateCardWidth();
        this.updateSliderPosition();
        this.updateButtonStates();
    }

    updateSliderPosition() {
        const slideDistance = this.currentPosition * (this.cardWidth + this.gap);
        this.wrapper.style.transform = `translateX(-${slideDistance}px)`;
    }

    updateButtonStates() {
        const maxPosition = this.totalCards - this.cardsPerView;

        this.prevBtn.disabled = this.currentPosition === 0;
        this.nextBtn.disabled = this.currentPosition >= maxPosition;
    }

    slideNext() {
        const maxPosition = this.totalCards - this.cardsPerView;

        if (this.currentPosition < maxPosition) {
            this.currentPosition++;
            this.updateSliderPosition();
            this.updateButtonStates();
        }
    }

    slidePrev() {
        if (this.currentPosition > 0) {
            this.currentPosition--;
            this.updateSliderPosition();
            this.updateButtonStates();
        }
    }

    setupEventListeners() {
        this.prevBtn.addEventListener('click', () => this.slidePrev());
        this.nextBtn.addEventListener('click', () => this.slideNext());

        // Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.container.contains(document.activeElement)) return;

            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                this.slidePrev();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                this.slideNext();
            }
        });

        // Add swipe support for touch devices
        let touchStartX = 0;
        let touchEndX = 0;

        this.container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        this.container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });

        this.handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next slide
                    this.slideNext();
                } else {
                    // Swipe right - previous slide
                    this.slidePrev();
                }
            }
        };
    }
}

// Initialize slider when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        new CardSlider(sliderContainer);
    }
});

// Customer Reviews JavaScript - Separate from main.js

class ReviewAnimations {
    constructor() {
        this.reviewCards = document.querySelectorAll('.review-card');
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.addBangladeshTheme();
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('review-visible');
                }
            });
        }, observerOptions);

        this.reviewCards.forEach(card => {
            observer.observe(card);
        });
    }

    addBangladeshTheme() {
        // Add Bangladesh flag colors to review cards
        this.reviewCards.forEach(card => {
            const authorName = card.querySelector('.review-author h5');
            if (authorName) {
                const flagSpan = document.createElement('span');
                flagSpan.className = 'bangladesh-flag-colors';
                authorName.insertBefore(flagSpan, authorName.firstChild);
            }
        });

        // Add Bangladesh theme class to cards
        document.querySelectorAll('.review-card').forEach(card => {
            card.classList.add('bangladesh-theme');
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.review-card')) {
        new ReviewAnimations();
    }

    // Add animation to company logos
    const companyLogos = document.querySelectorAll('.company-logo');
    companyLogos.forEach((logo, index) => {
        logo.style.animationDelay = `${index * 0.1}s`;
    });
});
