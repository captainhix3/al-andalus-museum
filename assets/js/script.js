// Museum Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Gallery Data
    const galleryData = [
        {
            id: 1,
            title: "Alhambra palace",
            description: "Will bounding true, the what lift writing prisoners. We not point sort refuse, of time. Coast plan the can in sections. The upon of Mr. Wrist to lower temple to the a may made a operations subdued over a don't he phase. Frequencies and sleeping last just help was either self-interest, at question.",
            year: "1936-1973",
            image: "assets/images/alhambra-main.jpg",
            thumbnail: "assets/images/thumb1.jpg"
        },
        {
            id: 2,
            title: "Mezquita Cordoba",
            description: "The Great Mosque of Córdoba, known locally as the Mezquita-Catedral, is one of the oldest structures still standing from the time Muslims ruled Al-Andalus in the late 8th century.",
            year: "784-987",
            image: "assets/images/mezquita-main.jpg",
            thumbnail: "assets/images/thumb2.jpg"
        },
        {
            id: 3,
            title: "Alcazar of Seville",
            description: "The Royal Alcázar of Seville is a royal palace in Seville, Spain, built for the Christian king Peter of Castile. It is the oldest royal palace still in use in Europe.",
            year: "1364-1366",
            image: "assets/images/alcazar-main.jpg",
            thumbnail: "assets/images/thumb3.jpg"
        },
        {
            id: 4,
            title: "Giralda Tower",
            description: "The Giralda is the bell tower of the Seville Cathedral in Seville, Spain. It was originally built as the minaret for the Great Mosque of Seville in al-Andalus.",
            year: "1184-1198",
            image: "assets/images/giralda-main.jpg",
            thumbnail: "assets/images/thumb4.jpg"
        }
    ];

    let currentImageIndex = 0;

    // Initialize Gallery
    function initializeGallery() {
        updateMainImage();
        createThumbnails();
        setupGalleryNavigation();
    }

    // Update Main Image
    function updateMainImage() {
        const currentItem = galleryData[currentImageIndex];
        const mainImage = document.querySelector('.main-gallery-item img');
        const title = document.querySelector('.gallery-info h3');
        const description = document.querySelector('.gallery-info p');
        const year = document.querySelector('.image-count');
        const counter = document.querySelector('.gallery-counter');

        if (mainImage) mainImage.src = currentItem.image;
        if (title) title.textContent = currentItem.title;
        if (description) description.textContent = currentItem.description;
        if (year) year.textContent = currentItem.year;
        if (counter) counter.textContent = `${String(currentImageIndex + 1).padStart(2, '0')} / ${String(galleryData.length).padStart(2, '0')}`;

        // Add fade effect
        const galleryItem = document.querySelector('.main-gallery-item');
        if (galleryItem) {
            galleryItem.style.opacity = '0';
            setTimeout(() => {
                galleryItem.style.opacity = '1';
            }, 150);
        }
    }

    // Create Thumbnails
    function createThumbnails() {
        const thumbnailContainer = document.querySelector('.thumbnail-gallery');
        if (!thumbnailContainer) return;

        thumbnailContainer.innerHTML = '';
        
        galleryData.forEach((item, index) => {
            const thumbnailDiv = document.createElement('div');
            thumbnailDiv.className = `thumbnail-item ${index === currentImageIndex ? 'active' : ''}`;
            thumbnailDiv.innerHTML = `<img src="${item.thumbnail}" alt="${item.title}">`;
            
            thumbnailDiv.addEventListener('click', () => {
                currentImageIndex = index;
                updateMainImage();
                updateThumbnailActive();
            });
            
            thumbnailContainer.appendChild(thumbnailDiv);
        });
    }

    // Update Thumbnail Active State
    function updateThumbnailActive() {
        const thumbnails = document.querySelectorAll('.thumbnail-item');
        thumbnails.forEach((thumb, index) => {
            thumb.classList.toggle('active', index === currentImageIndex);
        });
    }

    // Setup Gallery Navigation
    function setupGalleryNavigation() {
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
                updateMainImage();
                updateThumbnailActive();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex + 1) % galleryData.length;
                updateMainImage();
                updateThumbnailActive();
            });
        }
    }

    // Auto-play Gallery
    function startAutoPlay() {
        setInterval(() => {
            currentImageIndex = (currentImageIndex + 1) % galleryData.length;
            updateMainImage();
            updateThumbnailActive();
        }, 8000); // Change image every 8 seconds
    }

    // Mobile Navigation Toggle
    function setupMobileNavigation() {
        const navToggler = document.querySelector('.navbar-toggler');
        const navMenu = document.querySelector('.navbar-nav');

        if (navToggler && navMenu) {
            navToggler.addEventListener('click', () => {
                const isVisible = navMenu.style.display === 'flex';
                navMenu.style.display = isVisible ? 'none' : 'flex';
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navToggler.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.style.display = 'none';
                }
            });
        }
    }

    // Search Functionality
    function setupSearch() {
        const searchInput = document.querySelector('.search-box input');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                
                // Filter gallery data based on search term
                const filteredData = galleryData.filter(item => 
                    item.title.toLowerCase().includes(searchTerm) ||
                    item.description.toLowerCase().includes(searchTerm)
                );

                // Update gallery with filtered results
                if (filteredData.length > 0) {
                    currentImageIndex = 0;
                    // For demo purposes, we'll just show the first match
                    const matchIndex = galleryData.findIndex(item => 
                        item.title.toLowerCase().includes(searchTerm) ||
                        item.description.toLowerCase().includes(searchTerm)
                    );
                    
                    if (matchIndex !== -1) {
                        currentImageIndex = matchIndex;
                        updateMainImage();
                        updateThumbnailActive();
                    }
                }
            });
        }
    }

    // Smooth Scrolling for Navigation Links
    function setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Parallax Effect
    function setupParallaxEffect() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroBackground = document.querySelector('.hero-background');
            
            if (heroBackground) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    // Button Hover Effects
    function setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn, .nav-btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // Keyboard Navigation for Gallery
    function setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
                updateMainImage();
                updateThumbnailActive();
            } else if (e.key === 'ArrowRight') {
                currentImageIndex = (currentImageIndex + 1) % galleryData.length;
                updateMainImage();
                updateThumbnailActive();
            }
        });
    }

    // Loading Animation
    function showLoadingAnimation() {
        const images = document.querySelectorAll('img');
        let loadedImages = 0;
        
        images.forEach(img => {
            if (img.complete) {
                loadedImages++;
            } else {
                img.addEventListener('load', () => {
                    loadedImages++;
                    if (loadedImages === images.length) {
                        document.body.classList.add('loaded');
                    }
                });
            }
        });
        
        if (loadedImages === images.length) {
            document.body.classList.add('loaded');
        }
    }

    // Initialize all functionality
    function init() {
        initializeGallery();
        setupMobileNavigation();
        setupSearch();
        setupSmoothScrolling();
        setupParallaxEffect();
        setupButtonEffects();
        setupKeyboardNavigation();
        showLoadingAnimation();
        
        // Start auto-play after a delay
        setTimeout(startAutoPlay, 5000);
    }

    // Start the application
    init();

    // Handle window resize
    window.addEventListener('resize', () => {
        // Recalculate any size-dependent elements
        const heroSection = document.querySelector('.hero-section');
        if (heroSection && window.innerWidth <= 768) {
            heroSection.style.flexDirection = 'column';
        } else if (heroSection) {
            heroSection.style.flexDirection = 'row';
        }
    });

    // Add some interactive elements
    const interactiveElements = document.querySelectorAll('.nav-link, .btn, .thumbnail-item');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

});

