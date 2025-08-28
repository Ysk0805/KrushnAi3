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

// SASB Modal Elements
const sasbCategoryModal = document.getElementById('sasb-category-modal');
const closeSasbModal = document.getElementById('close-sasb-modal');
const sasbCategoryCards = document.querySelectorAll('.sasb-category-card');
const sasbCategoryRadios = document.querySelectorAll('.sasb-category-radio input[type="radio"]');
const confirmSasbSelection = document.getElementById('confirm-sasb-category');
const sasbSelectionCount = document.getElementById('sasb-selection-count');

// SASB Industry Modal Elements
const sasbIndustryModal = document.getElementById('sasb-industry-modal');
const closeSasbIndustryModalBtn = document.getElementById('close-sasb-industry-modal');
const sasbIndustryTitle = document.getElementById('sasb-industry-title');
const sasbIndustrySubtitle = document.getElementById('sasb-industry-subtitle');
const sasbIndustriesGrid = document.getElementById('sasb-industries-grid');
const confirmSasbIndustrySelection = document.getElementById('confirm-sasb-industry');
const sasbIndustrySelectionCount = document.getElementById('sasb-industry-selection-count');

// State management
let selectedFrameworks = [];
let selectedReportType = '';
let selectedGriSector = null;
let selectedSasbCategory = null;
let selectedSasbIndustry = null;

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
    } else {
        // If no frameworks found, provide default for testing
        console.log('No frameworks found in localStorage, using defaults');
        selectedFrameworks = ['gri', 'sasb', 'tcfd'];
        // Save these defaults for consistency
        localStorage.setItem('selectedFrameworks', JSON.stringify(selectedFrameworks));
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
        frameworkCard.style.cursor = (frameworkKey === 'gri' || frameworkKey === 'sasb') ? 'pointer' : 'default';
        frameworkCard.innerHTML = `
            <div class="selected-framework-icon" style="background: ${config.gradient}">
                ${config.icon}
            </div>
            <div class="selected-framework-info">
                <h4>${config.name}</h4>
                <p>${config.description}</p>
            </div>
        `;
        
        // Add click handlers for framework-specific modals
        if (frameworkKey === 'gri') {
            frameworkCard.addEventListener('click', () => {
                openGriSectorModal();
            });
            frameworkCard.title = 'Click to select GRI sector standards';
        } else if (frameworkKey === 'sasb') {
            frameworkCard.addEventListener('click', () => {
                openSasbCategoryModal();
            });
            frameworkCard.title = 'Click to select SASB industry category';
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

// SASB Industries Database
const sasbIndustriesData = {
    'consumer-goods': [
        'Apparel, Accessories & Footwear',
        'Appliance Manufacturing',
        'Building Products & Furnishings',
        'E-Commerce',
        'Household & Personal Products',
        'Multiline and Specialty Retailers & Distributors',
        'Toys & Sporting Goods'
    ],
    'extractives-minerals': [
        'Coal Operations',
        'Construction Materials',
        'Iron & Steel Producers',
        'Metals & Mining',
        'Oil & Gas – Exploration & Production',
        'Oil & Gas – Midstream',
        'Oil & Gas – Refining & Marketing',
        'Oil & Gas – Services'
    ],
    'financials': [
        'Asset Management & Custody Activities',
        'Commercial Banks',
        'Consumer Finance',
        'Insurance',
        'Investment Banking & Brokerage',
        'Mortgage Finance',
        'Security & Commodity Exchanges'
    ],
    'food-beverage': [
        'Agricultural Products',
        'Alcoholic Beverages',
        'Food Retailers & Distributors',
        'Meat, Poultry & Dairy',
        'Non-Alcoholic Beverages',
        'Processed Foods',
        'Restaurants',
        'Tobacco'
    ],
    'health-care': [
        'Biotechnology & Pharmaceuticals',
        'Drug Retailers',
        'Health Care Delivery',
        'Health Care Distributors',
        'Managed Care',
        'Medical Equipment & Supplies'
    ],
    'infrastructure': [
        'Electric Utilities & Power Generators',
        'Engineering & Construction Services',
        'Gas Utilities & Distributors',
        'Home Builders',
        'Real Estate',
        'Real Estate Services',
        'Waste Management',
        'Water Utilities & Services'
    ],
    'renewable-resources': [
        'Biofuels',
        'Forestry Management',
        'Fuel Cells & Industrial Batteries',
        'Pulp & Paper Products',
        'Solar Technology & Project Developers',
        'Wind Technology & Project Developers'
    ],
    'resource-transformation': [
        'Aerospace & Defence',
        'Chemicals',
        'Containers & Packaging',
        'Electrical & Electronic Equipment',
        'Industrial Machinery & Goods'
    ],
    'services': [
        'Advertising & Marketing',
        'Casinos & Gaming',
        'Education',
        'Hotels & Lodging',
        'Leisure Facilities',
        'Media & Entertainment',
        'Professional & Commercial Services'
    ],
    'technology-communication': [
        'Electronic Manufacturing Services & Original Design Manufacturing',
        'Hardware',
        'Internet Media & Services',
        'Semiconductors',
        'Software & IT Services',
        'Telecommunication Services'
    ],
    'transportation': [
        'Air Freight & Logistics',
        'Airlines',
        'Auto Parts',
        'Car Rental & Leasing',
        'Cruise Lines',
        'Marine Transportation',
        'Rail Transportation',
        'Road Transportation'
    ]
};

// SASB Modal Functions
function openSasbCategoryModal() {
    sasbCategoryModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeSasbCategoryModal() {
    sasbCategoryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// SASB Industry Modal Functions
function openSasbIndustryModal(categoryType) {
    // Update modal title and subtitle
    const categoryDisplayNames = {
        'consumer-goods': 'Consumer Goods',
        'extractives-minerals': 'Extractives & Minerals Processing',
        'financials': 'Financials',
        'food-beverage': 'Food & Beverage',
        'health-care': 'Health Care',
        'infrastructure': 'Infrastructure',
        'renewable-resources': 'Renewable Resources & Alternative Energy',
        'resource-transformation': 'Resource Transformation',
        'services': 'Services',
        'technology-communication': 'Technology & Communication',
        'transportation': 'Transportation'
    };
    
    const categoryName = categoryDisplayNames[categoryType] || categoryType;
    sasbIndustryTitle.textContent = `${categoryName} Industries`;
    sasbIndustrySubtitle.textContent = `Select the specific industry within ${categoryName} that best represents your organization.`;
    
    // Load industries for this category
    loadSasbIndustries(categoryType);
    
    // Show modal
    sasbIndustryModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeSasbIndustryModal() {
    sasbIndustryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function loadSasbIndustries(categoryType) {
    const industries = sasbIndustriesData[categoryType] || [];
    
    // Clear existing industries
    sasbIndustriesGrid.innerHTML = '';
    
    // Reset state
    selectedSasbIndustry = null;
    updateSasbIndustryConfirmButton();
    updateSasbIndustrySelectionCount();
    
    // Create industry cards
    industries.forEach((industry, index) => {
        const industryCard = createSasbIndustryCard(industry, index, categoryType);
        sasbIndustriesGrid.appendChild(industryCard);
    });
}

function createSasbIndustryCard(industryName, index, categoryType) {
    const industryId = `${categoryType}-industry-${index}`;
    const industryValue = industryName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
    
    const cardDiv = document.createElement('div');
    cardDiv.className = 'sasb-industry-card';
    cardDiv.dataset.industry = industryValue;
    
    cardDiv.innerHTML = `
        <div class="sasb-industry-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M9 9H15" stroke="currentColor" stroke-width="2"/>
                <path d="M9 15H15" stroke="currentColor" stroke-width="2"/>
            </svg>
        </div>
        <div class="sasb-industry-content">
            <h4>${industryName}</h4>
        </div>
        <div class="sasb-industry-radio">
            <input type="radio" name="sasb-industry" id="${industryId}" value="${industryValue}" />
            <label for="${industryId}"></label>
        </div>
    `;
    
    // Add click handler
    cardDiv.addEventListener('click', (event) => {
        // Don't trigger if clicking directly on radio button
        if (event.target.type === 'radio') return;
        
        const radio = cardDiv.querySelector('input[type="radio"]');
        radio.checked = true;
        radio.dispatchEvent(new Event('change'));
    });
    
    // Add radio change handler
    const radio = cardDiv.querySelector('input[type="radio"]');
    radio.addEventListener('change', (event) => {
        if (event.target.checked) {
            // Remove selected class from all cards
            document.querySelectorAll('.sasb-industry-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to current card
            cardDiv.classList.add('selected');
            
            // Update state
            selectedSasbIndustry = {
                category: categoryType,
                industry: industryValue,
                industryName: industryName
            };
            
            // Add selection animation
            cardDiv.style.transform = 'scale(1.02)';
            setTimeout(() => {
                cardDiv.style.transform = 'scale(1)';
            }, 150);
            
            updateSasbIndustryConfirmButton();
            updateSasbIndustrySelectionCount();
        }
    });
    
    return cardDiv;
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

// SASB Modal Helper Functions
function updateSasbConfirmButton() {
    if (selectedSasbCategory) {
        confirmSasbSelection.disabled = false;
        confirmSasbSelection.style.background = 'var(--primary-color)';
    } else {
        confirmSasbSelection.disabled = true;
        confirmSasbSelection.style.background = '#9CA3AF';
    }
}

function updateSasbSelectionCount() {
    if (selectedSasbCategory) {
        const categoryDisplayNames = {
            'consumer-goods': 'Consumer Goods',
            'extractives-minerals': 'Extractives & Minerals Processing',
            'financials': 'Financials',
            'food-beverage': 'Food & Beverage',
            'health-care': 'Health Care',
            'infrastructure': 'Infrastructure',
            'renewable-resources': 'Renewable Resources & Alternative Energy',
            'resource-transformation': 'Resource Transformation',
            'services': 'Services',
            'technology-communication': 'Technology & Communication',
            'transportation': 'Transportation'
        };
        
        const categoryName = categoryDisplayNames[selectedSasbCategory] || selectedSasbCategory;
        sasbSelectionCount.textContent = `Selected: ${categoryName}`;
        sasbSelectionCount.classList.add('active');
    } else {
        sasbSelectionCount.textContent = 'Select a category to continue';
        sasbSelectionCount.classList.remove('active');
    }
}

// SASB Industry Modal Helper Functions
function updateSasbIndustryConfirmButton() {
    if (selectedSasbIndustry) {
        confirmSasbIndustrySelection.disabled = false;
        confirmSasbIndustrySelection.style.background = 'var(--primary-color)';
    } else {
        confirmSasbIndustrySelection.disabled = true;
        confirmSasbIndustrySelection.style.background = '#9CA3AF';
    }
}

function updateSasbIndustrySelectionCount() {
    if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
        sasbIndustrySelectionCount.textContent = `Selected: ${selectedSasbIndustry.industryName}`;
        sasbIndustrySelectionCount.classList.add('active');
    } else {
        sasbIndustrySelectionCount.textContent = 'Select an industry to continue';
        sasbIndustrySelectionCount.classList.remove('active');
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

// SASB Modal Event Listeners
closeSasbModal.addEventListener('click', closeSasbCategoryModal);

// Close SASB modal when clicking outside
sasbCategoryModal.addEventListener('click', (event) => {
    if (event.target === sasbCategoryModal) {
        closeSasbCategoryModal();
    }
});

// Close SASB modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sasbCategoryModal.style.display === 'block') {
        closeSasbCategoryModal();
    }
});

// SASB Category card click handlers
sasbCategoryCards.forEach(card => {
    card.addEventListener('click', (event) => {
        // Don't trigger if clicking directly on radio button
        if (event.target.type === 'radio') return;
        
        const radio = card.querySelector('input[type="radio"]');
        radio.checked = true;
        
        // Trigger change event
        radio.dispatchEvent(new Event('change'));
    });
});

// SASB Category radio button change handlers
sasbCategoryRadios.forEach(radio => {
    radio.addEventListener('change', (event) => {
        if (event.target.checked) {
            // Remove selected class from all cards
            sasbCategoryCards.forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to current card
            const categoryCard = event.target.closest('.sasb-category-card');
            const categoryType = categoryCard.dataset.category;
            
            selectedSasbCategory = categoryType;
            categoryCard.classList.add('selected');
            
            // Add selection animation
            categoryCard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                categoryCard.style.transform = 'scale(1)';
            }, 150);
            
            updateSasbConfirmButton();
            updateSasbSelectionCount();
        }
    });
});

// Confirm SASB selection
confirmSasbSelection.addEventListener('click', () => {
    if (selectedSasbCategory) {
        // Close category modal
        closeSasbCategoryModal();
        
        // Open industry modal
        setTimeout(() => {
            openSasbIndustryModal(selectedSasbCategory);
        }, 300);
    }
});

// SASB Industry Modal Event Listeners
closeSasbIndustryModalBtn.addEventListener('click', closeSasbIndustryModal);

// Close SASB industry modal when clicking outside
sasbIndustryModal.addEventListener('click', (event) => {
    if (event.target === sasbIndustryModal) {
        closeSasbIndustryModal();
    }
});

// Close SASB industry modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sasbIndustryModal.style.display === 'block') {
        closeSasbIndustryModal();
    }
});

// Confirm SASB industry selection
confirmSasbIndustrySelection.addEventListener('click', () => {
    if (selectedSasbIndustry) {
        // Store selected SASB category and industry
        localStorage.setItem('selectedSasbCategory', selectedSasbCategory);
        localStorage.setItem('selectedSasbIndustry', JSON.stringify(selectedSasbIndustry));
        
        // Close modal
        closeSasbIndustryModal();
        
        // Show confirmation
        const categoryDisplayNames = {
            'consumer-goods': 'Consumer Goods',
            'extractives-minerals': 'Extractives & Minerals Processing',
            'financials': 'Financials',
            'food-beverage': 'Food & Beverage',
            'health-care': 'Health Care',
            'infrastructure': 'Infrastructure',
            'renewable-resources': 'Renewable Resources & Alternative Energy',
            'resource-transformation': 'Resource Transformation',
            'services': 'Services',
            'technology-communication': 'Technology & Communication',
            'transportation': 'Transportation'
        };
        
        const categoryName = categoryDisplayNames[selectedSasbCategory] || selectedSasbCategory;
        alert(`SASB Selection Complete!\n\nCategory: ${categoryName}\nIndustry: ${selectedSasbIndustry.industryName}\n\nYour SASB standards have been configured.`);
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

