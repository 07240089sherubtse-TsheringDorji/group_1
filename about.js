
// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    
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
    
    // TIMELINE ANIMATION FUNCTIONALITY
    // Animates timeline items as user scrolls
    
    // Get all timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    /**
     * Function to animate timeline items when visible
     */
    function animateTimeline() {
        timelineItems.forEach(function(item) {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // Check if item is in viewport
            if (itemTop < windowHeight - 100) {
                item.classList.add('visible');
            }
        });
    }
    
    // Add CSS for timeline animation
    const style = document.createElement('style');
    style.textContent = `
        .timeline-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .timeline-item.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .timeline-item.left.visible {
            animation: slideInLeft 0.6s ease forwards;
        }
        
        .timeline-item.right.visible {
            animation: slideInRight 0.6s ease forwards;
        }
        
        @keyframes slideInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Check on scroll
    window.addEventListener('scroll', animateTimeline);
    
    // Check on page load
    animateTimeline();
    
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
    
    // SCROLL REVEAL EFFECTS
    // Elements fade in as user scrolls down
    
    // Add fade-in class to elements we want to animate
    $('.mv-card, .value-card, .team-card, .intro-content, .intro-image, .section-header').addClass('fade-in');
    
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

    // TEAM CARD HOVER EFFECTS
    // Additional animation on team cards
    
    $('.team-card').hover(
        // Mouse enter
        function() {
            $(this).find('.team-image img').css('transform', 'scale(1.1)');
        },
        // Mouse leave
        function() {
            $(this).find('.team-image img').css('transform', 'scale(1)');
        }
    );
    
    // VALUE CARD ANIMATION
    // Icon animation on hover
    
    $('.value-card').hover(
        function() {
            $(this).find('.value-icon i').css('transform', 'scale(1.2) rotate(10deg)');
        },
        function() {
            $(this).find('.value-icon i').css('transform', 'scale(1) rotate(0deg)');
        }
    );
    
    // SMOOTH SCROLL FOR ANCHOR LINKS
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
    
});


