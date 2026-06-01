// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // VEHICLE FILTERING SYSTEM
    // Filters vehicles based on category selection
    // Get all filter buttons and vehicle items
    const filterButtons = document.querySelectorAll('.filter-btn');
    const vehicleItems = document.querySelectorAll('.vehicle-item');
    const noResults = document.getElementById('noResults');
    
    /**
     * Function to filter vehicles by category
     * @param {string} category - The category to filter by
     */
    function filterVehicles(category) {
        let visibleCount = 0;
        
        // Loop through all vehicle items
        vehicleItems.forEach(function(item) {
            // Get the category of the item
            const itemCategory = item.getAttribute('data-category');
            
            // Check if item matches filter
            if (category === 'all' || itemCategory === category) {
                // Show the item
                item.classList.remove('hidden');
                item.style.display = '';
                visibleCount++;
            } else {
                // Hide the item
                item.classList.add('hidden');
                // Use setTimeout to allow transition
                setTimeout(function() {
                    if (item.classList.contains('hidden')) {
                        item.style.display = 'none';
                    }
                }, 400);
            }
        });
        
        // Show/hide no results message
        if (visibleCount === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }
    
    // Add click event to filter buttons
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get the filter category
            const filter = this.getAttribute('data-filter');
            
            // Filter the vehicles
            filterVehicles(filter);
        });
    });
    
    // VEHICLE QUICK VIEW MODAL
    // Updates modal content based on vehicle
    // Vehicle data for modal
    const vehicleData = {
        seltos: {
            name: 'KIA Seltos',
            category: 'Compact SUV',
            price: 'Nu. 2,500,000',
            image: 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=600&h=400&fit=crop',
            description: 'The KIA Seltos combines bold design with practical performance, making it the perfect urban companion. With advanced features and a spacious interior, it offers the best of both worlds.'
        },
        sportage: {
            name: 'KIA Sportage',
            category: 'Mid-Size SUV',
            price: 'Nu. 3,200,000',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop',
            description: 'The all-new KIA Sportage redefines what a mid-size SUV should be. With its bold tiger-nose design and cutting-edge technology, it stands out in every crowd.'
        },
        carnival: {
            name: 'KIA Carnival',
            category: 'MPV / Minivan',
            price: 'Nu. 4,500,000',
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop',
            description: 'The KIA Carnival offers premium luxury and space for the whole family. VIP seating, advanced safety features, and a smooth ride make every journey memorable.'
        },
        sonet: {
            name: 'KIA Sonet',
            category: 'Sub-Compact SUV',
            price: 'Nu. 1,800,000',
            image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop',
            description: 'The KIA Sonet is designed for the urban adventurer. Compact yet powerful, it delivers exceptional fuel efficiency without compromising on style or features.'
        },
        k5: {
            name: 'KIA K5',
            category: 'Mid-Size Sedan',
            price: 'Nu. 3,500,000',
            image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop',
            description: 'The KIA K5 brings sports car aesthetics to the sedan segment. With its fastback design and powerful engine options, driving becomes an experience.'
        },
        ev6: {
            name: 'KIA EV6',
            category: 'Electric Crossover',
            price: 'Nu. 6,500,000',
            image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop',
            description: 'The KIA EV6 represents the future of mobility. With its revolutionary E-GMP platform, ultra-fast charging, and stunning range, it sets new standards for electric vehicles.'
        },
        rio: {
            name: 'KIA Rio',
            category: 'Compact Hatchback',
            price: 'Nu. 1,400,000',
            image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop',
            description: 'The KIA Rio offers exceptional value in a compact package. Perfect for city driving, it combines practicality with KIA quality and reliability.'
        },
        stonic: {
            name: 'KIA Stonic',
            category: 'Compact Crossover',
            price: 'Nu. 2,100,000',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop',
            description: 'The KIA Stonic is a stylish crossover that offers customization options to match your personality. Two-tone roof and bold colors make it uniquely yours.'
        },
        sorento: {
            name: 'KIA Sorento',
            category: 'Full-Size SUV',
            price: 'Nu. 5,200,000',
            image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop',
            description: 'The KIA Sorento is the flagship SUV that combines luxury, capability, and versatility. With available AWD and 7-seat configuration, it handles any adventure.'
        }
    };
    
    // Get modal elements
    const modalImage = document.getElementById('modalVehicleImage');
    const modalName = document.getElementById('modalVehicleName');
    const modalCategory = document.getElementById('modalVehicleCategory');
    const modalDescription = document.getElementById('modalVehicleDescription');
    const modalPrice = document.getElementById('modalVehiclePrice');
    
    // Get all quick view buttons
    const quickViewButtons = document.querySelectorAll('[data-bs-target="#vehicleModal"]');
    
    // Add click event to quick view buttons
    quickViewButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Get the vehicle key
            const vehicleKey = this.getAttribute('data-vehicle');
            
            // Get vehicle data
            const vehicle = vehicleData[vehicleKey];
            
            // Update modal content
            if (vehicle) {
                modalImage.src = vehicle.image;
                modalImage.alt = vehicle.name;
                modalName.textContent = vehicle.name;
                modalCategory.textContent = vehicle.category;
                modalDescription.textContent = vehicle.description;
                modalPrice.textContent = vehicle.price;
            }
        });
    });
    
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
    // VEHICLE CARD HOVER EFFECTS
    // Enhanced hover animation with jQuery
    
    $('.vehicle-card').hover(
        // Mouse enter
        function() {
            $(this).find('.vehicle-image img').css('transform', 'scale(1.1)');
            $(this).find('.vehicle-actions').css({
                'opacity': '1',
                'transform': 'translateX(0)'
            });
        },
        // Mouse leave
        function() {
            $(this).find('.vehicle-image img').css('transform', 'scale(1)');
            $(this).find('.vehicle-actions').css({
                'opacity': '0',
                'transform': 'translateX(20px)'
            });
        }
    );
    // SCROLL REVEAL EFFECTS
    // Elements fade in as user scrolls down
    // Add fade-in class to elements
    $('.vehicle-card, .section-header').addClass('fade-in');
    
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
    
    // COMPARISON TABLE HOVER EFFECT
    // Highlights row on hover
    
    $('.comparison-table tbody tr').hover(
        function() {
            $(this).css('background-color', '#f9f9f9');
        },
        function() {
            $(this).css('background-color', '');
        }
    );

    // FILTER BUTTON ANIMATION
    // Smooth transition on filter change

    
    $('.filter-btn').click(function() {
        // Add a pulse effect
        $(this).css('transform', 'scale(0.95)');
        setTimeout(function() {
            $('.filter-btn').css('transform', 'scale(1)');
        }, 150);
    });
    
});



