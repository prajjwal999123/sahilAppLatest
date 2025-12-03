document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const header = document.querySelector('header');

    // Handle header scroll effect
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Services page specific logic
    if (window.location.pathname.endsWith('services.html')) {
        const serviceLinks = document.querySelectorAll('.services-sidebar-redesigned a');
        const serviceContents = document.querySelectorAll('.service-content-redesigned');
        const servicesContainer = document.querySelector('.services-content-container-redesigned');

        const showContent = (targetId) => {
            // Hide all service contents
            serviceContents.forEach(content => {
                content.style.display = 'none';
            });

            // Show the target service content
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.style.display = 'block';
            }

            // Update active link in the sidebar
            serviceLinks.forEach(link => {
                if (link.getAttribute('href') === `#${targetId}`) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        };

        // Show content based on URL hash or default to the first service
        const hash = window.location.hash.substring(1);
        if (hash) {
            showContent(hash);
        } else {
            // Show the first service by default if no hash is present
            if (serviceContents.length > 0) {
                showContent(serviceContents[0].id);
            }
        }

        // Add click event listeners to sidebar links
        serviceLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                showContent(targetId);
                // Update URL hash without jumping
                history.pushState(null, null, `#${targetId}`);
            });
        });

        // Handle browser back/forward buttons
        window.addEventListener('popstate', () => {
            const hash = window.location.hash.substring(1);
            if (hash) {
                showContent(hash);
            } else if (serviceContents.length > 0) {
                // Fallback to the first service if hash is empty
                showContent(serviceContents[0].id);
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const statsSection = document.querySelector('.experience-banner');
    const counters = document.querySelectorAll('.stat-number');
    let animationStarted = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target').replace('+', '');
            const duration = 2000; // 2 seconds
            let start = null;

            const step = (timestamp) => {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const increment = Math.min(Math.floor(progress / duration * target), target);
                counter.innerText = increment;

                if (increment < target) {
                    requestAnimationFrame(step);
                } else {
                    counter.innerText = target + (counter.getAttribute('data-target').includes('+') ? '+' : '');
                }
            };
            requestAnimationFrame(step);
        });
    };

    const isInViewport = (el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    };

    const checkAnimation = () => {
        if (statsSection && !animationStarted && isInViewport(statsSection)) {
            animateCounters();
            animationStarted = true;
        }
    };

    window.addEventListener('scroll', checkAnimation);
    checkAnimation(); // Initial check in case the section is already in view
});
