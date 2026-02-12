// Nureh Clone - Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== HEADER SCROLL EFFECT ==========
    const header = document.querySelector('header');
    const topBar = document.querySelector('.bg-black');
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Top announcement bar hide on scroll down
        if (currentScroll > lastScroll && currentScroll > 100) {
            topBar.style.transform = 'translateY(-100%)';
        } else {
            topBar.style.transform = 'translateY(0)';
        }
        
        // Header shadow on scroll
        if (currentScroll > 50) {
            header.classList.add('shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }
        
        lastScroll = currentScroll;
    });

    // ========== PRODUCT IMAGE HOVER SWAP ==========
    const productCards = document.querySelectorAll('.group.relative.overflow-hidden');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const images = this.querySelectorAll('img');
            if (images.length >= 2) {
                images[0].style.opacity = '0';
                images[1].style.opacity = '1';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const images = this.querySelectorAll('img');
            if (images.length >= 2) {
                images[0].style.opacity = '1';
                images[1].style.opacity = '0';
            }
        });
    });

    // ========== QUICK VIEW MODAL ==========
    const quickViewButtons = document.querySelectorAll('button:contains("Quick View")');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Open modal with product details
            openQuickViewModal(this.closest('.group').dataset.productId);
        });
    });

    function openQuickViewModal(productId) {
        // Modal implementation would go here
        console.log('Opening quick view for product:', productId);
    }

    // ========== SHOPPING CART FUNCTIONALITY ==========
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.fa-shopping-bag + span');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Animation
            this.classList.add('added');
            
            // Update cart count
            let currentCount = parseInt(cartCount.textContent);
            cartCount.textContent = currentCount + 1;
            
            // Add cart animation
            cartCount.classList.add('animate-ping');
            setTimeout(() => {
                cartCount.classList.remove('animate-ping');
            }, 500);
            
            setTimeout(() => {
                this.classList.remove('added');
            }, 1000);
        });
    });

    // ========== NEWSLETTER FORM ==========
    const newsletterForm = document.querySelector('footer form');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (validateEmail(email)) {
            // Submit to backend
            console.log('Subscribing email:', email);
            emailInput.value = '';
            showNotification('Successfully subscribed!', 'success');
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // ========== IMAGE LAZY LOADING ==========
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.1
    });

    lazyImages.forEach(img => imageObserver.observe(img));

    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== NOTIFICATION SYSTEM ==========
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300 ${type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // ========== VIDEO PLAYER CONTROLS ==========
    const videoPlayers = document.querySelectorAll('video');
    
    videoPlayers.forEach(video => {
        const container = video.parentElement;
        const playButton = container.querySelector('.video-play-button');
        
        if (playButton) {
            playButton.addEventListener('click', function() {
                if (video.paused) {
                    video.play();
                    this.style.opacity = '0';
                } else {
                    video.pause();
                    this.style.opacity = '1';
                }
            });
            
            video.addEventListener('play', function() {
                playButton.style.opacity = '0';
            });
            
            video.addEventListener('pause', function() {
                playButton.style.opacity = '1';
            });
        }
    });

    // ========== FILTER TOGGLE FOR SHOP PAGE ==========
    const filterToggle = document.querySelector('.filter-toggle');
    const filterSidebar = document.querySelector('.filter-sidebar');
    
    if (filterToggle && filterSidebar) {
        filterToggle.addEventListener('click', function() {
            filterSidebar.classList.toggle('hidden');
        });
    }

    // ========== PRODUCT SIZE SELECTOR ==========
    const sizeButtons = document.querySelectorAll('.size-selector button');
    
    sizeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            sizeButtons.forEach(btn => btn.classList.remove('bg-black', 'text-white'));
            
            // Add active class to clicked button
            this.classList.add('bg-black', 'text-white');
        });
    });

    // ========== COUNTER FOR PRODUCT QUANTITY ==========
    const quantityInputs = document.querySelectorAll('.quantity-input');
    
    quantityInputs.forEach(input => {
        const minusBtn = input.parentElement.querySelector('.quantity-minus');
        const plusBtn = input.parentElement.querySelector('.quantity-plus');
        
        minusBtn.addEventListener('click', function() {
            let value = parseInt(input.value);
            if (value > 1) {
                input.value = value - 1;
            }
        });
        
        plusBtn.addEventListener('click', function() {
            let value = parseInt(input.value);
            input.value = value + 1;
        });
    });

    // ========== INITIALIZE ALL COMPONENTS ==========
    console.log('Nureh Clone - JavaScript initialized');
});
