// DOM Elements
const letsReportBtn = document.getElementById('lets-report-btn');
const howToUseBtn = document.getElementById('how-to-use-btn');
const ctaGetStartedBtn = document.getElementById('cta-get-started');
const reportModal = document.getElementById('report-modal');
const closeModal = document.getElementById('close-modal');
const reportCards = document.querySelectorAll('.report-card');
let selectedReportType = null;

// Modal functionality
function openModal() {
    reportModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    setTimeout(() => {
        reportModal.querySelector('.modal-content').style.animation = 'slideInUp 0.4s ease';
    }, 10);
}

function closeModalFunction() {
    reportModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset selection
    reportCards.forEach(card => card.classList.remove('selected'));
    selectedReportType = null;
}

// Event Listeners
letsReportBtn.addEventListener('click', openModal);
ctaGetStartedBtn.addEventListener('click', openModal);

closeModal.addEventListener('click', closeModalFunction);

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === reportModal) {
        closeModalFunction();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && reportModal.style.display === 'block') {
        closeModalFunction();
    }
});

// Report card selection functionality
reportCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove selection from all cards
        reportCards.forEach(c => c.classList.remove('selected'));
        
        // Add selection to clicked card
        card.classList.add('selected');
        
        // Store selected report type
        selectedReportType = card.dataset.type;
        
        // Add visual feedback
        card.style.transform = 'scale(1.02)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 150);
        
        // Auto-proceed after selection with slight delay for visual feedback
        setTimeout(() => {
            proceedToFrameworks();
        }, 600);
    });
});

// Function to proceed to frameworks
function proceedToFrameworks() {
    if (selectedReportType) {
        // Store the selected report type for future use
        localStorage.setItem('selectedReportType', selectedReportType);
        
        // Check if BRSR is selected and redirect directly to BRSR questionnaire
        if (selectedReportType === 'brsr') {
            window.location.href = 'brsr-questionnaire.html';
        } else {
            // Navigate to framework selection page for other report types
            window.location.href = 'framework-selection.html';
        }
    }
}

// Helper function to get display name for report type
function getReportTypeDisplayName(value) {
    const displayNames = {
        'integrated-report': 'Integrated Report',
        'esg-sustainability': 'ESG/Sustainability Report',
        'tcfd': 'Task Force on Climate-related Financial Disclosures (TCFD)',
        'brsr': 'Business Responsibility and Sustainability Report (BRSR)'
    };
    
    return displayNames[value] || value;
}

// How to use button functionality (placeholder)
howToUseBtn.addEventListener('click', () => {
    alert('How to use guide will be implemented in the next phase.\n\nFor now, click "Let\'s report" to start creating your ESG report!');
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        
        // Add smooth scroll animation (placeholder for future sections)
        const href = link.getAttribute('href');
        if (href === '#') {
            // Placeholder - scroll to top for now
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});

// Add navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.style.background = 'rgba(250, 252, 255, 0.95)';
        navbar.style.borderBottom = '1px solid rgba(229, 231, 235, 0.8)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 217, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(250, 252, 255, 0.9)';
        navbar.style.borderBottom = '1px solid var(--border-color)';
        navbar.style.boxShadow = 'none';
    }
});

// Add intersection observer for feature cards animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);
        }
    });
}, observerOptions);

// Initialize feature card animations
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    
    // Set initial state for animation
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        featureObserver.observe(card);
    });
});

// Add click ripple effect to buttons
function addRippleEffect(element) {
    element.addEventListener('click', function(event) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Add ripple effect to all buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(addRippleEffect);
    
    // Add ripple CSS
    const style = document.createElement('style');
    style.textContent = `
        .btn-primary, .btn-secondary {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Keyboard accessibility improvements
document.addEventListener('keydown', (event) => {
    // Tab navigation for modal
    if (reportModal.style.display === 'block') {
        const focusableElements = reportModal.querySelectorAll(
            'button, .report-card, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (event.key === 'Tab') {
            if (event.shiftKey) {
                if (document.activeElement === firstElement) {
                    event.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    event.preventDefault();
                    firstElement.focus();
                }
            }
        }
        
        // Enter key to select focused report card
        if (event.key === 'Enter' && document.activeElement.classList.contains('report-card')) {
            document.activeElement.click();
        }
    }
});

// Make report cards focusable
reportCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    
    // Add keyboard navigation
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.click();
        }
    });
});

// Performance optimization - debounce scroll events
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

// Apply debounced scroll handler - keep navbar dark
const debouncedScrollHandler = debounce(() => {
    const navbar = document.querySelector('.navbar');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Keep the navbar dark regardless of scroll position
    navbar.style.background = '#0F172A';
    navbar.style.borderBottom = '1px solid #1E293B';
    
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(15, 23, 42, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);
