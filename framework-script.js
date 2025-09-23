// DOM Elements
let frameworkCards;
let frameworkCheckboxes;
const continueButton = document.getElementById('continue-to-upload');
const selectionCount = document.getElementById('selection-count');
const selectedReportTypeElement = document.getElementById('selected-report-type');
const backButton = document.getElementById('back-to-report-type');

// Selected frameworks array
let selectedFrameworks = [];

// Initialize page
function initializePage() {
    // Get selected report type from localStorage
    const rt = localStorage.getItem('selectedReportType');
    if (rt) {
        const displayName = getReportTypeDisplayName(rt);
        selectedReportTypeElement.textContent = displayName.toLowerCase();
    }
    
    updateContinueButton();
    // If reportType is TCFD, restrict frameworks to TCFD, IFRS S1, IFRS S2
    const reportType = rt;
    if (reportType === 'tcfd') {
        const allowed = new Set(['ifrs-s1','ifrs-s2','tcfd']);
        document.querySelectorAll('.framework-card').forEach(card => {
            const type = card.dataset.framework;
            if (!allowed.has(type)) {
                card.style.display = 'none';
            }
        });
        // If TCFD framework card doesn't exist yet, create a placeholder tile for selection
        if (!document.querySelector('[data-framework="tcfd"]')) {
            const grid = document.querySelector('.framework-grid');
            const card = document.createElement('div');
            card.className = 'framework-card';
            card.dataset.framework = 'tcfd';
            card.innerHTML = `
                <div class="framework-card-header">
                    <div class="framework-icon" style="background: linear-gradient(135deg,#0ea5e9 0%, #2563eb 100%); color:white; display:flex; align-items:center; justify-content:center;">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/>
                            <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div class="framework-checkbox">
                        <input type="checkbox" id="tcfd-checkbox" />
                        <label for="tcfd-checkbox"></label>
                    </div>
                </div>
                <div class="framework-content">
                    <h3 class="framework-name">Task Force on Climate-related Financial Disclosures (TCFD)</h3>
                    <p class="framework-description">TCFD recommendations for climate-related financial disclosure.</p>
                    <div class="framework-tags">
                        <span class="framework-tag">Climate</span>
                        <span class="framework-tag">Disclosure</span>
                    </div>
                </div>`;
            grid.prepend(card);
            // Basic checkbox binding for the added card
            const checkbox = card.querySelector('#tcfd-checkbox');
            if (checkbox) {
                checkbox.addEventListener('change', (event) => {
                    if (event.target.checked) {
                        if (!selectedFrameworks.includes('tcfd')) selectedFrameworks.push('tcfd');
                        card.classList.add('selected');
                        addUnselectButton(card, 'tcfd');
                    } else {
                        selectedFrameworks = selectedFrameworks.filter(fw => fw !== 'tcfd');
                        card.classList.remove('selected');
                        removeUnselectButton(card);
                    }
                    updateContinueButton();
                    updateSelectionCount();
                });
            }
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

// Setup event handlers
function setupEventHandlers() {
    // Get DOM elements
    frameworkCards = document.querySelectorAll('.framework-card');
    frameworkCheckboxes = document.querySelectorAll('.framework-checkbox input[type="checkbox"]');
    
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
                
                // Add unselect functionality
                addUnselectButton(frameworkCard, frameworkType);
            } else {
                // Remove from selected frameworks
                selectedFrameworks = selectedFrameworks.filter(fw => fw !== frameworkType);
                frameworkCard.classList.remove('selected');
                
                // Remove unselect button
                removeUnselectButton(frameworkCard);
            }
            
            updateContinueButton();
            updateSelectionCount();
        });
    });
}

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

// Add unselect button to framework card
function addUnselectButton(frameworkCard, frameworkType) {
    // Check if unselect button already exists
    if (frameworkCard.querySelector('.unselect-button')) {
        return;
    }
    
    const unselectButton = document.createElement('button');
    unselectButton.className = 'unselect-button';
    unselectButton.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `;
    unselectButton.title = 'Unselect framework';
    
    // Add click handler
    unselectButton.addEventListener('click', (e) => {
        e.stopPropagation();
        const checkbox = frameworkCard.querySelector('input[type="checkbox"]');
        checkbox.checked = false;
        checkbox.dispatchEvent(new Event('change'));
    });
    
    // Add to framework card header
    const cardHeader = frameworkCard.querySelector('.framework-card-header');
    cardHeader.appendChild(unselectButton);
}

// Remove unselect button from framework card
function removeUnselectButton(frameworkCard) {
    const unselectButton = frameworkCard.querySelector('.unselect-button');
    if (unselectButton) {
        unselectButton.remove();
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
                'ungc': 'UN Global Compact Principles (UNGC)',
                'sdgs': 'Sustainable Development Goals (SDGs) Principles',
                'ifrs-s1': 'IFRS S1',
                'ifrs-s2': 'IFRS S2',
                'tcfd': 'Task Force on Climate-related Financial Disclosures (TCFD)'
            };
            return frameworkDisplayNames[fw] || fw.toUpperCase();
        });
        
        // Navigate to data upload page
        setTimeout(() => {
            window.location.href = 'data-upload.html';
        }, 1000);
    }
});

// Back button functionality
backButton.addEventListener('click', () => {
    // Navigate back to main page
    window.location.href = 'index.html';
});

// Keyboard accessibility
function setupKeyboardAccessibility() {
    frameworkCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                card.click();
            }
        });
    });
}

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

// Add ripple CSS and initialize
document.addEventListener('DOMContentLoaded', () => {
    // Setup event handlers first
    setupEventHandlers();
    
    // Debug: Check if all cards are found
    console.log('Framework cards found:', frameworkCards.length);
    frameworkCards.forEach((card, index) => {
        console.log(`Card ${index}:`, card.dataset.framework);
    });
    
    // Add ripple effects
    frameworkCards.forEach(addRippleEffect);
    
    // Setup keyboard accessibility
    setupKeyboardAccessibility();
    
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
