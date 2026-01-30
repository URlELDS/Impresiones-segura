// --- JAVASCRIPT/PRODUCTOS.JS ---

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Effect of progressive loading for elements
    const serviceBoxes = document.querySelectorAll('.service-box');
    
    serviceBoxes.forEach((box, index) => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(20px)';
        
        // Use a slight delay for a staggered effect
        setTimeout(() => {
            box.style.transition = 'all 0.6s ease';
            box.style.opacity = '1';
            box.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // 2. DTF UV SLIDESHOW LOGIC
    let slideIndex = 0; // Start at the first slide

    function showSlides() {
        let i;
        let slides = document.getElementsByClassName("mySlides");
        
        // If there are no slides, stop
        if (slides.length === 0) return;

        // Hide all slides
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
        }
        
        // Increment slide index and wrap around
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1; // Go back to the first slide
        }
        
        // Display the current slide (slideIndex-1 because arrays are 0-indexed)
        slides[slideIndex-1].style.display = "block";  
        
        // Call showSlides again after 2000 milliseconds (2 seconds)
        setTimeout(showSlides, 2000); 
    }

    // Start the slideshow if elements exist
    if (document.getElementsByClassName("mySlides").length > 0) {
        showSlides();
    }
});

// --- JAVASCRIPT/PRODUCTOS.JS ---

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Effect of progressive loading for elements
    const serviceBoxes = document.querySelectorAll('.service-box');
    
    serviceBoxes.forEach((box, index) => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            box.style.transition = 'all 0.6s ease';
            box.style.opacity = '1';
            box.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // 2. DTF UV SLIDESHOW LOGIC
    let slideIndex = 0; 

    function showSlides() {
        let i;
        let slides = document.getElementsByClassName("mySlides");
        
        // If there are no slides, stop
        if (slides.length === 0) return;

        // Hide all slides
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
        }
        
        // Increment slide index and wrap around
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1; 
        }
        
        // Display the current slide
        slides[slideIndex-1].style.display = "block";  
        
        // Call showSlides again after 2000 milliseconds (2 seconds)
        setTimeout(showSlides, 2000); 
    }

    // Start the slideshow if elements exist
    if (document.getElementsByClassName("mySlides").length > 0) {
        showSlides();
    }
});