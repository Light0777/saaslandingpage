// Mobile menu functionality
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const body = document.body;

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        menuBtn.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Change icon between menu and close
        const icon = menuBtn.querySelector('ion-icon');
        if (navLinks.classList.contains('active')) {
            icon.setAttribute('name', 'close-outline');
        } else {
            icon.setAttribute('name', 'menu-outline');
        }
    });
    
    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.classList.remove('active');
            body.classList.remove('menu-open');
            const icon = menuBtn.querySelector('ion-icon');
            icon.setAttribute('name', 'menu-outline');
        });
    });
    
    // Close menu when clicking outside (optional)
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && 
            !navLinks.contains(e.target) && 
            !menuBtn.contains(e.target)) {
            navLinks.classList.remove('active');
            menuBtn.classList.remove('active');
            body.classList.remove('menu-open');
            const icon = menuBtn.querySelector('ion-icon');
            icon.setAttribute('name', 'menu-outline');
        }
    });
}