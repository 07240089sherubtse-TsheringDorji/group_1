
// Wait for document ready
$(document).ready(function() {
    
    // Initialize all functions
    initNavbarScroll();
    initNewsFilter();
    initFadeInAnimations();
    initCardHoverEffects();
    initNewsletterForm();
    initLoadMoreNews();
    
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

// News filtering system
function initNewsFilter() {
    var filterButtons = $('#filterButtons .filter-btn');
    var newsItems = $('#newsGrid .news-item');
    
    filterButtons.on('click', function() {
        var filter = $(this).data('filter');
        
        // Update active button
        filterButtons.removeClass('active');
        $(this).addClass('active');
        
        // Filter news items
        if (filter === 'all') {
            newsItems.fadeIn(400);
        } else {
            newsItems.each(function() {
                var category = $(this).data('category');
                if (category === filter) {
                    $(this).fadeIn(400);
                } else {
                    $(this).fadeOut(400);
                }
            });
        }
    });
}

// Fade-in animations on scroll
function initFadeInAnimations() {
    // Add fade-in class to elements
    $('.news-card, .event-card, .featured-card, .side-news-item').addClass('fade-in');
    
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
                }, index * 100);
            }
        });
    }
    
    // Run on scroll and load
    $(window).on('scroll load', animateElements);
    animateElements();
}

// Card hover effects
function initCardHoverEffects() {
    // News card hover
    $('.news-card').hover(
        function() {
            $(this).find('.news-image img').css('transform', 'scale(1.1)');
            $(this).find('.read-more').css('color', '#ffffff');
        },
        function() {
            $(this).find('.news-image img').css('transform', 'scale(1)');
            $(this).find('.read-more').css('color', '#e53935');
        }
    );
    
    // Event card hover
    $('.event-card').hover(
        function() {
            $(this).find('.event-date-badge').css({
                'transform': 'scale(1.1)',
                'box-shadow': '0 10px 25px rgba(229, 57, 53, 0.4)'
            });
        },
        function() {
            $(this).find('.event-date-badge').css({
                'transform': 'scale(1)',
                'box-shadow': 'none'
            });
        }
    );
    
    // Side news item hover
    $('.side-news-item').hover(
        function() {
            $(this).find('h4').css('color', '#e53935');
        },
        function() {
            $(this).find('h4').css('color', '#ffffff');
        }
    );
}

// Newsletter form handling
function initNewsletterForm() {
    $('#newsletterForm').on('submit', function(e) {
        e.preventDefault();
        
        var email = $(this).find('input[type="email"]').val();
        var button = $(this).find('button');
        var originalText = button.text();
        
        // Validate email
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Show loading state
        button.text('Subscribing...').prop('disabled', true);
        
        // Simulate form submission
        setTimeout(function() {
            button.text('Subscribed!').css('background-color', '#4caf50');
            
            setTimeout(function() {
                button.text(originalText).prop('disabled', false).css('background-color', '');
                $('#newsletterForm')[0].reset();
            }, 2000);
        }, 1500);
    });
}

// Email validation
function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Load more news
function initLoadMoreNews() {
    var additionalNews = [
        {
            category: 'technology',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
            tag: 'Technology',
            date: 'Nov 15, 2024',
            readTime: '4 min read',
            title: 'KIA Connected Services: Stay Connected',
            excerpt: 'Explore the advanced connectivity features that keep you in touch with your vehicle anytime, anywhere.'
        },
        {
            category: 'event',
            image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=280&fit=crop',
            tag: 'Event',
            date: 'Nov 10, 2024',
            readTime: '3 min read',
            title: 'Community Drive: KIA Owners Meet',
            excerpt: 'Join fellow KIA enthusiasts for an unforgettable road trip experience through the beautiful valleys of Bhutan.'
        },
        {
            category: 'award',
            image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=280&fit=crop',
            tag: 'Award',
            date: 'Nov 5, 2024',
            readTime: '5 min read',
            title: 'KIA Receives Top Safety Rating',
            excerpt: 'Multiple KIA models achieve highest safety ratings, reinforcing our commitment to protecting families.'
        }
    ];
    
    var loadCount = 0;
    
    $('#loadMoreNews').on('click', function() {
        var button = $(this);
        var originalText = button.text();
        
        button.text('Loading...').prop('disabled', true);
        
        setTimeout(function() {
            if (loadCount < additionalNews.length) {
                // Add each additional news item
                additionalNews.forEach(function(news, index) {
                    if (loadCount + index < additionalNews.length) {
                        var newsHtml = createNewsCard(additionalNews[loadCount + index]);
                        $('#newsGrid').append(newsHtml);
                    }
                });
                
                loadCount += additionalNews.length;
                
                // Re-initialize animations for new cards
                initFadeInAnimations();
                initCardHoverEffects();
                initNewsFilter();
            }
            
            if (loadCount >= additionalNews.length) {
                button.text('No More News').prop('disabled', true);
            } else {
                button.text(originalText).prop('disabled', false);
            }
        }, 1000);
    });
}

// Create news card HTML
function createNewsCard(news) {
    return '<div class="col-lg-4 col-md-6 news-item fade-in" data-category="' + news.category + '">' +
        '<div class="news-card">' +
            '<div class="news-image">' +
                '<img src="' + news.image + '" alt="' + news.title + '">' +
                '<span class="category-tag">' + news.tag + '</span>' +
            '</div>' +
            '<div class="news-content">' +
                '<div class="news-meta">' +
                    '<span class="news-date"><i class="bi bi-calendar3"></i> ' + news.date + '</span>' +
                    '<span class="news-read"><i class="bi bi-clock"></i> ' + news.readTime + '</span>' +
                '</div>' +
                '<h3 class="news-title">' + news.title + '</h3>' +
                '<p class="news-excerpt">' + news.excerpt + '</p>' +
                '<a href="#" class="read-more">Read More <i class="bi bi-arrow-right"></i></a>' +
            '</div>' +
        '</div>' +
    '</div>';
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
