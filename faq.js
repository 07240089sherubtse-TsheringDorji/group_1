
$(document).ready(function() {
    
    // Initialize animations
    initScrollAnimations();
    
    // Initialize navbar scroll effect
    initNavbarScroll();
    
    // Initialize FAQ search
    initFAQSearch();
    
    // Initialize category filtering
    initCategoryFilter();
    
    // Initialize suggestion tags
    initSuggestionTags();
    
    // Initialize accordion animations
    initAccordionAnimations();
    
});

/* Scroll Animations */
function initScrollAnimations() {
    // Add fade-in class to elements
    $('.faq-group, .support-card').addClass('fade-in');
    
    // Check visibility on scroll
    $(window).on('scroll', function() {
        checkVisibility();
    });
    
    // Initial check
    checkVisibility();
}

function checkVisibility() {
    $('.fade-in').each(function() {
        var elementTop = $(this).offset().top;
        var elementBottom = elementTop + $(this).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        
        if (elementBottom > viewportTop && elementTop < viewportBottom) {
            $(this).addClass('visible');
        }
    });
}

/* Navbar Scroll Effect */
function initNavbarScroll() {
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
}

/* FAQ Search Functionality */
function initFAQSearch() {
    var searchInput = $('#faqSearch');
    var searchBtn = $('#searchBtn');
    var faqItems = $('.faq-item');
    var faqGroups = $('.faq-group');
    var noResults = $('#noResults');
    var clearSearchBtn = $('#clearSearch');
    
    // Search on button click
    searchBtn.on('click', function() {
        performSearch(searchInput.val());
    });
    
    // Search on enter key
    searchInput.on('keypress', function(e) {
        if (e.which === 13) {
            performSearch(searchInput.val());
        }
    });
    
    // Live search on input
    searchInput.on('input', function() {
        var query = $(this).val();
        if (query.length >= 2) {
            performSearch(query);
        } else if (query.length === 0) {
            resetSearch();
        }
    });
    
    // Clear search
    clearSearchBtn.on('click', function() {
        searchInput.val('');
        resetSearch();
    });
    
    function performSearch(query) {
        if (!query || query.trim() === '') {
            resetSearch();
            return;
        }
        
        query = query.toLowerCase().trim();
        var foundCount = 0;
        
        // Reset category tabs
        $('.category-tab').removeClass('active');
        $('.category-tab[data-category="all"]').addClass('active');
        
        // Search through FAQ items
        faqItems.each(function() {
            var item = $(this);
            var questionText = item.find('.accordion-button').text().toLowerCase();
            var answerText = item.find('.accordion-body').text().toLowerCase();
            var keywords = item.data('keywords') ? item.data('keywords').toLowerCase() : '';
            
            // Check if query matches question, answer, or keywords
            if (questionText.indexOf(query) > -1 || 
                answerText.indexOf(query) > -1 || 
                keywords.indexOf(query) > -1) {
                item.removeClass('hidden');
                item.addClass('highlight');
                foundCount++;
                
                // Expand matching item
                setTimeout(function() {
                    item.removeClass('highlight');
                }, 2000);
            } else {
                item.addClass('hidden');
            }
        });
        
        // Show/hide groups based on visible items
        faqGroups.each(function() {
            var group = $(this);
            var visibleItems = group.find('.faq-item:not(.hidden)');
            
            if (visibleItems.length === 0) {
                group.addClass('hidden');
            } else {
                group.removeClass('hidden');
            }
        });
        
        // Show no results message if needed
        if (foundCount === 0) {
            noResults.fadeIn(300);
            $('#faqContainer').hide();
        } else {
            noResults.hide();
            $('#faqContainer').show();
        }
        
        // Scroll to results
        $('html, body').animate({
            scrollTop: $('.faq-section').offset().top - 100
        }, 500);
    }
    
    function resetSearch() {
        faqItems.removeClass('hidden highlight');
        faqGroups.removeClass('hidden');
        noResults.hide();
        $('#faqContainer').show();
    }
}

/* Category Filtering */
function initCategoryFilter() {
    var categoryTabs = $('.category-tab');
    var faqGroups = $('.faq-group');
    var faqItems = $('.faq-item');
    
    categoryTabs.on('click', function() {
        var tab = $(this);
        var category = tab.data('category');
        
        // Update active tab
        categoryTabs.removeClass('active');
        tab.addClass('active');
        
        // Clear search
        $('#faqSearch').val('');
        $('#noResults').hide();
        $('#faqContainer').show();
        
        // Filter by category
        if (category === 'all') {
            faqGroups.removeClass('hidden');
            faqItems.removeClass('hidden');
        } else {
            faqGroups.each(function() {
                var group = $(this);
                if (group.data('category') === category) {
                    group.removeClass('hidden');
                    group.find('.faq-item').removeClass('hidden');
                } else {
                    group.addClass('hidden');
                }
            });
        }
        
        // Animate transition
        faqGroups.not('.hidden').css('opacity', 0).animate({
            opacity: 1
        }, 400);
        
        // Scroll to FAQ section
        $('html, body').animate({
            scrollTop: $('.faq-section').offset().top - 100
        }, 500);
    });
}

/* Suggestion Tags */
function initSuggestionTags() {
    $('.suggestion-tag').on('click', function(e) {
        e.preventDefault();
        var searchTerm = $(this).data('search');
        
        // Set search input value
        $('#faqSearch').val(searchTerm);
        
        // Trigger search
        $('#searchBtn').trigger('click');
    });
}

/* Accordion Animations */
function initAccordionAnimations() {
    // Add smooth animation to accordion
    $('.accordion-button').on('click', function() {
        var button = $(this);
        var item = button.closest('.accordion-item');
        
        // Add animation class
        item.addClass('expanding');
        
        setTimeout(function() {
            item.removeClass('expanding');
        }, 400);
    });
    
    // Hover effects
    $('.accordion-item').hover(
        function() {
            $(this).css('transform', 'translateX(5px)');
        },
        function() {
            $(this).css('transform', 'translateX(0)');
        }
    );
    
    // Collapse all when clicking on a new accordion in different group
    $('.accordion-button').on('click', function() {
        var currentAccordion = $(this).closest('.accordion');
        
        // Close other accordions
        $('.accordion').not(currentAccordion).find('.accordion-collapse').collapse('hide');
    });
}

/* Utility Functions */

// Smooth scroll to element
function scrollToElement(selector, offset) {
    offset = offset || 0;
    $('html, body').animate({
        scrollTop: $(selector).offset().top - offset
    }, 800);
}

// Debounce function for performance
function debounce(func, wait) {
    var timeout;
    return function executedFunction() {
        var context = this;
        var args = arguments;
        var later = function() {
            timeout = null;
            func.apply(context, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/* URL Hash Support */
$(document).ready(function() {
    // Check for hash in URL to open specific FAQ
    var hash = window.location.hash;
    if (hash && $(hash).length) {
        setTimeout(function() {
            // Open the accordion
            $(hash).collapse('show');
            
            // Scroll to the item
            scrollToElement(hash, 150);
            
            // Highlight the item
            $(hash).closest('.accordion-item').addClass('highlight');
            setTimeout(function() {
                $(hash).closest('.accordion-item').removeClass('highlight');
            }, 3000);
        }, 500);
    }
});
