/* ==========================================================================
   PREMIUM DYNAMIC PORTFOLIO CONTROLLER
   Pure Vanilla Javascript (ES6+) for Performance, Simplicity, and Visuals
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. LIGHT / DARK VISUAL THEME CONTROLLER
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-switch');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Apply cached theme on startup
    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        let newTheme = 'dark';
        
        if (activeTheme === 'dark') {
            newTheme = 'light';
        }
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ----------------------------------------------------------------------
    // 2. MOBILE DRAWER TOGGLE NAVIGATION
    // ----------------------------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksList = document.getElementById('navigation-links');
    const individualLinks = navLinksList.querySelectorAll('a');

    const toggleMenuState = () => {
        menuToggle.classList.toggle('active');
        navLinksList.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    menuToggle.addEventListener('click', toggleMenuState);

    // Automatically close mobile menu when clicking any nav link
    individualLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksList.classList.contains('active')) {
                toggleMenuState();
            }
        });
    });

    // ----------------------------------------------------------------------
    // 3. HEADER NAV SCROLL ACTION (Blur backdrop and shadow boundary)
    // ----------------------------------------------------------------------
    const mainHeader = document.getElementById('main-header');
    
    const handleHeaderStylesOnScroll = () => {
        if (window.scrollY > 40) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderStylesOnScroll);
    handleHeaderStylesOnScroll(); // Trigger once on load to catch pre-scrolled states

    // ----------------------------------------------------------------------
    // 4. DYNAMIC HERO TYPING EFFECT
    // ----------------------------------------------------------------------
    const typingSpan = document.getElementById('interactive-typing');
    const phrasesToType = [
        "Computer Science Student",
        "Full-Stack Developer",
        "Data Science Specialist",
        "AI System Enthusiast"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    const performTypingLogic = () => {
        const currentFullPhrase = phrasesToType[phraseIndex];
        
        if (isDeleting) {
            // Remove letters
            typingSpan.textContent = currentFullPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40; // Backspace faster
        } else {
            // Write letters
            typingSpan.textContent = currentFullPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80; // Standard speed
        }

        // Handle typing state shifts
        if (!isDeleting && charIndex === currentFullPhrase.length) {
            isDeleting = true;
            typeSpeed = 2200; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrasesToType.length;
            typeSpeed = 400; // Brief pause before starting next word
        }

        setTimeout(performTypingLogic, typeSpeed);
    };

    // Initiate typing
    if (typingSpan) {
        setTimeout(performTypingLogic, 800);
    }

    // ----------------------------------------------------------------------
    // 5. ANIMATE SKILL BARS ON ENTERING THE VIEWPORT
    // ----------------------------------------------------------------------
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const skillsDashboard = document.getElementById('skills-dashboard');

    const animateSkillMeters = () => {
        skillBars.forEach(bar => {
            const targetPercentage = bar.getAttribute('data-percent');
            bar.style.width = `${targetPercentage}%`;
        });
    };

    // Use Intersection Observer for professional scroll tracking
    if (skillsDashboard && 'IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillMeters();
                    observer.unobserve(entry.target); // Trigger only once
                }
            });
        }, { threshold: 0.15 });

        skillsObserver.observe(skillsDashboard);
    } else {
        // Fallback for older legacy browsers
        setTimeout(animateSkillMeters, 1500);
    }

    // ----------------------------------------------------------------------
    // 6. SCROLL FADE-IN REVEAL EFFECTS
    // ----------------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const triggerPoint = window.innerHeight * 0.85;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < triggerPoint) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load to show initial elements

    // ----------------------------------------------------------------------
    // 7. ACTIVE NAVIGATION TRACKING
    // ----------------------------------------------------------------------
    const allSections = document.querySelectorAll('section');
    
    const highlightActiveAnchor = () => {
        const scrollPosition = window.scrollY + 180; // Offset for header overlap

        allSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                individualLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightActiveAnchor);

    // ----------------------------------------------------------------------
    // 8. PROJECT SELECTION FILTER TABS
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Swap active category styles
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterCategory = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Add soft transition
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8) translateY(15px)';
                
                setTimeout(() => {
                    if (filterCategory === 'all' || cardCategory === filterCategory) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // ----------------------------------------------------------------------
    // 9. HIGH-FIDELITY CONTACT FORM WITH SECURE FEEDBACK
    // ----------------------------------------------------------------------
    const feedbackForm = document.getElementById('feedback-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const feedbackStatus = document.getElementById('feedback-status');

    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Access values
        const nameVal = document.getElementById('contact-name').value.trim();
        const emailVal = document.getElementById('contact-email').value.trim();
        const subjectVal = document.getElementById('contact-subject').value.trim();
        const messageVal = document.getElementById('contact-message').value.trim();

        // Perform fields checks
        if (!nameVal || !emailVal || !subjectVal || !messageVal) {
            showFormFeedback("Please fill out all fields before sending.", "error");
            return;
        }

        if (!validateEmailFormat(emailVal)) {
            showFormFeedback("Please provide a valid email address.", "error");
            return;
        }

        // Success Path animation
        submitBtn.disabled = true;
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite; margin-right: 8px;"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>
            Encrypting & Sending...
        `;

        // Simulate secure API posting
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            
            showFormFeedback("Thank you! Your secure message has been successfully sent to Vaibhav.", "success");
            feedbackForm.reset();

            // Clear feedback state after a delay
            setTimeout(() => {
                feedbackStatus.style.display = 'none';
            }, 6000);
        }, 1800);
    });

    const validateEmailFormat = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const showFormFeedback = (message, statusType) => {
        feedbackStatus.textContent = message;
        feedbackStatus.className = `form-feedback ${statusType}`;
        feedbackStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    // Add keyframe animation logic injection for spinners
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        .no-scroll {
            overflow: hidden;
        }
    `;
    document.head.appendChild(styleSheet);

    // ----------------------------------------------------------------------
    // 10. BACK TO TOP SCROLL FLOAT INDICATOR
    // ----------------------------------------------------------------------
    const scrollTopIndicator = document.getElementById('scroll-top-indicator');

    const handleScrollTopIndicatorVisibility = () => {
        if (window.scrollY > 300) {
            scrollTopIndicator.classList.add('visible');
        } else {
            scrollTopIndicator.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', handleScrollTopIndicatorVisibility);

    scrollTopIndicator.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
