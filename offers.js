/* KIA Bhutan - Offers Page JavaScript*/

// Wait for document ready
$(document).ready(function() {
    
    // Initialize all functions
    initNavbarScroll();
    initCountdownTimer();
    initFadeInAnimations();
    initHoverEffects();
    initPromotionalSlider();
    
});

// Navbar scroll effect
function initNavbarScroll() {
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
}

// Countdown Timer
function initCountdownTimer() {
    // Set the countdown date (30 days from now)
    var countdownDate = new Date();
    countdownDate.setDate(countdownDate.getDate() + 30);
    
    // Update countdown every second
    var countdownInterval = setInterval(function() {
        var now = new Date().getTime();
        var distance = countdownDate.getTime() - now;
        
        // Calculate days, hours, minutes, seconds
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Display the countdown
        $('#days').text(formatNumber(days));
        $('#hours').text(formatNumber(hours));
        $('#minutes').text(formatNumber(minutes));
        $('#seconds').text(formatNumber(seconds));
        
        // If countdown is finished
        if (distance < 0) {
            clearInterval(countdownInterval);
            $('#days').text('00');
            $('#hours').text('00');
            $('#minutes').text('00');
            $('#seconds').text('00');
        }
    }, 1000);
}

// Format number with leading zero
function formatNumber(num) {
    return num < 10 ? '0' + num : num;
}

// Fade-in animations on scroll
function initFadeInAnimations() {
    // Add fade-in class to elements
    $('.offer-card, .finance-card, .exchange-content, .exchange-image').addClass('fade-in');
    
    // Check if element is in viewport
    function isInViewport(element) {
        var elementTop = $(element).offset().top;
        var elementBottom = elementTop + $(element).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        
        return elementBottom > viewportTop && elementTop < viewportBottom;
    }
    
    // Animate elements in viewport
    function animateElements() {
        $('.fade-in').each(function() {
            if (isInViewport(this)) {
                $(this).addClass('visible');
            }
        });
    }
    
    // Run on scroll and load
    $(window).on('scroll load', animateElements);
    animateElements();
}

// Hover effects for cards
function initHoverEffects() {
    // Offer card hover
    $('.offer-card').hover(
        function() {
            $(this).css('box-shadow', '0 20px 40px rgba(229, 57, 53, 0.3)');
        },
        function() {
            if (!$(this).hasClass('featured')) {
                $(this).css('box-shadow', 'none');
            }
        }
    );
    
    // Finance card hover
    $('.finance-card').hover(
        function() {
            $(this).find('.finance-icon').css({
                'background-color': '#e53935',
                'transform': 'scale(1.1)'
            });
            $(this).find('.finance-icon i').css('color', '#ffffff');
        },
        function() {
            $(this).find('.finance-icon').css({
                'background-color': 'rgba(229, 57, 53, 0.1)',
                'transform': 'scale(1)'
            });
            $(this).find('.finance-icon i').css('color', '#e53935');
        }
    );
}

// Promotional slider auto-play
function initPromotionalSlider() {
    var carousel = new bootstrap.Carousel(document.getElementById('seasonalSlider'), {
        interval: 5000,
        wrap: true,
        pause: 'hover'
    });
}

// Smooth scroll for anchor links
$('a[href^="#"]').on('click', function(event) {
    var target = $(this.getAttribute('href'));
    if (target.length) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: target.offset().top - 80
        }, 800);
    }
});
