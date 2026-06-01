/* SERVICES PAGE - JAVASCRIPT
   KIA Bhutan Website
   
   This file contains all JavaScript functionality
   specific to the Services page*/

// Wait for the document to be fully loaded
$(document).ready(function() {
    
    /* SERVICE CALCULATOR FUNCTIONALITY
       Calculates total cost based on selected services */
    
    // Calculate button click handler
    $('#calculateBtn').on('click', function() {
        // Get the vehicle model
        var vehicleModel = $('#vehicleModel').val();
        
        // Check if vehicle is selected
        if (!vehicleModel) {
            alert('Please select a vehicle model first.');
            return;
        }
        
        // Initialize total cost
        var totalCost = 0;
        
        // Get all checked services and add their values
        $('.service-checkboxes .form-check-input:checked').each(function() {
            totalCost += parseInt($(this).val());
        });
        
        // Check if any service is selected
        if (totalCost === 0) {
            alert('Please select at least one service.');
            return;
        }
        
        // Apply vehicle-specific multiplier (some vehicles cost more)
        var multiplier = 1;
        
        // Different multipliers for different vehicle models
        switch(vehicleModel) {
            case 'seltos':
                multiplier = 1;
                break;
            case 'sportage':
                multiplier = 1.1;
                break;
            case 'carnival':
                multiplier = 1.25;
                break;
            case 'sonet':
                multiplier = 0.95;
                break;
            case 'carens':
                multiplier = 1.15;
                break;
            default:
                multiplier = 1;
        }
        
        // Calculate final cost
        var finalCost = Math.round(totalCost * multiplier);
        
        // Format the cost with commas
        var formattedCost = 'Nu. ' + finalCost.toLocaleString();
        
        // Display the result
        $('#totalCost').text(formattedCost);
        
        // Show the result section with animation
        $('#calculatorResult').slideDown(400);
        
        // Scroll to result
        $('html, body').animate({
            scrollTop: $('#calculatorResult').offset().top - 100
        }, 500);
    });
    
    // Reset result when inputs change
    $('.service-checkboxes .form-check-input, #vehicleModel').on('change', function() {
        $('#calculatorResult').slideUp(200);
    });

    /* FAQ ACCORDION CUSTOM ANIMATION
       Enhances Bootstrap accordion with smooth animations*/
    
    // Add smooth animation to accordion
    $('.accordion-button').on('click', function() {
        var accordionItem = $(this).closest('.accordion-item');
        
        // Add highlight effect
        accordionItem.css({
            'box-shadow': '0 5px 25px rgba(217, 35, 45, 0.15)',
            'transition': 'box-shadow 0.3s ease'
        });
        
        // Remove highlight after animation
        setTimeout(function() {
            accordionItem.css({
                'box-shadow': '0 3px 15px rgba(0, 0, 0, 0.05)'
            });
        }, 300);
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
    
    // Elements to animate
    var animatedElements = $('.service-card, .pricing-card, .timeline-item, .calculator-features .calc-feature');
    
    // Add initial hidden state
    animatedElements.css({
        'opacity': '0',
        'transform': 'translateY(30px)'
    });
    
    // Function to animate elements in viewport
    function animateOnScroll() {
        animatedElements.each(function(index) {
            if (isInViewport(this)) {
                var element = $(this);
                
                // Staggered animation delay
                setTimeout(function() {
                    element.css({
                        'opacity': '1',
                        'transform': 'translateY(0)',
                        'transition': 'all 0.6s ease'
                    });
                }, index * 100);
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

    /*  NAVBAR SCROLL EFFECT */
    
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

    /* SERVICE CARD HOVER EFFECTS */
    
    $('.service-card').hover(
        function() {
            // Mouse enter - scale icon
            $(this).find('.service-icon').css({
                'transform': 'scale(1.1)',
                'transition': 'transform 0.3s ease'
            });
        },
        function() {
            // Mouse leave - reset icon
            $(this).find('.service-icon').css({
                'transform': 'scale(1)'
            });
        }
    );

    /* PRICING CARD HOVER EFFECTS */
    
    $('.pricing-card').hover(
        function() {
            // Add glow effect on hover
            if (!$(this).hasClass('featured')) {
                $(this).css({
                    'border': '2px solid rgba(217, 35, 45, 0.3)'
                });
            }
        },
        function() {
            // Remove glow effect
            if (!$(this).hasClass('featured')) {
                $(this).css({
                    'border': 'none'
                });
            }
        }
    );

    /* TIMELINE ANIMATION
       Animates timeline items in sequence */
    
    function animateTimeline() {
        $('.timeline-item').each(function(index) {
            var item = $(this);
            
            if (isInViewport(item)) {
                setTimeout(function() {
                    item.find('.timeline-number').css({
                        'transform': 'scale(1)',
                        'opacity': '1',
                        'transition': 'all 0.5s ease'
                    });
                    
                    item.find('.timeline-content').css({
                        'opacity': '1',
                        'transform': 'translateY(0)',
                        'transition': 'all 0.5s ease 0.2s'
                    });
                }, index * 150);
            }
        });
    }
    
    // Initialize timeline items with hidden state
    $('.timeline-item .timeline-number').css({
        'transform': 'scale(0)',
        'opacity': '0'
    });
    
    $('.timeline-item .timeline-content').css({
        'opacity': '0',
        'transform': 'translateY(20px)'
    });
    
    // Run timeline animation on scroll
    $(window).on('scroll', function() {
        animateTimeline();
    });
    
    // Run timeline animation on page load
    animateTimeline();

    /* FORM INPUT FOCUS EFFECTS */
    
    $('.form-select, .form-control').on('focus', function() {
        $(this).parent().addClass('focused');
    }).on('blur', function() {
        $(this).parent().removeClass('focused');
    });

    /*  CHECKBOX ANIMATION */
    
    $('.form-check-input').on('change', function() {
        var label = $(this).next('.form-check-label');
        
        if ($(this).is(':checked')) {
            label.css({
                'color': '#d9232d',
                'font-weight': '600',
                'transition': 'all 0.3s ease'
            });
        } else {
            label.css({
                'color': '#444444',
                'font-weight': '400'
            });
        }
    });

    /* SMOOTH SCROLLING FOR ANCHOR LINKS*/
    
    $('a[href^="#"]').on('click', function(e) {
        var target = $(this.getAttribute('href'));
        
        if (target.length) {
            e.preventDefault();
            
            $('html, body').animate({
                scrollTop: target.offset().top - 100
            }, 800);
        }
    });

    /* COUNTER ANIMATION FOR PRICING */
    
    function animateCounter(element, target) {
        var current = 0;
        var increment = target / 50;
        var timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                element.text(target.toLocaleString());
                clearInterval(timer);
            } else {
                element.text(Math.floor(current).toLocaleString());
            }
        }, 20);
    }
    
    // Animate pricing amounts when in viewport
    var pricingAnimated = false;
    
    $(window).on('scroll', function() {
        if (!pricingAnimated && isInViewport($('.pricing-card').first())) {
            pricingAnimated = true;
            
            $('.amount').each(function() {
                var targetValue = parseInt($(this).text().replace(/,/g, ''));
                $(this).text('0');
                animateCounter($(this), targetValue);
            });
        }
    });

    /* CONSOLE LOG FOR DEBUGGING */
    
    console.log('Services page JavaScript loaded successfully!');
    
});
