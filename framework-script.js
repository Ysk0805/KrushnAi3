// DOM Elements
const frameworkCards = document.querySelectorAll('.framework-card');
const frameworkCheckboxes = document.querySelectorAll('.framework-checkbox input[type="checkbox"]');
const continueButton = document.getElementById('continue-to-upload');
const selectionCount = document.getElementById('selection-count');
const selectedReportTypeElement = document.getElementById('selected-report-type');
const backButton = document.getElementById('back-to-report-type');

// Selected frameworks array
let selectedFrameworks = [];

// Initialize page
function initializePage() {
    // Get selected report type from localStorage
    const reportType = localStorage.getItem('selectedReportType');
    if (reportType) {
        const displayName = getReportTypeDisplayName(reportType);
        selectedReportTypeElement.textContent = displayName.toLowerCase();
    }
    
    updateContinueButton();
}

// Helper function to get display name for report type
function getReportTypeDisplayName(value) {
    const displayNames = {
        'integrated-report': 'Integrated Report',
        'esg-sustainability': 'ESG/Sustainability Report',
        'brsr': 'Business Responsibility and Sustainability Report (BRSR)'
    };
    
    return displayNames[value] || value;
}

// Framework card click handlers
frameworkCards.forEach(card => {
    card.addEventListener('click', (event) => {
        // Don't trigger if clicking directly on checkbox
        if (event.target.type === 'checkbox') return;
        
        const checkbox = card.querySelector('input[type="checkbox"]');
        checkbox.checked = !checkbox.checked;
        
        // Trigger change event
        checkbox.dispatchEvent(new Event('change'));
    });
});

// Checkbox change handlers
frameworkCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', (event) => {
        const frameworkCard = event.target.closest('.framework-card');
        const frameworkType = frameworkCard.dataset.framework;
        
        if (event.target.checked) {
            // Add to selected frameworks
            if (!selectedFrameworks.includes(frameworkType)) {
                selectedFrameworks.push(frameworkType);
            }
            frameworkCard.classList.add('selected');
            
            // Add selection animation
            frameworkCard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                frameworkCard.style.transform = 'scale(1)';
            }, 150);
        } else {
            // Remove from selected frameworks
            selectedFrameworks = selectedFrameworks.filter(fw => fw !== frameworkType);
            frameworkCard.classList.remove('selected');
        }
        
        updateContinueButton();
        updateSelectionCount();
    });
});

// Update continue button state
function updateContinueButton() {
    if (selectedFrameworks.length > 0) {
        continueButton.disabled = false;
        continueButton.style.background = 'var(--primary-color)';
    } else {
        continueButton.disabled = true;
        continueButton.style.background = '#9CA3AF';
    }
}

// Update selection count display
function updateSelectionCount() {
    const count = selectedFrameworks.length;
    
    if (count === 0) {
        selectionCount.textContent = 'Select at least one framework to continue';
        selectionCount.classList.remove('active');
    } else if (count === 1) {
        selectionCount.textContent = '1 framework selected';
        selectionCount.classList.add('active');
    } else {
        selectionCount.textContent = `${count} frameworks selected`;
        selectionCount.classList.add('active');
    }
}

// Continue button functionality
continueButton.addEventListener('click', () => {
    if (selectedFrameworks.length > 0) {
        // Store selected frameworks
        localStorage.setItem('selectedFrameworks', JSON.stringify(selectedFrameworks));
        
        // Add loading state
        continueButton.textContent = 'Loading...';
        continueButton.disabled = true;
        
        // Get selected frameworks names for display
        const frameworkNames = selectedFrameworks.map(fw => {
            const frameworkDisplayNames = {
                'gri': 'GRI Standards',
                'sasb': 'SASB Standards',
                'tcfd': 'TCFD',
                'brsr': 'BRSR'
            };
            return frameworkDisplayNames[fw] || fw.toUpperCase();
        });
        
        // Simulate navigation to data upload page (placeholder)
        setTimeout(() => {
            alert(`Selected Frameworks: ${frameworkNames.join(', ')}\n\nNext: Data upload page will be implemented in the next phase.`);
            
            // Reset button state
            continueButton.innerHTML = `
                Continue to Data Upload
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `;
            continueButton.disabled = false;
        }, 1000);
    }
});

// Back button functionality
backButton.addEventListener('click', () => {
    // Navigate back to main page
    window.location.href = 'index.html';
});

// Keyboard accessibility
frameworkCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.click();
        }
    });
});

// Add ripple effect to framework cards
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

// Add ripple CSS
document.addEventListener('DOMContentLoaded', () => {
    frameworkCards.forEach(addRippleEffect);
    
    const style = document.createElement('style');
    style.textContent = `
        .framework-card {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            background: rgba(20, 184, 166, 0.3);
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
    
    // Initialize page
    initializePage();
});

// Performance optimization - debounce checkbox changes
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

// Handle browser back/forward navigation
window.addEventListener('popstate', () => {
    // Clear stored data if user navigates back
    localStorage.removeItem('selectedFrameworks');
});

// Auto-save selections to localStorage for persistence
function saveSelections() {
    localStorage.setItem('selectedFrameworks', JSON.stringify(selectedFrameworks));
}

// Load previous selections if available
function loadPreviousSelections() {
    const savedFrameworks = localStorage.getItem('selectedFrameworks');
    if (savedFrameworks) {
        try {
            const frameworks = JSON.parse(savedFrameworks);
            frameworks.forEach(fw => {
                const checkbox = document.getElementById(`${fw}-checkbox`);
                if (checkbox) {
                    checkbox.checked = true;
                    checkbox.dispatchEvent(new Event('change'));
                }
            });
        } catch (error) {
            console.log('Could not load previous selections:', error);
        }
    }
}

// Initialize previous selections after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(loadPreviousSelections, 100);
});
