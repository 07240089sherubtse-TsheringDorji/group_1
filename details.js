
// Wait for the document to be fully loaded
$(document).ready(function() {
    
    /* IMAGE GALLERY FUNCTIONALITY
       Handles thumbnail clicking and main image switching */
    
    // Variable to store the main image element
    var mainImage = $('#mainImage');
    
    // Click handler for thumbnail images
    $('.thumbnail').on('click', function() {
        // Get the large image URL from data attribute
        var newImageSrc = $(this).data('image');
        
        // Remove active class from all thumbnails
        $('.thumbnail').removeClass('active');
        
        // Add active class to clicked thumbnail
        $(this).addClass('active');
        
        // Fade out the main image
        mainImage.fadeOut(200, function() {
            // Change the image source
            mainImage.attr('src', newImageSrc);
            
            // Fade the image back in
            mainImage.fadeIn(200);
        });
    });

    /* IMAGE ZOOM MODAL FUNCTIONALITY
       Opens a modal with zoomed image */
    
    // Variables for modal elements
    var imageModal = $('#imageModal');
    var modalImage = $('#modalImage');
    var modalClose = $('#modalClose');
    var zoomBtn = $('#zoomBtn');
    
    // Open modal when zoom button is clicked
    zoomBtn.on('click', function() {
        // Get current main image source
        var currentImageSrc = mainImage.attr('src');
        
        // Set the modal image source
        modalImage.attr('src', currentImageSrc);
        
        // Show the modal
        imageModal.addClass('active');
        
        // Prevent body scrolling
        $('body').css('overflow', 'hidden');
    });
    
    // Close modal when close button is clicked
    modalClose.on('click', function() {
        closeModal();
    });
    
    // Close modal when clicking on overlay
    $('.modal-overlay').on('click', function() {
        closeModal();
    });
    
    // Close modal when pressing Escape key
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Function to close the modal
    function closeModal() {
        imageModal.removeClass('active');
        $('body').css('overflow', 'auto');
    }
    
    // Open modal when clicking on gallery items
    $('.gallery-item').on('click', function() {
        var imageSrc = $(this).find('img').attr('src');
        // Convert to larger image URL
        var largeSrc = imageSrc.replace('w=400&h=300', 'w=1200&h=800');
        
        modalImage.attr('src', largeSrc);
        imageModal.addClass('active');
        $('body').css('overflow', 'hidden');
    });

    /* GALLERY FILTER FUNCTIONALITY
       Filters gallery images by category */
    
    // Filter button click handler
    $('.filter-btn').on('click', function() {
        // Get the filter value
        var filterValue = $(this).data('filter');
        
        // Remove active class from all filter buttons
        $('.filter-btn').removeClass('active');
        
        // Add active class to clicked button
        $(this).addClass('active');
        
        // Filter the gallery items
        if (filterValue === 'all') {
            // Show all items with animation
            $('.gallery-item').fadeIn(300).removeClass('hidden');
        } else {
            // Hide all items first
            $('.gallery-item').fadeOut(200).addClass('hidden');
            
            // Show items matching the filter
            setTimeout(function() {
                $('.gallery-item.' + filterValue).fadeIn(300).removeClass('hidden');
            }, 200);
        }
    });

    /* TABS FUNCTIONALITY
       Bootstrap handles most tab functionality,
       but we add smooth scrolling to active tab */
    
    // When a tab is shown, scroll to make it visible
    $('button[data-bs-toggle="tab"]').on('shown.bs.tab', function(e) {
        // Smooth scroll to tab content on mobile
        if ($(window).width() < 768) {
            $('html, body').animate({
                scrollTop: $('.spec-tab-content').offset().top - 100
            }, 300);
        }
    });

    /* SCROLL ANIMATIONS
       Fade in elements as they come into view */
    
    // Function to check if element is in viewport
    function isInViewport(element) {
        var elementTop = $(element).offset().top;
        var elementBottom = elementTop + $(element).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        
        return elementBottom > viewportTop && elementTop < viewportBottom;
    }
    
    // Elements to animate on scroll
    var animatedElements = $('.spec-card, .feature-card-detail, .safety-item, .safety-card, .finance-highlight-item');
    
    // Add initial hidden class
    animatedElements.css({
        'opacity': '0',
        'transform': 'translateY(30px)'
    });
    
    // Function to animate elements in viewport
    function animateOnScroll() {
        animatedElements.each(function() {
            if (isInViewport(this)) {
                $(this).css({
                    'opacity': '1',
                    'transform': 'translateY(0)',
                    'transition': 'all 0.6s ease'
                });
            }
        });
    }
    
    // Run animation check on scroll
    $(window).on('scroll', function() {
        animateOnScroll();
    });
    
    // Run animation check on page load
    animateOnScroll();

    /* BACK TO TOP BUTTON FUNCTIONALITY */
    
    // Variable for the back to top button
    var backToTopBtn = $('#backToTop');
    
    // Show/hide button based on scroll position
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 300) {
            backToTopBtn.addClass('visible');
        } else {
            backToTopBtn.removeClass('visible');
        }
    });
    
    // Smooth scroll to top when button is clicked
    backToTopBtn.on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 600);
    });

    /* NAVBAR SCROLL EFFECT
       Adds background to navbar on scroll */
    
    $(window).on('scroll', function() {
        var navbar = $('.main-navbar');
        
        if ($(this).scrollTop() > 50) {
            navbar.css({
                'background-color': '#000000',
                'box-shadow': '0 2px 20px rgba(0, 0, 0, 0.3)'
            });
        } else {
            navbar.css({
                'background-color': '#000000',
                'box-shadow': 'none'
            });
        }
    });

    /* THUMBNAIL HOVER EFFECT
       Scale effect on thumbnail hover */
    
    $('.thumbnail').hover(
        function() {
            // Mouse enter - scale up
            $(this).find('img').css({
                'transform': 'scale(1.1)',
                'transition': 'transform 0.3s ease'
            });
        },
        function() {
            // Mouse leave - scale back
            $(this).find('img').css({
                'transform': 'scale(1)'
            });
        }
    );

    /* FEATURE CARDS HOVER EFFECT
       Adds interactive hover animation */
    
    $('.feature-card-detail').hover(
        function() {
            // Mouse enter
            $(this).find('.feature-icon-detail').css({
                'background-color': '#d9232d',
                'color': '#ffffff',
                'transition': 'all 0.3s ease'
            });
        },
        function() {
            // Mouse leave
            $(this).find('.feature-icon-detail').css({
                'background-color': 'rgba(217, 35, 45, 0.1)',
                'color': '#d9232d'
            });
        }
    );

    /* SMOOTH SCROLLING FOR ANCHOR LINKS */
    
    $('a[href^="#"]').on('click', function(e) {
        var target = $(this.getAttribute('href'));
        
        if (target.length) {
            e.preventDefault();
            
            $('html, body').animate({
                scrollTop: target.offset().top - 100
            }, 800);
        }
    });

    /* SPECIFICATION TABLE HOVER EFFECT */
    
    $('.spec-table tr').hover(
        function() {
            $(this).css({
                'background-color': 'rgba(217, 35, 45, 0.05)',
                'transition': 'background-color 0.3s ease'
            });
        },
        function() {
            $(this).css({
                'background-color': 'transparent'
            });
        }
    );

    /* IMAGE PRELOADING
       Preload images for smoother gallery experience */
    
    // Function to preload an image
    function preloadImage(url) {
        var img = new Image();
        img.src = url;
    }
    
    // Preload all thumbnail large images
    $('.thumbnail').each(function() {
        var imageUrl = $(this).data('image');
        preloadImage(imageUrl);
    });

    /* CONSOLE LOG FOR DEBUGGING
       Remove this in production */
    
    console.log('Vehicle Details page JavaScript loaded successfully!');
    
});
