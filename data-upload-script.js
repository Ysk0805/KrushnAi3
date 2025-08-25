// DOM Elements
const selectedFrameworksDisplay = document.getElementById('selected-frameworks-display');
const selectedReportTypeElement = document.getElementById('selected-report-type');
const backButton = document.getElementById('back-to-frameworks');

// GRI Modal Elements
const griSectorModal = document.getElementById('gri-sector-modal');
const closeGriModal = document.getElementById('close-gri-modal');
const griSectorCards = document.querySelectorAll('.gri-sector-card');
const griSectorRadios = document.querySelectorAll('.gri-sector-radio input[type="radio"]');
const confirmGriSelection = document.getElementById('confirm-gri-sectors');
const griSelectionCount = document.getElementById('gri-selection-count');

// State management
let selectedFrameworks = [];
let selectedReportType = '';
let selectedGriSector = null;

// Framework display configurations
const frameworkConfigs = {
    'gri': {
        name: 'GRI Standards',
        description: 'Global Reporting Initiative',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="3" fill="currentColor"/>
                <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>`,
        gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)'
    },
    'sasb': {
        name: 'SASB Standards',
        description: 'Sustainability Accounting Standards Board',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/>
                <line x1="9" y1="9" x2="15" y2="9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <line x1="9" y1="15" x2="12" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>`,
        gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)'
    },
    'tcfd': {
        name: 'TCFD',
        description: 'Task Force on Climate-related Financial Disclosures',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 15V9C3 6.79086 4.79086 5 7 5H17C19.2091 5 21 6.79086 21 9V15C21 17.2091 19.2091 19 17 19H7C4.79086 19 3 17.2091 3 15Z" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M12 8V16M8 12H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
              </svg>`,
        gradient: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)'
    },

};

// Initialize page
function initializePage() {
    loadSelectedData();
    displaySelectedFrameworks();
}

// Load selected data from localStorage
function loadSelectedData() {
    // Get selected report type
    selectedReportType = localStorage.getItem('selectedReportType') || '';
    if (selectedReportType && selectedReportTypeElement) {
        const displayName = getReportTypeDisplayName(selectedReportType);
        selectedReportTypeElement.textContent = displayName.toLowerCase();
    }
    
    // Get selected frameworks
    const savedFrameworks = localStorage.getItem('selectedFrameworks');
    if (savedFrameworks) {
        try {
            selectedFrameworks = JSON.parse(savedFrameworks);
        } catch (error) {
            console.log('Could not load selected frameworks:', error);
            selectedFrameworks = [];
        }
    }
}

// Display selected frameworks
function displaySelectedFrameworks() {
    if (!selectedFrameworksDisplay) return;
    
    selectedFrameworksDisplay.innerHTML = '';
    
    if (selectedFrameworks.length === 0) {
        selectedFrameworksDisplay.innerHTML = '<p style="color: #6B7280; text-align: center;">No frameworks selected</p>';
        return;
    }
    
    selectedFrameworks.forEach(frameworkKey => {
        const config = frameworkConfigs[frameworkKey];
        if (!config) return;
        
        const frameworkCard = document.createElement('div');
        frameworkCard.className = 'selected-framework-card';
        frameworkCard.style.cursor = frameworkKey === 'gri' ? 'pointer' : 'default';
        frameworkCard.innerHTML = `
            <div class="selected-framework-icon" style="background: ${config.gradient}">
                ${config.icon}
            </div>
            <div class="selected-framework-info">
                <h4>${config.name}</h4>
                <p>${config.description}</p>
            </div>
        `;
        
        // Add click handler for GRI to open sector selection
        if (frameworkKey === 'gri') {
            frameworkCard.addEventListener('click', () => {
                openGriSectorModal();
            });
            frameworkCard.title = 'Click to select GRI sector standards';
        }
        
        selectedFrameworksDisplay.appendChild(frameworkCard);
    });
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





// GRI Modal Functions
function openGriSectorModal() {
    griSectorModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeGriSectorModal() {
    griSectorModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateGriConfirmButton() {
    if (selectedGriSector) {
        confirmGriSelection.disabled = false;
        confirmGriSelection.style.background = 'var(--primary-color)';
    } else {
        confirmGriSelection.disabled = true;
        confirmGriSelection.style.background = '#9CA3AF';
    }
}

function updateGriSelectionCount() {
    if (selectedGriSector) {
        const sectorDisplayNames = {
            'general': 'General Sectors',
            'oil-gas': 'Oil and Gas Sector',
            'coal': 'Coal Sector',
            'agriculture': 'Agriculture, Aquaculture and Fishing Sectors',
            'mining': 'Mining Sector'
        };
        
        const sectorName = sectorDisplayNames[selectedGriSector] || selectedGriSector;
        griSelectionCount.textContent = `Selected: ${sectorName}`;
        griSelectionCount.classList.add('active');
    } else {
        griSelectionCount.textContent = 'Select a sector to continue';
        griSelectionCount.classList.remove('active');
    }
}

// GRI Modal Event Listeners
closeGriModal.addEventListener('click', closeGriSectorModal);

// Close modal when clicking outside
griSectorModal.addEventListener('click', (event) => {
    if (event.target === griSectorModal) {
        closeGriSectorModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && griSectorModal.style.display === 'block') {
        closeGriSectorModal();
    }
});

// GRI Sector card click handlers
griSectorCards.forEach(card => {
    card.addEventListener('click', (event) => {
        // Don't trigger if clicking directly on radio button
        if (event.target.type === 'radio') return;
        
        const radio = card.querySelector('input[type="radio"]');
        radio.checked = true;
        
        // Trigger change event
        radio.dispatchEvent(new Event('change'));
    });
});

// GRI Sector radio button change handlers
griSectorRadios.forEach(radio => {
    radio.addEventListener('change', (event) => {
        if (event.target.checked) {
            // Remove selected class from all cards
            griSectorCards.forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to current card
            const sectorCard = event.target.closest('.gri-sector-card');
            const sectorType = sectorCard.dataset.sector;
            
            selectedGriSector = sectorType;
            sectorCard.classList.add('selected');
            
            // Add selection animation
            sectorCard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                sectorCard.style.transform = 'scale(1)';
            }, 150);
            
            updateGriConfirmButton();
            updateGriSelectionCount();
        }
    });
});

// Confirm GRI selection
confirmGriSelection.addEventListener('click', () => {
    if (selectedGriSector) {
        // Store selected GRI sector
        localStorage.setItem('selectedGriSector', selectedGriSector);
        
        // Close modal
        closeGriSectorModal();
        
        // Show confirmation
        const sectorDisplayNames = {
            'general': 'General Sectors',
            'oil-gas': 'Oil and Gas Sector',
            'coal': 'Coal Sector',
            'agriculture': 'Agriculture, Aquaculture and Fishing Sectors',
            'mining': 'Mining Sector'
        };
        
        const sectorName = sectorDisplayNames[selectedGriSector] || selectedGriSector;
        alert(`GRI Sector Selected: ${sectorName}\n\nYour GRI sector standard has been configured.`);
        
        // Redirect to questionnaire page after a short delay
        setTimeout(() => {
            window.location.href = 'gri-questionnaire.html';
        }, 1500);
    }
});

// Back button functionality
backButton.addEventListener('click', () => {
    window.location.href = 'framework-selection.html';
});



// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializePage();
});

