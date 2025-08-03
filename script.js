document.addEventListener('DOMContentLoaded', () => {
    const navbarHeader = document.querySelector('#navbar header');
    const navList = document.querySelector('#navbar ul');

    if (navbarHeader && navList) {
        // Initial state for mobile: hide nav list if screen is small
        if (window.innerWidth <= 800) {
            navList.style.maxHeight = '0'; // Collapse on load for mobile
        }

        navbarHeader.addEventListener('click', () => {
            // Only toggle if on a mobile screen size
            if (window.innerWidth <= 800) {
                navList.classList.toggle('active');
                if (navList.classList.contains('active')) {
                    navList.style.maxHeight = navList.scrollHeight + 'px'; // Expand to full height
                } else {
                    navList.style.maxHeight = '0'; // Collapse
                }
            }
        });
    }

    // Optional: Close nav when a link is clicked (useful for single page apps)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close nav only if it's currently open and on mobile
            if (window.innerWidth <= 800 && navList.classList.contains('active')) {
                navList.classList.remove('active');
                navList.style.maxHeight = '0';
            }
        });
    });

    // Handle window resize: if desktop, ensure nav is fully open
    window.addEventListener('resize', () => {
        if (window.innerWidth > 800) {
            navList.classList.remove('active'); // Remove active class if screen grows
            navList.style.maxHeight = 'initial'; // Reset max-height for desktop view
            navList.style.display = 'block'; // Ensure it's block on desktop (browser default)
            navList.style.overflowY = 'auto'; // Re-enable scroll if needed on desktop
        } else {
            // If resizing back to mobile, ensure it collapses if not active
            if (!navList.classList.contains('active')) {
                 navList.style.maxHeight = '0';
            }
            navList.style.display = 'block'; // Keep display block for max-height transition
            navList.style.overflowY = 'hidden'; // Hide overflow for controlled max-height
        }
    });
});