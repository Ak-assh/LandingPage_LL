// Language translations
const translations = {
    en: {
        heroTitle: "Logic Leap AI: Covers all kinds of workflows, not just invoices or finance.",
        heroSubtitle: "Hit ≥60% STP in 2 weeks. 12-field extraction ≥95% accuracy. Full audit trail.",
        primaryCTA: "Get the 10-day rollout",
        secondaryCTA: "Watch 90-sec demo",
    },
    hi: {
        heroTitle: "एपी ऑटोमेशन को-पायलट: इनवॉइस से ईआरपी तक मिनटों में।",
        heroSubtitle: "2 सप्ताह में ≥60% STP हासिल करें। 12-फील्ड एक्सट्रैक्शन ≥95% सटीकता। पूरा ऑडिट ट्रेल।",
        primaryCTA: "10-दिन का रोलआउट प्राप्त करें",
        secondaryCTA: "90-सेकंड डेमो देखें",
    }
};

// DOM elements
let currentLanguage = 'en';
const languageSelector = document.getElementById('language-selector');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const videoModal = document.getElementById('video-modal');
const videoPlaceholder = document.getElementById('video-placeholder');
const contactModal = document.getElementById('contact-modal');
const contactForm = document.getElementById('contact-form');
const modalCloseButtons = document.querySelectorAll('.modal-close');

// ROI Calculator elements
const monthlyInvoicesInput = document.getElementById('monthly-invoices');
const processingCostInput = document.getElementById('processing-cost');
const currentStpInput = document.getElementById('current-stp');
const annualSavingsElement = document.getElementById('annual-savings');
const roiPercentageElement = document.getElementById('roi-percentage');
const paybackPeriodElement = document.getElementById('payback-period');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguage();
    setupEventListeners();
    setupAccordion();
    calculateROI();
    setupScrollAnimation();
});

// Language Detection and Setup
function initializeLanguage() {
    const browserLang = navigator.language.split('-')[0];
    const supportedLanguages = ['en', 'hi'];

    if (supportedLanguages.includes(browserLang)) {
        currentLanguage = browserLang;
    }

    languageSelector.value = currentLanguage;
    updateLanguage();
}

// Update language content
function updateLanguage() {
    const t = translations[currentLanguage] || translations.en;

    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-subtitle').textContent = t.heroSubtitle;
    document.getElementById('primary-cta').textContent = t.primaryCTA;
    document.getElementById('secondary-cta').innerHTML = `<span class="btn-icon">▶</span> ${t.secondaryCTA}`;
}

