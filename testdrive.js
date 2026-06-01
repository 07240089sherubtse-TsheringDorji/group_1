// DOCUMENT READY - Initialize all functions

$(document).ready(function() {
    // Initialize all components when page loads
    initNavbarScroll();
    initMobileMenu();
    initBackToTop();
    initScrollAnimations();
    initDatePicker();
    initTimeSlots();
    initFormValidation();
    initFormInteractions();
});


// NAVBAR SCROLL EFFECT
function initNavbarScroll() {
    // Add background to navbar when scrolling
    $(window).scroll(function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
}

// MOBILE MENU FUNCTIONALITY
function initMobileMenu() {
    // Close mobile menu when clicking a link
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });
}

// BACK TO TOP BUTTON
function initBackToTop() {
    // Create back to top button
    var backToTopBtn = $('<button>', {
        id: 'backToTop',
        html: '<i class="fas fa-chevron-up"></i>',
        title: 'Back to Top'
    });
    $('body').append(backToTopBtn);

    // Show/hide button based on scroll position
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#backToTop').addClass('visible');
        } else {
            $('#backToTop').removeClass('visible');
        }
    });

    // Scroll to top when clicked
    $('#backToTop').on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 600);
    });
}

// SCROLL ANIMATIONS
function initScrollAnimations() {
    // Add fade-in class to elements
    $('.booking-form-card, .why-book-card, .process-step').addClass('fade-in-element');

    // Function to check if element is in viewport
    function isInViewport(element) {
        var elementTop = $(element).offset().top;
        var elementBottom = elementTop + $(element).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        return elementBottom > viewportTop && elementTop < viewportBottom - 100;
    }

    // Check elements on scroll
    function checkAnimations() {
        $('.fade-in-element').each(function() {
            if (isInViewport(this)) {
                $(this).addClass('visible');
            }
        });
    }

    // Initial check and scroll event
    checkAnimations();
    $(window).scroll(function() {
        checkAnimations();
    });
}

// DATE PICKER FUNCTIONALITY
function initDatePicker() {
    // Set minimum date to today
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var yyyy = today.getFullYear();
    var minDate = yyyy + '-' + mm + '-' + dd;

    // Set maximum date to 30 days from now
    var maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    var maxDd = String(maxDate.getDate()).padStart(2, '0');
    var maxMm = String(maxDate.getMonth() + 1).padStart(2, '0');
    var maxYyyy = maxDate.getFullYear();
    var maxDateStr = maxYyyy + '-' + maxMm + '-' + maxDd;

    // Apply to date input
    $('#preferredDate').attr('min', minDate);
    $('#preferredDate').attr('max', maxDateStr);

    // Handle date change
    $('#preferredDate').on('change', function() {
        var selectedDate = new Date($(this).val());
        var dayOfWeek = selectedDate.getDay();

        // Check if Sunday (0)
        if (dayOfWeek === 0) {
            alert('Sorry, we are closed on Sundays. Please select another date.');
            $(this).val('');
        }
    });
}

// TIME SLOT SELECTION
function initTimeSlots() {
    // Handle time slot selection
    $('.time-slot').on('click', function() {
        // Remove active class from all slots
        $('.time-slot').removeClass('active');
        // Add active class to clicked slot
        $(this).addClass('active');
        // Update hidden input with selected time
        var selectedTime = $(this).data('time');
        $('#selectedTime').val(selectedTime);
    });
}

// FORM VALIDATION
function initFormValidation() {
    // Form validation on submit
    $('#testDriveForm').on('submit', function(e) {
        e.preventDefault();

        // Reset previous errors
        $('.is-invalid').removeClass('is-invalid');
        $('.error-message').remove();

        // Validate fields
        var isValid = true;

        // Full Name validation
        var fullName = $('#fullName').val().trim();
        if (fullName === '' || fullName.length < 2) {
            showError('#fullName', 'Please enter your full name');
            isValid = false;
        }

        // Email validation
        var email = $('#email').val().trim();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('#email', 'Please enter a valid email address');
            isValid = false;
        }

        // Phone validation
        var phone = $('#phone').val().trim();
        var phoneRegex = /^[0-9]{8,15}$/;
        if (!phoneRegex.test(phone)) {
            showError('#phone', 'Please enter a valid phone number');
            isValid = false;
        }

        // Vehicle selection validation
        var vehicle = $('#vehicleSelect').val();
        if (!vehicle) {
            showError('#vehicleSelect', 'Please select a vehicle');
            isValid = false;
        }

        // Date validation
        var date = $('#preferredDate').val();
        if (!date) {
            showError('#preferredDate', 'Please select a date');
            isValid = false;
        }

        // Time slot validation
        var time = $('#selectedTime').val();
        if (!time) {
            $('.time-slots-container').append('<div class="error-message text-danger mt-2">Please select a time slot</div>');
            isValid = false;
        }

        // Terms validation
        if (!$('#terms').is(':checked')) {
            showError('#terms', 'Please accept the terms and conditions');
            isValid = false;
        }

        // If valid, show confirmation modal
        if (isValid) {
            showConfirmationModal();
        }
    });

    // Function to show error message
    function showError(selector, message) {
        $(selector).addClass('is-invalid');
        $(selector).after('<div class="error-message invalid-feedback d-block">' + message + '</div>');
    }
}

