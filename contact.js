
// Wait for document ready
$(document).ready(function() {
    
    // Initialize all functions
    initNavbarScroll();
    initFormValidation();
    initInputAnimations();
    initFadeInAnimations();
    initCardHoverEffects();
    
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

// Form validation
function initFormValidation() {
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Get form values
        var firstName = $('#firstName').val().trim();
        var lastName = $('#lastName').val().trim();
        var email = $('#email').val().trim();
        var phone = $('#phone').val().trim();
        var subject = $('#subject').val();
        var message = $('#message').val().trim();
        
        var isValid = true;
        
        // Validate first name
        if (firstName === '') {
            showError('firstNameError', 'Please enter your first name');
            isValid = false;
        } else if (firstName.length < 2) {
            showError('firstNameError', 'First name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate last name
        if (lastName === '') {
            showError('lastNameError', 'Please enter your last name');
            isValid = false;
        } else if (lastName.length < 2) {
            showError('lastNameError', 'Last name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        if (email === '') {
            showError('emailError', 'Please enter your email address');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone
        if (phone === '') {
            showError('phoneError', 'Please enter your phone number');
            isValid = false;
        } else if (!isValidPhone(phone)) {
            showError('phoneError', 'Please enter a valid phone number');
            isValid = false;
        }
        
        // Validate subject
        if (subject === '') {
            showError('subjectError', 'Please select a subject');
            isValid = false;
        }
        
        // Validate message
        if (message === '') {
            showError('messageError', 'Please enter your message');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        // If valid, submit form
        if (isValid) {
            submitForm();
        }
    });
}

// Show error message
function showError(elementId, message) {
    $('#' + elementId).text(message);
    $('#' + elementId).prev('.form-control').css('border-color', '#ff5252');
}

// Clear all errors
function clearErrors() {
    $('.error-message').text('');
    $('.form-control').css('border-color', '#333333');
}

// Validate email format
function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone format
function isValidPhone(phone) {
    var phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
    return phoneRegex.test(phone);
}

// Submit form
function submitForm() {
    var button = $('#contactForm button[type="submit"]');
    var btnText = button.find('.btn-text');
    var btnLoading = button.find('.btn-loading');
    
    // Show loading state
    btnText.hide();
    btnLoading.show();
    button.prop('disabled', true);
    
    // Simulate form submission
    setTimeout(function() {
        // Hide loading state
        btnText.show();
        btnLoading.hide();
        button.prop('disabled', false);
        
        // Reset form
        $('#contactForm')[0].reset();
        
        // Show success modal
        var successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();
    }, 2000);
}

// Input focus animations
function initInputAnimations() {
    $('.contact-form .form-control').on('focus', function() {
        $(this).parent('.form-group').find('label').css('color', '#e53935');
    });
    
    $('.contact-form .form-control').on('blur', function() {
        $(this).parent('.form-group').find('label').css('color', '#ffffff');
    });
    
    // Smooth transition for form controls
    $('.contact-form .form-control').on('focus', function() {
        $(this).css({
            'transform': 'translateY(-2px)',
            'box-shadow': '0 5px 20px rgba(229, 57, 53, 0.15)'
        });
    });
    
    $('.contact-form .form-control').on('blur', function() {
        $(this).css({
            'transform': 'translateY(0)',
            'box-shadow': 'none'
        });
    });
}

// Fade-in animations on scroll
function initFadeInAnimations() {
    // Add fade-in class to elements
    $('.contact-info-card, .dealership-card, .form-wrapper, .map-wrapper').addClass('fade-in');
    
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
    // Contact info card hover
    $('.contact-info-card').hover(
        function() {
            $(this).find('.card-icon').css({
                'background-color': '#e53935',
                'transform': 'scale(1.1)'
            });
            $(this).find('.card-icon i').css('color', '#ffffff');
        },
        function() {
            $(this).find('.card-icon').css({
                'background-color': 'rgba(229, 57, 53, 0.1)',
                'transform': 'scale(1)'
            });
            $(this).find('.card-icon i').css('color', '#e53935');
        }
    );
    
    // Dealership card hover
    $('.dealership-card').hover(
        function() {
            $(this).find('.dealership-header').css('background-color', '#c62828');
        },
        function() {
            $(this).find('.dealership-header').css('background-color', '#e53935');
        }
    );
    
    // Social icon hover sound effect (visual only)
    $('.social-icon').hover(
        function() {
            $(this).find('i').css('transform', 'scale(1.2)');
        },
        function() {
            $(this).find('i').css('transform', 'scale(1)');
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
