// Simple click alert for the buttons
document.querySelectorAll('.contact-btn, .say-hello').forEach(button => {
    button.addEventListener('click', () => {
        alert("Thanks for reaching out! This is a demo template.");
    });
});

// Optional: Smooth Scroll effect for nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        console.log("Navigating to section...");
    });
});

// about us section 
// Function to animate skill bars on scroll
const animateSkills = () => {
    const skillsSection = document.querySelector('.skills');
    const progressBars = document.querySelectorAll('.progress');
    
    if (!skillsSection) return;

    const sectionPos = skillsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos) {
        progressBars.forEach(bar => {
            // This triggers the CSS transition defined earlier
            bar.style.opacity = 1; 
        });
    }
};

window.addEventListener('scroll', animateSkills);

// services section 
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.15, // Triggers when 15% of the card is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Find all cards in this section
                const cards = entry.target.parentElement.querySelectorAll('.service-card');
                
                cards.forEach((card, index) => {
                    // Staggered delay for each card
                    setTimeout(() => {
                        card.classList.add("active");
                    }, index * 150);
                });
                
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target the first card to trigger the whole grid group
    const firstCard = document.querySelector(".service-card");
    if (firstCard) observer.observe(firstCard);
});