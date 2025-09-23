// SASB Food Retailers & Distributors Questionnaire Script

// Validate user selection
function validateUserSelection() {
    const selectedFramework = localStorage.getItem('selectedFramework');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    console.log('Validation check:', { selectedFramework, selectedSasbCategory, selectedSasbIndustry });
    
    // For testing purposes, set default values if not present
    if (!selectedFramework || !selectedSasbCategory || !selectedSasbIndustry) {
        console.log('Setting default values for testing...');
        localStorage.setItem('selectedFramework', 'sasb');
        localStorage.setItem('selectedSasbCategory', 'food-beverage');
        localStorage.setItem('selectedSasbIndustry', 'Food Retailers & Distributors');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'food-beverage' || selectedSasbIndustry !== 'Food Retailers & Distributors') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, food-beverage, Food Retailers & Distributors');
        console.log('Got:', selectedFramework, selectedSasbCategory, selectedSasbIndustry);
        // Temporarily disable redirect for debugging
        // window.location.href = 'data-upload.html';
        // return false;
    }
    
    return true;
}

// SASB Standards Data Structure
const sasbStandardsData = {
    'disclosure-topics': {
        name: 'Disclosure Topics and Metrics',
        standards: {
            'fleet-fuel-management': {
                name: 'FLEET FUEL MANAGEMENT',
                disclosures: {
                    'FB-FR-110a.1': 'Total Fleet Fuel Consumed and Percentage Renewable (FB-FR-110a.1)'
                }
            },
            'air-emissions-refrigeration': {
                name: 'AIR EMISSIONS FROM REFRIGERATION',
                disclosures: {
                    'FB-FR-110b.1': 'Gross Global Scope 1 Emissions from Refrigerants (FB-FR-110b.1)',
                    'FB-FR-110b.2': 'Percentage of Refrigerants with Zero ODP (FB-FR-110b.2)',
                    'FB-FR-110b.3': 'Average Refrigerant Emissions Rate (FB-FR-110b.3)'
                }
            },
            'energy-management': {
                name: 'ENERGY MANAGEMENT',
                disclosures: {
                    'FB-FR-130a.1': 'Total Operational Energy Consumed (FB-FR-130a.1)'
                }
            },
            'food-waste-management': {
                name: 'FOOD WASTE MANAGEMENT',
                disclosures: {
                    'FB-FR-150a.1': 'Amount of Food Waste Generated and Diverted (FB-FR-150a.1)'
                }
            },
            'data-security': {
                name: 'DATA SECURITY',
                disclosures: {
                    'FB-FR-230a.1': 'Number of Data Breaches and Customers Affected (FB-FR-230a.1)',
                    'FB-FR-230a.2': 'Approach to Data Security Risk Management (FB-FR-230a.2)'
                }
            },
            'food-safety': {
                name: 'FOOD SAFETY',
                disclosures: {
                    'FB-FR-250a.1': 'High-Risk Food Safety Violation Rate (FB-FR-250a.1)',
                    'FB-FR-250a.2': 'Number of Food-Safety-Related Recalls (FB-FR-250a.2)'
                }
            },
            'product-health-nutrition': {
                name: 'PRODUCT HEALTH & NUTRITION',
                disclosures: {
                    'FB-FR-260a.1': 'Revenue from Health/Nutrition-Labeled Products (FB-FR-260a.1)',
                    'FB-FR-260a.2': 'Management of Nutrition/Health-Related Products (FB-FR-260a.2)'
                }
            },
            'product-labelling-marketing': {
                name: 'PRODUCT LABELLING & MARKETING',
                disclosures: {
                    'FB-FR-270a.1': 'Incidents of Non-Compliance with Marketing/Labelling Codes (FB-FR-270a.1)',
                    'FB-FR-270a.2': 'Monetary Losses from Marketing/Labelling Legal Proceedings (FB-FR-270a.2)',
                    'FB-FR-270a.3': 'Revenue from GMO and Non-GMO Labeled Products (FB-FR-270a.3)'
                }
            },
            'labour-practices': {
                name: 'LABOUR PRACTICES',
                disclosures: {
                    'FB-FR-310a.1': 'Average Hourly Wage and Minimum Wage Percentage (FB-FR-310a.1)',
                    'FB-FR-310a.2': 'Percentage of Workforce Under Collective Bargaining (FB-FR-310a.2)',
                    'FB-FR-310a.3': 'Number of Large-Scale Work Stoppages (FB-FR-310a.3)',
                    'FB-FR-310a.4': 'Monetary Losses from Labour Law/Employment Discrimination Cases (FB-FR-310a.4)'
                }
            },
            'supply-chain-impacts': {
                name: 'MANAGEMENT OF ENVIRONMENTAL & SOCIAL IMPACTS IN THE SUPPLY CHAIN',
                disclosures: {
                    'FB-FR-430a.1': 'Revenue from Certified Sustainable Products (FB-FR-430a.1)',
                    'FB-FR-430a.2': 'Cage-Free Eggs and Gestation-Crate-Free Pork Revenue (FB-FR-430a.2)',
                    'FB-FR-430a.3': 'Supply Chain Risk and Animal Welfare Management (FB-FR-430a.3)',
                    'FB-FR-430a.4': 'Packaging Environmental Impact Reduction (FB-FR-430a.4)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'operational-metrics': {
                name: 'OPERATIONAL METRICS',
                disclosures: {
                    'FB-FR-000.A': 'Number of Retail Locations and Distribution Centres (FB-FR-000.A)',
                    'FB-FR-000.B': 'Total Area of Retail Space and Distribution Centres (FB-FR-000.B)',
                    'FB-FR-000.C': 'Number of Vehicles in Commercial Fleet (FB-FR-000.C)',
                    'FB-FR-000.D': 'Tonne-Kilometres Travelled (FB-FR-000.D)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FB-FR-110a.1': [
        {
            id: 'FB-FR-110a.1-1',
            code: 'FB-FR-110a.1',
            question: 'What was the total fleet fuel consumed during the reporting period, in gigajoules (GJ)?',
            type: 'text'
        },
        {
            id: 'FB-FR-110a.1-2',
            code: 'FB-FR-110a.1',
            question: 'What percentage of the fleet fuel (by GJ) was renewable during the reporting period? State the definition or standard used for "renewable."',
            type: 'text'
        }
    ],
    'FB-FR-110b.1': [
        {
            id: 'FB-FR-110b.1-1',
            code: 'FB-FR-110b.1',
            question: 'What were the gross Scope 1 GHG emissions from refrigerants during the reporting period (metric tons CO₂-e)?',
            type: 'text'
        }
    ],
    'FB-FR-110b.2': [
        {
            id: 'FB-FR-110b.2-1',
            code: 'FB-FR-110b.2',
            question: 'What percentage (by weight) of refrigerants consumed during the reporting period had zero ozone-depleting potential?',
            type: 'text'
        }
    ],
    'FB-FR-110b.3': [
        {
            id: 'FB-FR-110b.3-1',
            code: 'FB-FR-110b.3',
            question: 'What was the average refrigerant emissions rate (%) for the reporting period, and how was it calculated?',
            type: 'text'
        }
    ],
    'FB-FR-130a.1': [
        {
            id: 'FB-FR-130a.1-1',
            code: 'FB-FR-130a.1',
            question: 'What was the total operational energy consumed (excluding fleet fuel) during the reporting period, in gigajoules (GJ)?',
            type: 'text'
        },
        {
            id: 'FB-FR-130a.1-2',
            code: 'FB-FR-130a.1',
            question: 'What percentage of operational energy came from grid electricity during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-FR-130a.1-3',
            code: 'FB-FR-130a.1',
            question: 'What percentage of operational energy came from renewable sources during the reporting period? Identify the criteria or standard used.',
            type: 'text'
        }
    ],
    'FB-FR-150a.1': [
        {
            id: 'FB-FR-150a.1-1',
            code: 'FB-FR-150a.1',
            question: 'How many metric tons of food waste were generated during the reporting period, and what quantification method was used?',
            type: 'text'
        },
        {
            id: 'FB-FR-150a.1-2',
            code: 'FB-FR-150a.1',
            question: 'What percentage of food waste was diverted from landfill or waste stream during the reporting period, and by what methods (e.g., donation, composting, animal feed)?',
            type: 'text'
        }
    ],
    'FB-FR-230a.1': [
        {
            id: 'FB-FR-230a.1-1',
            code: 'FB-FR-230a.1',
            question: 'How many data breaches occurred during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-FR-230a.1-2',
            code: 'FB-FR-230a.1',
            question: 'What percentage of data breaches involved personally identifiable information (PII)?',
            type: 'text'
        },
        {
            id: 'FB-FR-230a.1-3',
            code: 'FB-FR-230a.1',
            question: 'How many customers were affected by data breaches during the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-230a.2': [
        {
            id: 'FB-FR-230a.2-1',
            code: 'FB-FR-230a.2',
            question: 'Describe the company\'s approach to identifying and addressing data security risks, including any frameworks or key controls used.',
            type: 'text'
        }
    ],
    'FB-FR-250a.1': [
        {
            id: 'FB-FR-250a.1-1',
            code: 'FB-FR-250a.1',
            question: 'What was the high-risk food safety violation rate for the reporting period? Define "high-risk" and explain the calculation method.',
            type: 'text'
        }
    ],
    'FB-FR-250a.2': [
        {
            id: 'FB-FR-250a.2-1',
            code: 'FB-FR-250a.2',
            question: 'How many food-safety-related recalls occurred during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-FR-250a.2-2',
            code: 'FB-FR-250a.2',
            question: 'How many units were recalled during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-FR-250a.2-3',
            code: 'FB-FR-250a.2',
            question: 'What percentage of recalled units were private-label products?',
            type: 'text'
        }
    ],
    'FB-FR-260a.1': [
        {
            id: 'FB-FR-260a.1-1',
            code: 'FB-FR-260a.1',
            question: 'What was the revenue (in reporting currency) from products labeled or marketed for health and nutrition attributes during the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-260a.2': [
        {
            id: 'FB-FR-260a.2-1',
            code: 'FB-FR-260a.2',
            question: 'Describe the company\'s process for identifying and managing products or ingredients related to nutritional or health concerns.',
            type: 'text'
        }
    ],
    'FB-FR-270a.1': [
        {
            id: 'FB-FR-270a.1-1',
            code: 'FB-FR-270a.1',
            question: 'How many incidents of non-compliance with industry or regulatory marketing/labelling codes occurred during the reporting period? Provide brief descriptions.',
            type: 'text'
        }
    ],
    'FB-FR-270a.2': [
        {
            id: 'FB-FR-270a.2-1',
            code: 'FB-FR-270a.2',
            question: 'What were the total monetary losses (in reporting currency) from legal proceedings associated with marketing or labelling practices?',
            type: 'text'
        }
    ],
    'FB-FR-270a.3': [
        {
            id: 'FB-FR-270a.3-1',
            code: 'FB-FR-270a.3',
            question: 'What was the revenue (in reporting currency) from products labeled as containing GMOs during the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-FR-270a.3-2',
            code: 'FB-FR-270a.3',
            question: 'What was the revenue (in reporting currency) from products labeled as non-GMO during the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-310a.1': [
        {
            id: 'FB-FR-310a.1-1',
            code: 'FB-FR-310a.1',
            question: 'What was the average hourly wage paid to in-store employees by region (in reporting currency)?',
            type: 'text'
        },
        {
            id: 'FB-FR-310a.1-2',
            code: 'FB-FR-310a.1',
            question: 'What percentage of in-store and distribution-centre employees earned minimum wage in each region?',
            type: 'text'
        }
    ],
    'FB-FR-310a.2': [
        {
            id: 'FB-FR-310a.2-1',
            code: 'FB-FR-310a.2',
            question: 'What percentage of the active workforce was covered by collective bargaining agreements during the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-310a.3': [
        {
            id: 'FB-FR-310a.3-1',
            code: 'FB-FR-310a.3',
            question: 'How many work stoppages (involving ≥1,000 workers and lasting ≥1 full shift) occurred during the reporting period? Provide reasons, operational impacts, and corrective actions.',
            type: 'text'
        },
        {
            id: 'FB-FR-310a.3-2',
            code: 'FB-FR-310a.3',
            question: 'What was the total number of idle days resulting from work stoppages during the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-310a.4': [
        {
            id: 'FB-FR-310a.4-1',
            code: 'FB-FR-310a.4',
            question: 'What were the total monetary losses (in reporting currency) from legal proceedings related to (a) labour law violations and (b) employment discrimination? Provide amounts for each.',
            type: 'text'
        }
    ],
    'FB-FR-430a.1': [
        {
            id: 'FB-FR-430a.1-1',
            code: 'FB-FR-430a.1',
            question: 'What was the revenue (in reporting currency) from products certified to third-party environmental or social sustainability sourcing standards? List all certifications.',
            type: 'text'
        }
    ],
    'FB-FR-430a.2': [
        {
            id: 'FB-FR-430a.2-1',
            code: 'FB-FR-430a.2',
            question: 'What percentage of revenue came from (a) eggs from a cage-free environment and (b) pork produced without gestation crates?',
            type: 'text'
        }
    ],
    'FB-FR-430a.3': [
        {
            id: 'FB-FR-430a.3-1',
            code: 'FB-FR-430a.3',
            question: 'Describe the company\'s strategy for managing environmental and social risks within the supply chain, including animal welfare.',
            type: 'text'
        }
    ],
    'FB-FR-430a.4': [
        {
            id: 'FB-FR-430a.4-1',
            code: 'FB-FR-430a.4',
            question: 'Describe the company\'s strategies for reducing the environmental impact of packaging, including KPIs and targets.',
            type: 'text'
        }
    ],
    'FB-FR-000.A': [
        {
            id: 'FB-FR-000.A-1',
            code: 'FB-FR-000.A',
            question: 'How many retail locations does the company own or operate as of the end of the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-FR-000.A-2',
            code: 'FB-FR-000.A',
            question: 'How many distribution centres does the company own or operate as of the end of the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-000.B': [
        {
            id: 'FB-FR-000.B-1',
            code: 'FB-FR-000.B',
            question: 'What is the total area of retail space (in m²) owned or operated as of the end of the reporting period?',
            type: 'text'
        },
        {
            id: 'FB-FR-000.B-2',
            code: 'FB-FR-000.B',
            question: 'What is the total area of distribution centres (in m²) owned or operated as of the end of the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-000.C': [
        {
            id: 'FB-FR-000.C-1',
            code: 'FB-FR-000.C',
            question: 'How many vehicles are in the company\'s commercial fleet as of the end of the reporting period?',
            type: 'text'
        }
    ],
    'FB-FR-000.D': [
        {
            id: 'FB-FR-000.D-1',
            code: 'FB-FR-000.D',
            question: 'What was the total tonne-kilometres travelled by the company\'s fleet during the reporting period?',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Food Retailers & Distributors questionnaire...');
    
    if (!validateUserSelection()) {
        console.log('Validation failed, stopping initialization');
        return;
    }
    
    console.log('Validation passed, proceeding with initialization...');
    
    // Generate validation header
    generateValidationHeader();
    console.log('Validation header generated');
    
    // Generate SASB HTML structure
    generateSASBHTML();
    console.log('SASB HTML structure generated');
    
    // Setup event handlers
    setupEventHandlers();
    console.log('Event handlers setup complete');
    
    console.log('SASB Food Retailers & Distributors questionnaire initialized successfully');
}

// Generate validation header
function generateValidationHeader() {
    const validationHeader = document.getElementById('validation-header');
    const selectedFramework = localStorage.getItem('selectedFramework');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    validationHeader.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <div style="color: #28a745; font-weight: 600;">✓</div>
            <div>
                <strong>Framework:</strong> ${selectedFramework?.toUpperCase() || 'SASB'} | 
                <strong>Category:</strong> ${selectedSasbCategory?.replace('-', ' ').toUpperCase() || 'FOOD & BEVERAGE'} | 
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Food Retailers & Distributors'}
            </div>
        </div>
    `;
}

// Generate SASB HTML structure
function generateSASBHTML() {
    console.log('Starting generateSASBHTML...');
    const container = document.getElementById('sasb-sections');
    
    if (!container) {
        console.error('SASB sections container not found');
        return;
    }
    
    console.log('Container found, generating HTML...');
    let html = '';

    Object.entries(sasbStandardsData).forEach(([categoryId, categoryData]) => {
        console.log('Processing category:', categoryId, categoryData.name);
        
        // Add category header for Activity Metrics
        if (categoryId === 'activity-metrics') {
            html += `
                <div class="category-header">
                    <h4>Activity Metrics</h4>
                </div>
            `;
        }
        
        Object.entries(categoryData.standards).forEach(([standardId, standardData]) => {
            console.log('Processing standard:', standardId, standardData.name);
            html += `
                <div class="sasb-section" data-section="${standardId}">
                    <div class="section-header" onclick="toggleSection('${standardId}')">
                        <div class="section-icon">
                            ${getStandardIcon(standardId)}
                        </div>
                        <span>${standardData.name}</span>
                        <div class="expand-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <polyline points="6,9 12,15 18,9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div class="sub-standards" id="${standardId}-subs" style="display: none;">
            `;

            Object.entries(standardData.disclosures).forEach(([disclosureId, disclosureTitle]) => {
                console.log('Processing disclosure:', disclosureId, disclosureTitle);
                html += `
                    <div class="disclosure-type" onclick="loadQuestions('${disclosureId}')" data-disclosure="${disclosureId}">
                        <div class="disclosure-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <span>${disclosureTitle}</span>
                    </div>
                `;
            });

            html += `
                    </div>
                </div>
            `;
        });
    });

    console.log('Generated HTML length:', html.length);
    console.log('Setting container innerHTML...');
    
    container.innerHTML = html;
}

// Get standard icon
function getStandardIcon(standardId) {
    const icons = {
        'fleet-fuel-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'air-emissions-refrigeration': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'energy-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'food-waste-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'data-security': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'food-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-health-nutrition': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-labelling-marketing': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labour-practices': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'supply-chain-impacts': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'operational-metrics': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[standardId] || ''}</svg>`;
}

// Toggle section expansion
function toggleSection(sectionId) {
    const subs = document.getElementById(sectionId + '-subs');
    const expandIcon = document.querySelector(`[onclick="toggleSection('${sectionId}')"] .expand-icon svg`);
    const sectionHeader = document.querySelector(`[onclick="toggleSection('${sectionId}')"]`);
    
    if (subs.style.display === 'none') {
        subs.style.display = 'block';
        expandIcon.style.transform = 'rotate(180deg)';
        sectionHeader.classList.add('expanded');
    } else {
        subs.style.display = 'none';
        expandIcon.style.transform = 'rotate(0deg)';
        sectionHeader.classList.remove('expanded');
    }
}

// Setup event handlers
function setupEventHandlers() {
    console.log('Setting up event handlers...');
    
    // Add any additional event handlers here if needed
    console.log('Event handlers setup complete');
}

// Load questions for a specific disclosure
function loadQuestions(disclosureId) {
    console.log('Loading questions for disclosure:', disclosureId);
    
    const questions = sasbQuestionsDB[disclosureId];
    if (!questions) {
        console.error('No questions found for disclosure:', disclosureId);
        return;
    }
    
    // Update content header
    const contentTitle = document.getElementById('content-title');
    const contentDescription = document.getElementById('content-description');
    const questionsContainer = document.getElementById('questions-container');
    
    contentTitle.textContent = getDisclosureTitle(disclosureId);
    contentDescription.textContent = `Answer the following questions for ${getDisclosureTitle(disclosureId)}.`;
    
    // Generate questions HTML
    let questionsHTML = '';
    questions.forEach((question, index) => {
        questionsHTML += generateQuestionHTML(question, index + 1);
    });
    
    // Add section actions with buttons
    questionsHTML += `
        </div>
        <div class="section-actions">
            <button class="btn-secondary" onclick="goBackToSections()">Back to Sections</button>
            <button class="btn-add-question" onclick="addCustomQuestion('${disclosureId}')">Add Question</button>
            <button class="btn-primary" onclick="saveAnswers('${disclosureId}')">Save Progress</button>
        </div>
    `;
    
    questionsContainer.innerHTML = questionsHTML;
    
    // Load saved answers
    loadSavedAnswers(disclosureId);
    
    console.log(`Loaded ${questions.length} questions for ${disclosureId}`);
}

// Generate question HTML
function generateQuestionHTML(question, questionNumber) {
    return `
        <div class="question-item" data-question-id="${question.id}">
            <div class="question-header">
                <div class="question-code">${question.code}</div>
                <div class="question-text">${questionNumber}. ${question.question}</div>
            </div>
            <textarea 
                class="answer-input" 
                id="answer-${question.id}" 
                placeholder="Enter your answer here..."
                data-question-id="${question.id}"
            ></textarea>
            <div class="question-actions">
                <button class="btn btn-secondary" onclick="editQuestion('${question.id}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Edit Question
                </button>
                <button class="btn btn-outline" onclick="markNotRelevant('${question.id}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Not Relevant
                </button>
            </div>
        </div>
    `;
}

// Get disclosure title
function getDisclosureTitle(disclosureId) {
    for (const category of Object.values(sasbStandardsData)) {
        for (const standard of Object.values(category.standards)) {
            if (standard.disclosures[disclosureId]) {
                return standard.disclosures[disclosureId];
            }
        }
    }
    return disclosureId;
}

// Go back to sections
function goBackToSections() {
    const contentTitle = document.getElementById('content-title');
    const contentDescription = document.getElementById('content-description');
    const questionsContainer = document.getElementById('questions-container');
    
    contentTitle.textContent = 'Select a section to begin';
    contentDescription.textContent = 'Choose a disclosure topic or activity metric from the left sidebar to view and answer questions.';
    
    questionsContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#FF6B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to the SASB Food Retailers & Distributors Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Food Retailers & Distributors sector. Click on any section in the left sidebar to begin answering questions.</p>
        </div>
    `;
}

// Save individual answer
function saveAnswer(questionId) {
    const answerInput = document.getElementById(`answer-${questionId}`);
    if (answerInput) {
        const answer = answerInput.value.trim();
        localStorage.setItem(`sasb_answer_${questionId}`, answer);
        console.log(`Saved answer for ${questionId}:`, answer);
    }
}

// Save all answers for a disclosure
function saveAnswers(disclosureId) {
    const questions = sasbQuestionsDB[disclosureId];
    if (!questions) return;
    
    let savedCount = 0;
    questions.forEach(question => {
        const answerInput = document.getElementById(`answer-${question.id}`);
        if (answerInput && answerInput.value.trim()) {
            saveAnswer(question.id);
            savedCount++;
        }
    });
    
    // Show success message
    const saveButton = document.querySelector(`[onclick="saveAnswers('${disclosureId}')"]`);
    const originalText = saveButton.innerHTML;
    saveButton.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Saved!
    `;
    saveButton.style.background = '#28a745';
    
    setTimeout(() => {
        saveButton.innerHTML = originalText;
        saveButton.style.background = '';
    }, 2000);
    
    console.log(`Saved ${savedCount} answers for ${disclosureId}`);
}

// Load saved answers
function loadSavedAnswers(disclosureId) {
    const questions = sasbQuestionsDB[disclosureId];
    if (!questions) return;
    
    questions.forEach(question => {
        const savedAnswer = localStorage.getItem(`sasb_answer_${question.id}`);
        if (savedAnswer) {
            const answerInput = document.getElementById(`answer-${question.id}`);
            if (answerInput) {
                answerInput.value = savedAnswer;
            }
        }
    });
}

// Edit question (placeholder function)
function editQuestion(questionId) {
    alert('Edit question functionality would be implemented here. Question ID: ' + questionId);
}

// Mark question as not relevant
function markNotRelevant(questionId) {
    const answerInput = document.getElementById(`answer-${questionId}`);
    if (answerInput) {
        answerInput.value = 'Not Relevant';
        answerInput.style.background = '#f8f9fa';
        answerInput.style.color = '#6c757d';
        saveAnswer(questionId);
    }
}

// Add custom question (placeholder function)
function addCustomQuestion(disclosureId) {
    alert('Add custom question functionality would be implemented here for disclosure: ' + disclosureId);
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing SASB Food Retailers & Distributors questionnaire...');
    initializeSASBQuestionnaire();
});