// Event Listeners Setup
function setupEventListeners() {
    // Language selector
    languageSelector.addEventListener('change', function() {
        currentLanguage = this.value;
        updateLanguage();
    });

    // Mobile navigation toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });

    // Video modal
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', openVideoModal);
    }

    document.getElementById('secondary-cta').addEventListener('click', openVideoModal);

    // Contact modal event listeners
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal === videoModal) {
                closeVideoModal();
            } else if (modal === contactModal) {
                closeContactModal();
            }
        });
    });

    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }

    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === videoModal) {
            closeVideoModal();
        } else if (event.target === contactModal) {
            closeContactModal();
        }
    });

    // ROI Calculator inputs
    if (monthlyInvoicesInput) {
        monthlyInvoicesInput.addEventListener('input', calculateROI);
    }
    if (processingCostInput) {
        processingCostInput.addEventListener('input', calculateROI);
    }
    if (currentStpInput) {
        currentStpInput.addEventListener('input', calculateROI);
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Video Modal Functions
function openVideoModal() {
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = 'auto';

    // Stop video playback by reloading the iframe
    const iframe = videoModal.querySelector('iframe');
    if (iframe) {
        const src = iframe.src;
        iframe.src = '';
        iframe.src = src;
    }
}

// Contact Modal Functions
function openContactModal() {
    contactModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeContactModal() {
    contactModal.classList.remove('active');
    document.body.style.overflow = 'auto';

    // Reset form
    if (contactForm) {
        contactForm.reset();
    }
}

// Contact Form Submission
function handleContactFormSubmit(event) {
    event.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());

    // Validate required fields
    if (!data.firstName || !data.lastName || !data.email || !data.company || !data.agree) {
        alert('Please fill in all required fields and agree to be contacted.');
        return;
    }

    // Validate email
    if (!validateEmail(data.email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Show success message
    showContactFormSuccess();

    // Track the form submission
    trackEvent('contact_form_submit', {
        company: data.company,
        monthly_volume: data.monthlyVolume,
        current_solution: data.currentSolution
    });

    // In a real implementation, you would send this data to your server
    console.log('Contact form submitted:', data);
}

function showContactFormSuccess() {
    // Replace form with success message
    const formContainer = document.querySelector('.contact-form-container');
    formContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <div style="font-size: 48px; margin-bottom: 1rem;">✅</div>
            <h3 style="color: var(--success); margin-bottom: 1rem;">Thank you for your interest!</h3>
            <p style="margin-bottom: 2rem;">We've received your information and will contact you within 24 hours to schedule your 10-day rollout.</p>
            <p style="color: var(--muted-foreground); font-size: 14px;">
                Check your email for a confirmation and next steps.
            </p>
            <button class="btn btn-primary" onclick="closeContactModal()" style="margin-top: 1rem;">
                Close
            </button>
        </div>
    `;
}

// Accordion Setup
function setupAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const accordionContent = accordionItem.querySelector('.accordion-content');
            const isActive = accordionItem.classList.contains('active');

            // Close all accordion items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
                const content = item.querySelector('.accordion-content');
                content.classList.remove('active');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                accordionItem.classList.add('active');
                accordionContent.classList.add('active');
            }
        });
    });
}

// ROI Calculator
function calculateROI() {
    if (!monthlyInvoicesInput || !processingCostInput || !currentStpInput) return;

    const monthlyInvoices = parseFloat(monthlyInvoicesInput.value) || 0;
    const processingCost = parseFloat(processingCostInput.value) || 0;
    const currentStp = parseFloat(currentStpInput.value) || 0;

    // Assumptions
    const targetStp = 60; // Target STP percentage
    const annualCost = 10000; // Assumed annual cost of the solution

    // Calculate annual processing volume
    const annualInvoices = monthlyInvoices * 12;

    // Calculate current manual processing volume
    const currentManualVolume = annualInvoices * (100 - currentStp) / 100;

    // Calculate target manual processing volume
    const targetManualVolume = annualInvoices * (100 - targetStp) / 100;

    // Calculate savings
    const invoicesSaved = currentManualVolume - targetManualVolume;
    const annualSavings = invoicesSaved * processingCost;
    const netSavings = annualSavings - annualCost;

    // Calculate ROI
    const roi = ((netSavings / annualCost) * 100);

    // Calculate payback period (months)
    const monthlyNetSavings = netSavings / 12;
    const paybackPeriod = monthlyNetSavings > 0 ? (annualCost / monthlyNetSavings) : 0;

    // Update UI
    if (annualSavingsElement) {
        annualSavingsElement.textContent = `$${Math.round(annualSavings).toLocaleString()}`;
    }
    if (roiPercentageElement) {
        roiPercentageElement.textContent = `${Math.round(roi)}%`;
    }
    if (paybackPeriodElement) {
        paybackPeriodElement.textContent = paybackPeriod > 0 ? `${paybackPeriod.toFixed(1)} months` : 'N/A';
    }
}

// Scroll Animation
function setupScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .step-item, .timeline-item, .card');
    animateElements.forEach(el => observer.observe(el));
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Form validation for contact forms (if added)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization: Debounce resize events
const debouncedResize = debounce(() => {
    // Handle resize events if needed
}, 250);

window.addEventListener('resize', debouncedResize);

// Keyboard navigation support
document.addEventListener('keydown', function(event) {
    // Escape key to close modals
    if (event.key === 'Escape') {
        if (videoModal && videoModal.classList.contains('active')) {
            closeVideoModal();
        } else if (contactModal && contactModal.classList.contains('active')) {
            closeContactModal();
        }
    }

    // Enter key to activate buttons
    if (event.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement.classList.contains('accordion-header')) {
            activeElement.click();
        }
    }
});

// Error handling
window.addEventListener('error', function(event) {
    console.error('JavaScript error:', event.error);
    // Could implement error reporting here
});

// Service worker registration (for PWA support if needed)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment if you add a service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Analytics tracking (placeholder)
function trackEvent(eventName, eventData) {
    // Implement analytics tracking here
    console.log('Event tracked:', eventName, eventData);

    // Example: Google Analytics
    // gtag('event', eventName, eventData);

    // Example: Custom analytics
    // analytics.track(eventName, eventData);
}

// Track button clicks
document.addEventListener('click', function(event) {
    const button = event.target.closest('.btn');
    if (button) {
        const buttonText = button.textContent.trim();
        trackEvent('button_click', {
            button_text: buttonText,
            section: getPageSection(button)
        });
    }
});

function getPageSection(element) {
    const section = element.closest('section');
    return section ? section.id || section.className : 'unknown';
}

// Accessibility improvements
function improveAccessibility() {
    // Add ARIA labels where missing
    const buttons = document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])');
    buttons.forEach(button => {
        if (!button.textContent.trim()) {
            button.setAttribute('aria-label', 'Button');
        }
    });

    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--accent);
        color: white;
        padding: 8px;
        text-decoration: none;
        z-index: 1000;
        border-radius: 4px;
    `;

    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add main landmark
    const mainContent = document.querySelector('.hero');
    if (mainContent && !document.querySelector('main')) {
        const main = document.createElement('main');
        main.id = 'main-content';
        mainContent.parentNode.insertBefore(main, mainContent);
        while (mainContent.parentNode.children.length > 1) {
            main.appendChild(mainContent);
            if (mainContent.nextElementSibling && !mainContent.nextElementSibling.matches('footer, .footer')) {
                mainContent = mainContent.nextElementSibling;
            } else {
                break;
            }
        }
    }
}

// Initialize accessibility improvements
document.addEventListener('DOMContentLoaded', improveAccessibility);

// Print styles handler
window.addEventListener('beforeprint', function() {
    // Expand all accordion items for printing
    document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.add('active');
        const content = item.querySelector('.accordion-content');
        content.classList.add('active');
    });
});

window.addEventListener('afterprint', function() {
    // Collapse accordion items after printing
    document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
        const content = item.querySelector('.accordion-content');
        content.classList.remove('active');
    });
});

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculateROI,
        updateLanguage,
        validateEmail,
        debounce
    };
}