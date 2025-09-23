// DOM Elements
const selectedFrameworksDisplay = document.getElementById('selected-frameworks-display');
const selectedReportTypeElement = document.getElementById('selected-report-type');
const backButton = document.getElementById('back-to-frameworks');
// PDF Upload elements
const pdfInput = document.getElementById('pdf-file-input');
const pdfButton = document.getElementById('pdf-file-button');
const pdfList = document.getElementById('pdf-list');
const pdfUploadHint = document.getElementById('pdf-upload-hint');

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
    'ifrs-s2': {
        name: 'IFRS S2',
        description: 'International Financial Reporting Standards for climate-related disclosures',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="18" cy="6" r="3" fill="currentColor"/>
                <text x="18" y="9" text-anchor="middle" font-size="6" fill="white">2</text>
              </svg>`,
        gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)'
    },
    'tcfd': {
        name: 'Task Force on Climate-related Financial Disclosures (TCFD)',
        description: 'TCFD recommendations for climate-related financial disclosure',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>`,
        gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)'
    },
    'ungc': {
        name: 'UN Global Compact Principles (UNGC)',
        description: 'Ten principles on human rights, labour, environment, anti-corruption',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M5.6 18.4L7 17M17 7L18.4 5.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>`,
        gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)'
    },
    'sdgs': {
        name: 'Sustainable Development Goals (SDGs) Principles',
        description: '17 UN goals for global sustainable development and impact measurement',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="12" r="3" fill="currentColor"/>
              </svg>`,
        gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
    },
    'ifrs-s1': {
        name: 'IFRS S1',
        description: 'International Financial Reporting Standards for sustainability-related financial disclosures',
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/>
                <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="18" cy="6" r="3" fill="currentColor"/>
              </svg>`,
        gradient: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)'
    }

};

// Initialize page
function initializePage() {
    loadSelectedData();
    displaySelectedFrameworks();
    initPdfUpload();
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
            // If TCFD report, restrict to allowed set
            if (selectedReportType === 'tcfd') {
                const allowed = new Set(['tcfd','ifrs-s1','ifrs-s2']);
                selectedFrameworks = selectedFrameworks.filter(fw => allowed.has(fw));
            }
        } catch (error) {
            console.log('Could not load selected frameworks:', error);
            selectedFrameworks = [];
        }
    } else {
        // Provide sensible defaults based on report type (for safety)
        if (selectedReportType === 'tcfd') {
            selectedFrameworks = ['tcfd', 'ifrs-s1', 'ifrs-s2'];
        } else {
            selectedFrameworks = ['gri', 'sasb', 'ifrs-s1'];
        }
        localStorage.setItem('selectedFrameworks', JSON.stringify(selectedFrameworks));
    }
}

// Display selected frameworks
function displaySelectedFrameworks() {
    if (!selectedFrameworksDisplay) return;
    
    selectedFrameworksDisplay.innerHTML = '';
    
    // If TCFD report, restrict view to allowed frameworks only
    let frameworksToShow = selectedFrameworks;
    const rt = localStorage.getItem('selectedReportType');
    if (rt === 'tcfd') {
        const allowed = new Set(['tcfd','ifrs-s1','ifrs-s2']);
        frameworksToShow = selectedFrameworks.filter(fw => allowed.has(fw));
    }
    
    if (frameworksToShow.length === 0) {
        selectedFrameworksDisplay.innerHTML = '<p style="color: #6B7280; text-align: center;">No frameworks selected</p>';
        return;
    }
    
    frameworksToShow.forEach(frameworkKey => {
        const config = frameworkConfigs[frameworkKey];
        if (!config) return;
        
        const frameworkCard = document.createElement('div');
        frameworkCard.className = 'selected-framework-card';
        frameworkCard.style.cursor = (frameworkKey === 'gri' || frameworkKey === 'sasb' || frameworkKey === 'ungc' || frameworkKey === 'sdgs' || frameworkKey === 'ifrs-s1' || frameworkKey === 'ifrs-s2' || frameworkKey === 'tcfd') ? 'pointer' : 'default';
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
        } else if (frameworkKey === 'ungc') {
            frameworkCard.addEventListener('click', () => {
                window.location.href = 'ungc-questionnaire.html';
            });
            frameworkCard.title = 'Click to open UNGC questionnaire';
        } else if (frameworkKey === 'sdgs') {
            frameworkCard.addEventListener('click', () => {
                window.location.href = 'sdgs-questionnaire.html';
            });
            frameworkCard.title = 'Click to open SDGs questionnaire';
        } else if (frameworkKey === 'ifrs-s1') {
            frameworkCard.addEventListener('click', () => {
                window.location.href = 'ifrs-s1-questionnaire.html';
            });
            frameworkCard.title = 'Click to open IFRS S1 questionnaire';
        } else if (frameworkKey === 'ifrs-s2') {
            frameworkCard.addEventListener('click', () => {
                window.location.href = 'ifrs-s2-questionnaire.html';
            });
            frameworkCard.title = 'Click to open IFRS S2 questionnaire';
        } else if (frameworkKey === 'tcfd') {
            frameworkCard.addEventListener('click', () => {
                window.location.href = 'tcfd-questionnaire.html';
            });
            frameworkCard.title = 'Click to open TCFD questionnaire';
        }
        
        selectedFrameworksDisplay.appendChild(frameworkCard);
    });
    
    // Add Additional Questions tab
    addAdditionalQuestionsTab();
}

// ================= PDF Upload =================
function initPdfUpload() {
    if (!pdfInput || !pdfButton || !pdfList || !pdfUploadHint) return;
    // restore from localStorage (names only)
    const saved = JSON.parse(localStorage.getItem('supportingPdfs') || '[]');
    renderPdfList(saved);
    pdfUploadHint.textContent = `${saved.length}/5 selected`;

    pdfButton.addEventListener('click', () => pdfInput.click());
    pdfInput.addEventListener('change', () => {
        const files = Array.from(pdfInput.files || []);
        let current = JSON.parse(localStorage.getItem('supportingPdfs') || '[]');
        for (const f of files) {
            if (current.length >= 5) break;
            if (f.type !== 'application/pdf') continue;
            if (f.size > 10 * 1024 * 1024) continue; // 10MB limit
            current.push({ name: f.name, size: f.size, lastModified: f.lastModified });
        }
        localStorage.setItem('supportingPdfs', JSON.stringify(current));
        renderPdfList(current);
        pdfUploadHint.textContent = `${current.length}/5 selected`;
        pdfInput.value = '';
    });
}

function renderPdfList(items) {
    pdfList.innerHTML = '';
    items.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'selected-framework-card';
        card.innerHTML = `
            <div class="selected-framework-icon" style="background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="2"/>
                    <path d="M14 2v6h6" stroke="currentColor" stroke-width="2"/>
                </svg>
            </div>
            <div class="selected-framework-info">
                <h4 title="${item.name}">${item.name}</h4>
                <p>${(item.size/1024/1024).toFixed(2)} MB</p>
                <div style="margin-top:0.5rem; display:flex; gap:0.5rem;">
                    <button class="btn-join" style="padding:0.35rem 0.75rem;" onclick="removePdf(${idx})">Remove</button>
                </div>
            </div>`;
        pdfList.appendChild(card);
    });
}

window.removePdf = function(idx){
    const items = JSON.parse(localStorage.getItem('supportingPdfs') || '[]');
    items.splice(idx,1);
    localStorage.setItem('supportingPdfs', JSON.stringify(items));
    renderPdfList(items);
    if (pdfUploadHint) pdfUploadHint.textContent = `${items.length}/5 selected`;
}

// Function to add Additional Questions tab
function addAdditionalQuestionsTab() {
    const additionalQuestionsCard = document.createElement('div');
    additionalQuestionsCard.className = 'selected-framework-card additional-questions-card';
    additionalQuestionsCard.style.cursor = 'pointer';
    additionalQuestionsCard.innerHTML = `
        <div class="selected-framework-icon" style="background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
        <div class="selected-framework-info">
            <h4>Additional Questions</h4>
            <p>Add and answer your own custom questions for comprehensive reporting</p>
        </div>
    `;
    
    additionalQuestionsCard.title = 'Click to open Additional Questions';
    additionalQuestionsCard.addEventListener('click', () => {
        window.location.href = 'additional-questions.html';
    });
    
    selectedFrameworksDisplay.appendChild(additionalQuestionsCard);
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
        'Automobiles',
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
        
        // Show confirmation
        alert(`SASB Selection Complete!\n\nCategory: ${categoryName}\nIndustry: ${selectedSasbIndustry.industryName}\n\nYour SASB standards have been configured.`);
        
        // Navigate to appropriate SASB questionnaire based on industry
        if (selectedSasbCategory === 'consumer-goods') {
            let questionnaireUrl = 'sasb-questionnaire.html'; // Default to Apparel
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Apparel, Accessories & Footwear':
                        questionnaireUrl = 'sasb-questionnaire.html';
                        break;
                    case 'Appliance Manufacturing':
                        questionnaireUrl = 'sasb-appliance-manufacturing-questionnaire.html';
                        break;
                    case 'Building Products & Furnishings':
                        questionnaireUrl = 'sasb-building-products-furnishings-questionnaire.html';
                        break;
                    case 'E-Commerce':
                        questionnaireUrl = 'sasb-ecommerce-questionnaire.html';
                        break;
                    case 'Household & Personal Products':
                        questionnaireUrl = 'sasb-household-personal-products-questionnaire.html';
                        break;
                    case 'Multiline and Specialty Retailers & Distributors':
                        questionnaireUrl = 'sasb-multiline-specialty-retailers-questionnaire.html';
                        break;
                    case 'Toys & Sporting Goods':
                        questionnaireUrl = 'sasb-toys-sporting-goods-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'sasb-questionnaire.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'extractives-minerals') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Coal Operations':
                        questionnaireUrl = 'sasb-coal-operations-questionnaire.html';
                        break;
                    case 'Construction Materials':
                        questionnaireUrl = 'sasb-construction-materials-questionnaire.html';
                        break;
                    case 'Iron & Steel Producers':
                        questionnaireUrl = 'sasb-iron-steel-producers-questionnaire.html';
                        break;
                    case 'Metals & Mining':
                        questionnaireUrl = 'sasb-metals-mining-questionnaire.html';
                        break;
                    case 'Oil & Gas – Exploration & Production':
                        questionnaireUrl = 'sasb-oil-gas-exploration-production-questionnaire.html';
                        break;
                    case 'Oil & Gas – Midstream':
                        questionnaireUrl = 'sasb-oil-gas-midstream-questionnaire.html';
                        break;
                    case 'Oil & Gas – Refining & Marketing':
                        questionnaireUrl = 'sasb-oil-gas-refining-marketing-questionnaire.html';
                        break;
                    case 'Oil & Gas – Services':
                        questionnaireUrl = 'sasb-oil-gas-services-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'financials') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Asset Management & Custody Activities':
                        questionnaireUrl = 'sasb-asset-management-custody-questionnaire.html';
                        break;
                    case 'Commercial Banks':
                        questionnaireUrl = 'sasb-commercial-banks-questionnaire.html';
                        break;
                    case 'Consumer Finance':
                        questionnaireUrl = 'sasb-consumer-finance-questionnaire.html';
                        break;
                    case 'Insurance':
                        questionnaireUrl = 'sasb-insurance-questionnaire.html';
                        break;
                    case 'Investment Banking & Brokerage':
                        questionnaireUrl = 'sasb-investment-banking-questionnaire.html';
                        break;
                    case 'Mortgage Finance':
                        questionnaireUrl = 'sasb-mortgage-finance-questionnaire.html';
                        break;
                    case 'Security & Commodity Exchanges':
                        questionnaireUrl = 'sasb-security-exchanges-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'food-beverage') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Agricultural Products':
                        questionnaireUrl = 'sasb-agricultural-products-questionnaire.html';
                        break;
                    case 'Alcoholic Beverages':
                        questionnaireUrl = 'sasb-alcoholic-beverages-questionnaire.html';
                        break;
                    case 'Food Retailers & Distributors':
                        questionnaireUrl = 'sasb-food-retailers-questionnaire.html';
                        break;
                    case 'Meat, Poultry & Dairy':
                        questionnaireUrl = 'sasb-meat-poultry-questionnaire.html';
                        break;
                    case 'Non-Alcoholic Beverages':
                        questionnaireUrl = 'sasb-non-alcoholic-questionnaire.html';
                        break;
                    case 'Processed Foods':
                        questionnaireUrl = 'sasb-processed-foods-questionnaire.html';
                        break;
                    case 'Restaurants':
                        questionnaireUrl = 'sasb-restaurants-questionnaire.html';
                        break;
                    case 'Tobacco':
                        questionnaireUrl = 'sasb-tobacco-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'health-care') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Biotechnology & Pharmaceuticals':
                        questionnaireUrl = 'sasb-biotech-pharma-questionnaire.html';
                        break;
                    case 'Drug Retailers':
                        questionnaireUrl = 'sasb-drug-retailers-questionnaire.html';
                        break;
                    case 'Health Care Delivery':
                        questionnaireUrl = 'sasb-health-care-delivery-questionnaire.html';
                        break;
                    case 'Health Care Distributors':
                        questionnaireUrl = 'sasb-health-care-distributors-questionnaire.html';
                        break;
                    case 'Managed Care':
                        questionnaireUrl = 'sasb-managed-care-questionnaire.html';
                        break;
                    case 'Medical Equipment & Supplies':
                        questionnaireUrl = 'sasb-medical-equipment-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'infrastructure') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Electric Utilities & Power Generators':
                        questionnaireUrl = 'sasb-electric-utilities-questionnaire.html';
                        break;
                    case 'Engineering & Construction Services':
                        questionnaireUrl = 'sasb-engineering-construction-questionnaire.html';
                        break;
                    case 'Gas Utilities & Distributors':
                        questionnaireUrl = 'sasb-gas-utilities-questionnaire.html';
                        break;
                    case 'Home Builders':
                        questionnaireUrl = 'sasb-home-builders-questionnaire.html';
                        break;
                    case 'Real Estate Services':
                        questionnaireUrl = 'sasb-real-estate-services-questionnaire.html';
                        break;
                    case 'Real Estate':
                        questionnaireUrl = 'sasb-real-estate-questionnaire.html';
                        break;
                    case 'Waste Management':
                        questionnaireUrl = 'sasb-waste-management-questionnaire.html';
                        break;
                    case 'Water Utilities & Services':
                        questionnaireUrl = 'sasb-water-utilities-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'renewable-resources') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Biofuels':
                        questionnaireUrl = 'sasb-biofuels-questionnaire.html';
                        break;
                    case 'Forestry Management':
                        questionnaireUrl = 'sasb-forestry-management-questionnaire.html';
                        break;
                    case 'Fuel Cells & Industrial Batteries':
                        questionnaireUrl = 'sasb-fuel-cells-batteries-questionnaire.html';
                        break;
                    case 'Pulp & Paper Products':
                        questionnaireUrl = 'sasb-pulp-paper-questionnaire.html';
                        break;
                    case 'Solar Technology & Project Developers':
                        questionnaireUrl = 'sasb-solar-technology-questionnaire.html';
                        break;
                    case 'Wind Technology & Project Developers':
                        questionnaireUrl = 'sasb-wind-technology-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'resource-transformation') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Aerospace & Defence':
                        questionnaireUrl = 'sasb-aerospace-defence-questionnaire.html';
                        break;
                    case 'Chemicals':
                        questionnaireUrl = 'sasb-chemicals-questionnaire.html';
                        break;
                    case 'Containers & Packaging':
                        questionnaireUrl = 'sasb-containers-packaging-questionnaire.html';
                        break;
                    case 'Electrical & Electronic Equipment':
                        questionnaireUrl = 'sasb-electrical-electronic-equipment-questionnaire.html';
                        break;
                    case 'Industrial Machinery & Goods':
                        questionnaireUrl = 'sasb-industrial-machinery-goods-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'services') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Advertising & Marketing':
                        questionnaireUrl = 'sasb-advertising-marketing-questionnaire.html';
                        break;
                    case 'Casinos & Gaming':
                        questionnaireUrl = 'sasb-casinos-gaming-questionnaire.html';
                        break;
                    case 'Education':
                        questionnaireUrl = 'sasb-education-questionnaire.html';
                        break;
                    case 'Hotels & Lodging':
                        questionnaireUrl = 'sasb-hotels-lodging-questionnaire.html';
                        break;
                    case 'Leisure Facilities':
                        questionnaireUrl = 'sasb-leisure-facilities-questionnaire.html';
                        break;
                    case 'Media & Entertainment':
                        questionnaireUrl = 'sasb-media-entertainment-questionnaire.html';
                        break;
                    case 'Professional & Commercial Services':
                        questionnaireUrl = 'sasb-professional-services-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'technology-communication') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Electronic Manufacturing Services & Original Design Manufacturing':
                        questionnaireUrl = 'sasb-electronic-manufacturing-questionnaire.html';
                        break;
                    case 'Hardware':
                        questionnaireUrl = 'sasb-hardware-questionnaire.html';
                        break;
                    case 'Internet Media & Services':
                        questionnaireUrl = 'sasb-internet-media-questionnaire.html';
                        break;
                    case 'Semiconductors':
                        questionnaireUrl = 'sasb-semiconductors-questionnaire.html';
                        break;
                    case 'Software & IT Services':
                        questionnaireUrl = 'sasb-software-it-questionnaire.html';
                        break;
                    case 'Telecommunication Services':
                        questionnaireUrl = 'sasb-telecom-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else if (selectedSasbCategory === 'transportation') {
            let questionnaireUrl = 'data-upload.html'; // Default fallback
            
            if (selectedSasbIndustry && selectedSasbIndustry.industryName) {
                switch (selectedSasbIndustry.industryName) {
                    case 'Air Freight & Logistics':
                        questionnaireUrl = 'sasb-air-freight-questionnaire.html';
                        break;
                    case 'Airlines':
                        questionnaireUrl = 'sasb-airlines-questionnaire.html';
                        break;
                    case 'Automobiles':
                        questionnaireUrl = 'sasb-automobiles-questionnaire.html';
                        break;
                    case 'Auto Parts':
                        questionnaireUrl = 'sasb-auto-parts-questionnaire.html';
                        break;
                    case 'Car Rental & Leasing':
                        questionnaireUrl = 'sasb-car-rental-questionnaire.html';
                        break;
                    case 'Cruise Lines':
                        questionnaireUrl = 'sasb-cruise-lines-questionnaire.html';
                        break;
                    case 'Marine Transportation':
                        questionnaireUrl = 'sasb-marine-transport-questionnaire.html';
                        break;
                    case 'Rail Transportation':
                        questionnaireUrl = 'sasb-rail-transport-questionnaire.html';
                        break;
                    case 'Road Transportation':
                        questionnaireUrl = 'sasb-road-transport-questionnaire.html';
                        break;
                    default:
                        questionnaireUrl = 'data-upload.html'; // Default fallback
                        break;
                }
            }
            
            // Navigate to the appropriate questionnaire
            setTimeout(() => {
                window.location.href = questionnaireUrl;
            }, 1000);
        } else {
            // For other SASB categories, redirect to a general page
            setTimeout(() => {
                window.location.href = 'data-upload.html';
            }, 1000);
        }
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

