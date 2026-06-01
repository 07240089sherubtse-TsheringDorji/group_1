// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // HERO SLIDER FUNCTIONALITY
    // Automatically cycles through hero slides
    
    // Get all slides and dots
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    // Current slide index
    let currentSlide = 0;
    
    // Total number of slides
    const totalSlides = slides.length;
    
    // Auto slide interval (5 seconds)
    let slideInterval;
    
    /**
     * Function to show a specific slide
     * @param {number} index - The index of the slide to show
     */
    function showSlide(index) {
        // Handle wrap-around for next/prev
        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }
        
        // Remove active class from all slides and dots
        slides.forEach(function(slide) {
            slide.classList.remove('active');
        });
        
        dots.forEach(function(dot) {
            dot.classList.remove('active');
        });
        
        // Add active class to current slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    /**
     * Function to go to next slide
     */
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    /**
     * Function to go to previous slide
     */
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    /**
     * Function to start automatic sliding
     */
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    /**
     * Function to stop automatic sliding
     */
    function stopAutoSlide() {
        clearInterval(slideInterval);
    }
    
    // Event listener for next button
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        });
    }
    
    // Event listener for previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        });
    }
    
    // Event listeners for dots
    dots.forEach(function(dot, index) {
        dot.addEventListener('click', function() {
            stopAutoSlide();
            showSlide(index);
            startAutoSlide();
        });
    });
    
    // Start automatic sliding
    startAutoSlide();
    
    // COUNTER ANIMATION FUNCTIONALITY
    // Animates numbers counting up when visible
    
    // Get all stat number elements
    const statNumbers = document.querySelectorAll('.stat-number');
    
    // Flag to check if counter has already run
    let counterAnimated = false;
    
    /**
     * Function to animate a counter
     * @param {HTMLElement} element - The element to animate
     */
    function animateCounter(element) {
        // Get the target number from data attribute
        const target = parseInt(element.getAttribute('data-target'));
        
        // Starting number
        let count = 0;
        
        // Calculate increment based on target
        const increment = target / 100;
        
        // Duration of animation
        const duration = 2000;
        
        // Calculate interval time
        const intervalTime = duration / 100;
        
        // Create interval for animation
        const counter = setInterval(function() {
            count += increment;
            
            // Check if we've reached the target
            if (count >= target) {
                element.textContent = target;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(count);
            }
        }, intervalTime);
    }
    
    /**
     * Function to check if element is in viewport
     * @param {HTMLElement} element - The element to check
     * @returns {boolean} - True if element is visible
     */
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    /**
     * Function to start counter animation when visible
     */
    function startCounterIfVisible() {
        // Check if counter section exists and hasn't been animated
        if (statNumbers.length > 0 && !counterAnimated) {
            // Check if first stat number is in viewport
            if (isInViewport(statNumbers[0])) {
                counterAnimated = true;
                
                // Animate each counter
                statNumbers.forEach(function(stat) {
                    animateCounter(stat);
                });
            }
        }
    }
    
    // Check on scroll
    window.addEventListener('scroll', startCounterIfVisible);
    
    // Check on page load
    startCounterIfVisible();

    // SMOOTH SCROLLING FUNCTIONALITY
    // Smoothly scrolls to anchor links
    // Get all anchor links that start with #
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(event) {
            // Get the target element
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                event.preventDefault();
                
                // Scroll to target smoothly
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // NAVBAR SCROLL EFFECT
    // Changes navbar style on scroll
    
    const navbar = document.querySelector('.main-navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = '#000000';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.backgroundColor = '#000000';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // NEWSLETTER FORM HANDLING
    // Basic form submission handling

    
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get email input
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            // Simple validation
            if (email && email.includes('@')) {
                // Show success message (in a real app, you'd send to server)
                alert('Thank you for subscribing! We will keep you updated.');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
    
});



// JQUERY FUNCTIONALITY
// Using jQuery for additional effects

$(document).ready(function() {
    // BACK TO TOP BUTTON
    // Shows/hides button based on scroll position

    
    const backToTopBtn = $('#backToTop');
    
    // Show/hide button on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            backToTopBtn.addClass('show');
        } else {
            backToTopBtn.removeClass('show');
        }
    });
    
    // Scroll to top when clicked
    backToTopBtn.click(function() {
        $('html, body').animate({
            scrollTop: 0
        }, 600);
        return false;
    });
    
    // FADE IN ON SCROLL EFFECT
    // Elements fade in as user scrolls down

    
    // Add fade-in class to elements we want to animate
    $('.vehicle-card, .feature-card, .testimonial-card, .promo-card, .section-header').addClass('fade-in');
    
    /**
     * Function to check and trigger fade-in animations
     */
    function checkFadeIn() {
        $('.fade-in').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            
            // Check if element is in viewport
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('visible');
            }
        });
    }
    
    // Check on scroll
    $(window).scroll(checkFadeIn);
    
    // Check on page load
    checkFadeIn();
    
    // VEHICLE CARD HOVER EFFECT
    // Additional hover animation with jQuery
    
    $('.vehicle-card').hover(
        // Mouse enter
        function() {
            $(this).find('.vehicle-image img').css('transform', 'scale(1.1)');
        },
        // Mouse leave
        function() {
            $(this).find('.vehicle-image img').css('transform', 'scale(1)');
        }
    );
    
    
   
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // jQuery smooth scrolling alternative
    
    $('a.nav-link[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
    
    // TESTIMONIAL CARD ANIMATION
    // Subtle animation on testimonial cards
    
    $('.testimonial-card').hover(
        function() {
            $(this).find('.testimonial-rating i').css('transform', 'scale(1.2)');
        },
        function() {
            $(this).find('.testimonial-rating i').css('transform', 'scale(1)');
        }
    );
    
});

