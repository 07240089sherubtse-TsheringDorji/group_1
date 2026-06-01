// DOCUMENT READY - Initialize all functions

$(document).ready(function() {
    // Initialize all components when page loads
    initNavbarScroll();
    initMobileMenu();
    initBackToTop();
    initScrollAnimations();
    initEMICalculator();
    initRangeSliders();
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
    $('.benefit-card, .calculator-card, .plan-card, .bank-card, .accordion-item').addClass('fade-in-element');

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

// RANGE SLIDER INITIALIZATION
function initRangeSliders() {
    // Loan Amount Slider
    $('#loanAmountRange').on('input', function() {
        var value = parseInt($(this).val());
        var formattedValue = formatCurrency(value);
        $('#loanAmount').val(formattedValue);
    });

    // Interest Rate Slider
    $('#interestRateRange').on('input', function() {
        var value = parseFloat($(this).val());
        $('#interestRate').val(value + '%');
    });

    // Loan Tenure Slider
    $('#loanTenureRange').on('input', function() {
        var value = parseInt($(this).val());
        $('#loanTenure').val(value + ' months');
    });
}
// FORMAT CURRENCY HELPER
function formatCurrency(amount) {
    // Convert number to Indian/Bhutanese number format
    var x = amount.toString();
    var lastThree = x.substring(x.length - 3);
    var otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers !== '') {
        lastThree = ',' + lastThree;
    }
    var result = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
    return result;
}

// EMI CALCULATOR

function initEMICalculator() {
    // Calculate EMI when button is clicked
    $('#calculateBtn').on('click', function() {
        calculateEMI();
    });

    // Also calculate on Enter key press
    $('#emiCalculatorForm input').on('keypress', function(e) {
        if (e.which === 13) {
            e.preventDefault();
            calculateEMI();
        }
    });
}

function calculateEMI() {
    // Get values from sliders
    var principal = parseInt($('#loanAmountRange').val());
    var annualRate = parseFloat($('#interestRateRange').val());
    var tenure = parseInt($('#loanTenureRange').val());

    // Calculate monthly interest rate
    var monthlyRate = annualRate / 12 / 100;

    // EMI Formula: EMI = P * r * (1+r)^n / ((1+r)^n - 1)
    // Where P = Principal, r = monthly interest rate, n = number of months
    var emi;
    
    if (monthlyRate === 0) {
        // If interest rate is 0, simple division
        emi = principal / tenure;
    } else {
        // Standard EMI calculation
        var onePlusR = 1 + monthlyRate;
        var power = Math.pow(onePlusR, tenure);
        emi = (principal * monthlyRate * power) / (power - 1);
    }

    // Calculate total amount and interest
    var totalAmount = emi * tenure;
    var totalInterest = totalAmount - principal;

    // Display results with animation
    animateValue('#monthlyEmi', 'Nu. ' + formatCurrency(Math.round(emi)));
    animateValue('#principalAmount', 'Nu. ' + formatCurrency(principal));
    animateValue('#totalInterest', 'Nu. ' + formatCurrency(Math.round(totalInterest)));
    animateValue('#totalAmount', 'Nu. ' + formatCurrency(Math.round(totalAmount)));

    // Show results section
    $('#emiResults').addClass('show');
}

// ANIMATE VALUE DISPLAY
function animateValue(selector, finalValue) {
    $(selector).fadeOut(200, function() {
        $(this).text(finalValue).fadeIn(200);
    });
}
// SMOOTH SCROLLING FOR ANCHOR LINKS
$(document).ready(function() {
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

// FINANCE PLAN HOVER EFFECTS
$(document).ready(function() {
    // Add subtle animation on plan card hover
    $('.plan-card').hover(
        function() {
            $(this).find('.btn-plan, .btn-plan-featured').addClass('animate');
        },
        function() {
            $(this).find('.btn-plan, .btn-plan-featured').removeClass('animate');
        }
    );
});

// BANK CARD HOVER COUNTER
$(document).ready(function() {
    // Track which bank the user is interested in
    $('.bank-card').on('click', function() {
        var bankName = $(this).find('.bank-name').text();
        // You could send this to analytics
        console.log('User interested in: ' + bankName);
        
        // Visual feedback
        $(this).addClass('clicked');
        setTimeout(function() {
            $('.bank-card').removeClass('clicked');
        }, 300);
    });
});

// FAQ ACCORDION TRACKING
$(document).ready(function() {
    // Track which FAQ questions are viewed
    $('.accordion-button').on('click', function() {
        var question = $(this).text().trim();
        // You could send this to analytics
        console.log('FAQ viewed: ' + question);
    });
});

// NEWSLETTER FORM SUBMISSION

$(document).ready(function() {
    $('.newsletter-form').on('submit', function(e) {
        e.preventDefault();
        
        var email = $(this).find('input[type="email"]').val();
        
        // Basic email validation
        if (validateEmail(email)) {
            // Show success message (in real scenario, send to server)
            alert('Thank you for subscribing! We will keep you updated.');
            $(this).find('input[type="email"]').val('');
        } else {
            alert('Please enter a valid email address.');
        }
    });
});

// Email validation helper
function validateEmail(email) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// LOAN COMPARISON CALCULATOR
// (Bonus feature for users to compare scenarios)
function compareLoanScenarios(scenarios) {
    // scenarios is an array of objects with principal, rate, tenure
    var results = [];
    
    scenarios.forEach(function(scenario, index) {
        var principal = scenario.principal;
        var annualRate = scenario.rate;
        var tenure = scenario.tenure;
        var monthlyRate = annualRate / 12 / 100;
        
        var emi;
        if (monthlyRate === 0) {
            emi = principal / tenure;
        } else {
            var onePlusR = 1 + monthlyRate;
            var power = Math.pow(onePlusR, tenure);
            emi = (principal * monthlyRate * power) / (power - 1);
        }
        
        var totalAmount = emi * tenure;
        var totalInterest = totalAmount - principal;
        
        results.push({
            scenario: index + 1,
            emi: Math.round(emi),
            totalInterest: Math.round(totalInterest),
            totalAmount: Math.round(totalAmount)
        });
    });
    
    return results;
}
