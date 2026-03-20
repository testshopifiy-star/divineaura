// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        navbar.style.height = '70px';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
        navbar.style.height = '80px';
    }
});

// Product Gallery Thumbnails
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.querySelector('.main-image');

if (thumbnails.length > 0 && mainImage) {
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // Remove active class from all
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add to clicked
            this.classList.add('active');
            // Change main image
            mainImage.src = this.src;
        });
    });
}

// Quantity Selector
const decreaseBtn = document.querySelector('.decrease');
const increaseBtn = document.querySelector('.increase');
const qtyInput = document.querySelector('.qty-input');

if (decreaseBtn && increaseBtn && qtyInput) {
    decreaseBtn.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) {
            qtyInput.value = val - 1;
        }
    });

    increaseBtn.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val < 10) {
            qtyInput.value = val + 1;
        }
    });
}

// Accordion (Product Detail Page)
const accordionHeaders = document.querySelectorAll('.accordion-header');

if (accordionHeaders.length > 0) {
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            const isActive = item.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.accordion-item').forEach(accItem => {
                accItem.classList.remove('active');
                accItem.querySelector('.accordion-header i').classList.replace('ti-minus', 'ti-plus');
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                header.querySelector('i').classList.replace('ti-plus', 'ti-minus');
            }
        });
    });
}

// Add to Cart Animation / Alert
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn, .action-btn[title="Add to Cart"]');

if (addToCartBtns.length > 0) {
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const btnText = btn.innerText;
            if (btn.tagName === 'BUTTON' && btn.classList.contains('btn')) {
                btn.innerHTML = 'Added to Cart ✓';
                btn.style.backgroundColor = '#4bb543';
                btn.style.color = '#fff';
                btn.style.borderColor = '#4bb543';
                
                // Update cart count visually
                const cartCount = document.querySelector('.cart-count');
                if (cartCount) {
                    let currentCount = parseInt(cartCount.innerText);
                    cartCount.innerText = currentCount + (qtyInput ? parseInt(qtyInput.value) : 1);
                }
                
                setTimeout(() => {
                    btn.innerHTML = btnText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.style.borderColor = '';
                }, 2000);
            } else {
                // Quick add icon click
                alert("Item added to cart successfully!");
                const cartCount = document.querySelector('.cart-count');
                if (cartCount) {
                    let currentCount = parseInt(cartCount.innerText);
                    cartCount.innerText = currentCount + 1;
                }
            }
        });
    });
}
