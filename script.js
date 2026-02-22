document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');
    
    // --- 1. Navigation Toggle ---
    menuToggle.addEventListener('click', function() {
        navbar.classList.toggle('nav-open');
    });

    // Close menu when a link is clicked
    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            if (navbar.classList.contains('nav-open')) {
                navbar.classList.remove('nav-open');
            }
        });
    });

    // --- 2. Image Gallery Modal ---
    window.openModal = function(imageSrc) {
        const modal = document.getElementById('imageModal');
        const modalImage = document.getElementById('modalImage');

        modal.style.display = "block";
        modalImage.src = imageSrc;
    }

    window.closeModal = function() {
        const modal = document.getElementById('imageModal');
        modal.style.display = "none";
    }

    // Close the modal if the user clicks anywhere outside of the image
    const modal = document.getElementById('imageModal');
    modal.addEventListener('click', function(event) {
        // Only close if the click is directly on the modal background (not the image)
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // --- 3. Simple Feature: Smooth Scrolling (optional but good for UX) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId !== '#') {
                 document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});