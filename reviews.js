// Wait for document ready
$(document).ready(function() {
    
    // Initialize all functions
    initNavbarScroll();
    initTestimonialCarousel();
    initFadeInAnimations();
    initCardHoverEffects();
    initLoadMoreReviews();
    initVideoCards();
    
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

// Testimonial carousel auto-play
function initTestimonialCarousel() {
    var carousel = new bootstrap.Carousel(document.getElementById('testimonialCarousel'), {
        interval: 6000,
        wrap: true,
        pause: 'hover'
    });
    
    // Animate testimonial on slide change
    $('#testimonialCarousel').on('slide.bs.carousel', function() {
        var activeTestimonial = $(this).find('.carousel-item.active .featured-testimonial');
        activeTestimonial.css('opacity', '0');
    });
    
    $('#testimonialCarousel').on('slid.bs.carousel', function() {
        var activeTestimonial = $(this).find('.carousel-item.active .featured-testimonial');
        activeTestimonial.animate({opacity: 1}, 500);
    });
}

// Fade-in animations on scroll
function initFadeInAnimations() {
    // Add fade-in class to elements
    $('.review-card, .stat-card, .story-card, .video-card').addClass('fade-in');
    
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
        $('.fade-in').each(function(index) {
            if (isInViewport(this)) {
                var element = $(this);
                setTimeout(function() {
                    element.addClass('visible');
                }, index * 80);
            }
        });
    }
    
    // Run on scroll and load
    $(window).on('scroll load', animateElements);
    animateElements();
}

// Card hover effects
function initCardHoverEffects() {
    // Review card hover
    $('.review-card').hover(
        function() {
            $(this).find('.review-rating').css({
                'transform': 'scale(1.1)',
                'box-shadow': '0 5px 15px rgba(229, 57, 53, 0.4)'
            });
        },
        function() {
            $(this).find('.review-rating').css({
                'transform': 'scale(1)',
                'box-shadow': 'none'
            });
        }
    );
    
    // Stat card hover - count animation
    $('.stat-card').each(function() {
        var card = $(this);
        var animated = false;
        
        $(window).on('scroll load', function() {
            if (!animated && isInViewport(card)) {
                animated = true;
                animateNumber(card.find('.stat-number'));
            }
        });
    });
    
    // Story card hover
    $('.story-card').hover(
        function() {
            $(this).find('.read-story').css('color', '#ffffff');
        },
        function() {
            $(this).find('.read-story').css('color', '#e53935');
        }
    );
}

// Check if element is in viewport (for stat animation)
function isInViewport(element) {
    var elementTop = $(element).offset().top;
    var elementBottom = elementTop + $(element).outerHeight();
    var viewportTop = $(window).scrollTop();
    var viewportBottom = viewportTop + $(window).height();
    
    return elementBottom > viewportTop && elementTop < viewportBottom;
}

// Animate number counting
function animateNumber(element) {
    var text = element.text();
    var hasPlus = text.includes('+');
    var hasPercent = text.includes('%');
    var number = parseFloat(text.replace(/[^\d.]/g, ''));
    var decimals = text.includes('.') ? 1 : 0;
    var duration = 2000;
    var startTime = null;
    
    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        var progress = Math.min((currentTime - startTime) / duration, 1);
        var currentNumber = (number * progress).toFixed(decimals);
        
        var displayText = currentNumber;
        if (hasPlus) displayText += '+';
        if (hasPercent) displayText += '%';
        
        element.text(displayText);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

// Load more reviews
function initLoadMoreReviews() {
    var additionalReviews = [
        {
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop',
            name: 'Sangay Dorji',
            vehicle: 'KIA Carnival',
            rating: '5.0',
            stars: 5,
            text: 'Excellent purchase experience. The Carnival is perfect for our business needs. Spacious and comfortable for long journeys.',
            date: 'October 30, 2024'
        },
        {
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop',
            name: 'Dawa Pema',
            vehicle: 'KIA EV9',
            rating: '5.0',
            stars: 5,
            text: 'The future of driving is here! The EV9 is amazing with its range and features. KIA Bhutan made the transition to electric seamless.',
            date: 'October 25, 2024'
        },
        {
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop',
            name: 'Jigme Tshering',
            vehicle: 'KIA Sportage',
            rating: '4.5',
            stars: 4.5,
            text: 'Great SUV with premium features. The staff was very helpful in explaining all the technology. Highly recommend!',
            date: 'October 18, 2024'
        }
    ];
    
    var loadCount = 0;
    
    $('#loadMoreReviews').on('click', function() {
        var button = $(this);
        var originalText = button.text();
        
        button.text('Loading...').prop('disabled', true);
        
        setTimeout(function() {
            additionalReviews.forEach(function(review) {
                var reviewHtml = createReviewCard(review);
                $('#reviewsGrid').append(reviewHtml);
            });
            
            loadCount++;
            
            // Re-initialize animations for new cards
            initFadeInAnimations();
            initCardHoverEffects();
            
            if (loadCount >= 2) {
                button.text('No More Reviews').prop('disabled', true);
            } else {
                button.text(originalText).prop('disabled', false);
            }
        }, 1000);
    });
}

// Create review card HTML
function createReviewCard(review) {
    var starsHtml = '';
    for (var i = 0; i < Math.floor(review.stars); i++) {
        starsHtml += '<i class="bi bi-star-fill"></i>';
    }
    if (review.stars % 1 !== 0) {
        starsHtml += '<i class="bi bi-star-half"></i>';
    }
    
    return '<div class="col-lg-4 col-md-6">' +
        '<div class="review-card fade-in">' +
            '<div class="review-header">' +
                '<img src="' + review.image + '" alt="' + review.name + '">' +
                '<div class="reviewer-info">' +
                    '<h4>' + review.name + '</h4>' +
                    '<p>' + review.vehicle + '</p>' +
                '</div>' +
                '<div class="review-rating">' +
                    '<span class="rating-number">' + review.rating + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="star-rating">' + starsHtml + '</div>' +
            '<p class="review-text">' + review.text + '</p>' +
            '<span class="review-date">' + review.date + '</span>' +
        '</div>' +
    '</div>';
}

// Video card interactions
function initVideoCards() {
    $('.video-card').on('click', function() {
        // In a real implementation, this would open a video modal
        alert('Video playback would start here. This is a placeholder for the video player functionality.');
    });
    
    // Play button animation
    $('.video-card').hover(
        function() {
            $(this).find('.play-button').css({
                'transform': 'translate(-50%, -50%) scale(1.1)',
                'box-shadow': '0 10px 30px rgba(229, 57, 53, 0.4)'
            });
        },
        function() {
            $(this).find('.play-button').css({
                'transform': 'translate(-50%, -50%) scale(1)',
                'box-shadow': 'none'
            });
        }
    );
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
