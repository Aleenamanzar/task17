const testimonials = [
    {
        name: "Alex Kim",
        role: "Web Development Intern",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        quote: "The mentorship and hands-on experience here helped me grow as a developer. I loved the collaborative environment!",
        rating: 5,
        full: "The mentorship and hands-on experience here helped me grow as a developer. I loved the collaborative environment and the opportunity to work on real projects that made an impact. Highly recommended for anyone looking to learn and contribute!"
    },
    {
        name: "Priya Singh",
        role: "UI/UX Intern",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        quote: "I learned so much about design thinking and user research. The team was supportive and always open to new ideas.",
        rating: 4,
        full: "I learned so much about design thinking and user research. The team was supportive and always open to new ideas. The feedback sessions were invaluable and helped me refine my skills."
    },
    {
        name: "Michael Chen",
        role: "Data Science Intern",
        image: "https://randomuser.me/api/portraits/men/65.jpg",
        quote: "Working with real datasets and deploying models was a highlight. The guidance from senior staff was top-notch.",
        rating: 5,
        full: "Working with real datasets and deploying models was a highlight. The guidance from senior staff was top-notch. I felt challenged and supported throughout my internship."
    },
    {
        name: "Sara Lopez",
        role: "Marketing Intern",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        quote: "I gained practical skills in digital marketing and analytics. The projects were meaningful and fun!",
        rating: 4,
        full: "I gained practical skills in digital marketing and analytics. The projects were meaningful and fun! I appreciated the trust and autonomy given to interns."
    },
    {
        name: "David Brown",
        role: "Software Engineering Intern",
        image: "https://randomuser.me/api/portraits/men/71.jpg",
        quote: "The work culture is amazing. I felt valued and learned a lot from code reviews and team discussions.",
        rating: 5,
        full: "The work culture is amazing. I felt valued and learned a lot from code reviews and team discussions. The exposure to different technologies was a big plus."
    },
    {
        name: "Emily Zhang",
        role: "Product Management Intern",
        image: "https://randomuser.me/api/portraits/women/12.jpg",
        quote: "I loved being part of product launches and brainstorming sessions. The experience was truly rewarding.",
        rating: 5,
        full: "I loved being part of product launches and brainstorming sessions. The experience was truly rewarding. I learned how to prioritize features and communicate with cross-functional teams."
    }
];

const carousel = document.querySelector('.testimonials-carousel');
const leftArrow = document.querySelector('.carousel-arrow.left');
const rightArrow = document.querySelector('.carousel-arrow.right');
const scrollToTopBtn = document.getElementById('scrollToTop');
const modal = document.getElementById('modal');
const modalBody = document.querySelector('.modal-body');
const closeModalBtn = document.querySelector('.close-modal');

let currentIndex = 0;
let cardsPerView = 3;
let autoSlideInterval;

function getCardsPerView() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
}

function renderTestimonials() {
    cardsPerView = getCardsPerView();
    carousel.innerHTML = '';
    testimonials.forEach((t, i) => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <img src="${t.image}" alt="${t.name}" class="profile-pic" />
            <div class="intern-name">${t.name}</div>
            <div class="intern-role">${t.role}</div>
            <div class="testimonial-quote">${truncateQuote(t.quote, t.full)}` + (t.quote.length < t.full.length ? ` <span class="read-more" data-index="${i}">Read more</span>` : '') + `</div>
            <div class="star-rating">${'★'.repeat(t.rating)}${'☆'.repeat(5-t.rating)}</div>
        `;
        carousel.appendChild(card);
    });
    showVisibleCards();
    addScrollAnimations();
}

function truncateQuote(quote, full) {
    if (quote.length < full.length) {
        return quote;
    }
    return quote;
}

function showVisibleCards() {
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach((card, i) => {
        if (i >= currentIndex && i < currentIndex + cardsPerView) {
            card.style.display = 'flex';
            setTimeout(() => card.classList.add('visible'), 100 + i * 100);
        } else {
            card.style.display = 'none';
            card.classList.remove('visible');
        }
    });
}

function slideCarousel(dir) {
    currentIndex += dir * cardsPerView;
    if (currentIndex < 0) currentIndex = testimonials.length - cardsPerView;
    if (currentIndex > testimonials.length - cardsPerView) currentIndex = 0;
    showVisibleCards();
}

function autoSlide() {
    autoSlideInterval = setInterval(() => {
        slideCarousel(1);
    }, 4000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

leftArrow.addEventListener('click', () => {
    slideCarousel(-1);
    stopAutoSlide();
    autoSlide();
});
rightArrow.addEventListener('click', () => {
    slideCarousel(1);
    stopAutoSlide();
    autoSlide();
});

window.addEventListener('resize', () => {
    renderTestimonials();
});

function addScrollAnimations() {
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach(card => {
        card.classList.remove('visible');
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2 });
        observer.observe(card);
    });
}

// Scroll-to-top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Modal popup for full testimonial
carousel.addEventListener('click', e => {
    if (e.target.classList.contains('read-more')) {
        const idx = e.target.getAttribute('data-index');
        modalBody.innerHTML = `
            <img src="${testimonials[idx].image}" alt="${testimonials[idx].name}" class="profile-pic" />
            <div class="intern-name">${testimonials[idx].name}</div>
            <div class="intern-role">${testimonials[idx].role}</div>
            <div class="testimonial-quote">${testimonials[idx].full}</div>
            <div class="star-rating">${'★'.repeat(testimonials[idx].rating)}${'☆'.repeat(5-testimonials[idx].rating)}</div>
        `;
        modal.style.display = 'flex';
    }
});
closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});
window.addEventListener('click', e => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Initial render
renderTestimonials();
autoSlide();