// FORM INTERACTIONS
function initFormInteractions() {
    // Input focus animations
    $('.form-control, .form-select').on('focus', function() {
        $(this).parent().addClass('focused');
    }).on('blur', function() {
        $(this).parent().removeClass('focused');
    });

    // Character counter for message field
    $('#additionalNotes').on('input', function() {
        var charCount = $(this).val().length;
        var maxChars = 500;
        var remaining = maxChars - charCount;

        if ($('#charCounter').length === 0) {
            $(this).after('<small id="charCounter" class="text-muted">' + remaining + ' characters remaining</small>');
        } else {
            $('#charCounter').text(remaining + ' characters remaining');
        }

        if (remaining < 50) {
            $('#charCounter').removeClass('text-muted').addClass('text-warning');
        } else {
            $('#charCounter').removeClass('text-warning').addClass('text-muted');
        }
    });

    // Phone input - numbers only
    $('#phone').on('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
}

// CONFIRMATION MODAL
function showConfirmationModal() {
    // Get form values
    var fullName = $('#fullName').val();
    var email = $('#email').val();
    var phone = $('#phone').val();
    var vehicle = $('#vehicleSelect option:selected').text();
    var date = $('#preferredDate').val();
    var time = $('#selectedTime').val();

    // Format date
    var formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Update modal content
    $('#confirmName').text(fullName);
    $('#confirmEmail').text(email);
    $('#confirmPhone').text(phone);
    $('#confirmVehicle').text(vehicle);
    $('#confirmDate').text(formattedDate);
    $('#confirmTime').text(time);

    // Generate booking reference
    var bookingRef = 'KIA-TD-' + Date.now().toString().slice(-8);
    $('#bookingReference').text(bookingRef);

    // Show confirmation modal
    var confirmModal = new bootstrap.Modal(document.getElementById('confirmationModal'));
    confirmModal.show();
}
// CONFIRM BOOKING
function confirmBooking() {
    // Hide confirmation modal
    var confirmModal = bootstrap.Modal.getInstance(document.getElementById('confirmationModal'));
    confirmModal.hide();

    // Show success modal
    var successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();

    // Reset form
    $('#testDriveForm')[0].reset();
    $('.time-slot').removeClass('active');
    $('#selectedTime').val('');
}
// VEHICLE PREVIEW
$(document).ready(function() {
    // Show vehicle preview when selected
    $('#vehicleSelect').on('change', function() {
        var selectedVehicle = $(this).val();
        
        // Vehicle images (placeholders)
        var vehicleImages = {
            'seltos': 'https://placehold.co/400x250/1a1a1a/ffffff?text=KIA+Seltos',
            'sonet': 'https://placehold.co/400x250/1a1a1a/ffffff?text=KIA+Sonet',
            'carnival': 'https://placehold.co/400x250/1a1a1a/ffffff?text=KIA+Carnival',
            'sportage': 'https://placehold.co/400x250/1a1a1a/ffffff?text=KIA+Sportage',
            'ev6': 'https://placehold.co/400x250/1a1a1a/ffffff?text=KIA+EV6',
            'ev9': 'https://placehold.co/400x250/1a1a1a/ffffff?text=KIA+EV9'
        };

        if (selectedVehicle && vehicleImages[selectedVehicle]) {
            $('#vehiclePreview').html('<img src="' + vehicleImages[selectedVehicle] + '" alt="' + selectedVehicle + '" class="img-fluid rounded">');
            $('#vehiclePreview').fadeIn();
        } else {
            $('#vehiclePreview').fadeOut();
        }
    });
});

// DEALERSHIP SELECTION
$(document).ready(function() {
    // Handle dealership selection
    $('.dealership-option').on('click', function() {
        $('.dealership-option').removeClass('selected');
        $(this).addClass('selected');
        $('#selectedDealership').val($(this).data('dealership'));
    });
});
