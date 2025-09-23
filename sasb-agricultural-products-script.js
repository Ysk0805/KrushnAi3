// SASB Agricultural Products Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Agricultural Products');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'food-beverage' || selectedSasbIndustry !== 'Agricultural Products') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, food-beverage, Agricultural Products');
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
            'greenhouse-gas-emissions': {
                name: 'GREENHOUSE GAS EMISSIONS',
                disclosures: {
                    'FB-AG-110a.1': 'Gross Global Scope 1 Emissions (FB-AG-110a.1)',
                    'FB-AG-110a.2': 'GHG Emissions Management Strategy (FB-AG-110a.2)',
                    'FB-AG-110a.3': 'Fleet Fuel Consumption (FB-AG-110a.3)'
                }
            },
            'energy-management': {
                name: 'ENERGY MANAGEMENT',
                disclosures: {
                    'FB-AG-130a.1': 'Operational Energy Consumption (FB-AG-130a.1)'
                }
            },
            'water-management': {
                name: 'WATER MANAGEMENT',
                disclosures: {
                    'FB-AG-140a.1': 'Water Withdrawal and Consumption (FB-AG-140a.1)',
                    'FB-AG-140a.2': 'Water Risk Management Strategy (FB-AG-140a.2)',
                    'FB-AG-140a.3': 'Water Non-Compliance Incidents (FB-AG-140a.3)'
                }
            },
            'food-safety': {
                name: 'FOOD SAFETY',
                disclosures: {
                    'FB-AG-250a.1': 'GFSI Audit Performance (FB-AG-250a.1)',
                    'FB-AG-250a.2': 'Certified Supplier Percentage (FB-AG-250a.2)',
                    'FB-AG-250a.3': 'Product Recalls (FB-AG-250a.3)'
                }
            },
            'workforce-health-safety': {
                name: 'WORKFORCE HEALTH & SAFETY',
                disclosures: {
                    'FB-AG-320a.1': 'Incident, Fatality, and Near Miss Rates (FB-AG-320a.1)'
                }
            },
            'supply-chain-impacts': {
                name: 'ENVIRONMENTAL & SOCIAL IMPACTS OF INGREDIENT SUPPLY CHAIN',
                disclosures: {
                    'FB-AG-430a.1': 'Certified Supply Chain Percentage (FB-AG-430a.1)',
                    'FB-AG-430a.2': 'Supplier Audit Performance (FB-AG-430a.2)',
                    'FB-AG-430a.3': 'Supply Chain Risk Management Strategy (FB-AG-430a.3)'
                }
            },
            'gmo-management': {
                name: 'GMO MANAGEMENT',
                disclosures: {
                    'FB-AG-430b.1': 'GMO Strategy (FB-AG-430b.1)'
                }
            },
            'ingredient-sourcing': {
                name: 'INGREDIENT SOURCING',
                disclosures: {
                    'FB-AG-440a.1': 'Principal Crops & Climate Risk (FB-AG-440a.1)',
                    'FB-AG-440a.2': 'High Water Stress Sourcing (FB-AG-440a.2)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'production-metrics': {
                name: 'PRODUCTION METRICS',
                disclosures: {
                    'FB-AG-000.A': 'Production by Principal Crop (FB-AG-000.A)',
                    'FB-AG-000.B': 'Processing Facilities Count (FB-AG-000.B)',
                    'FB-AG-000.C': 'Land Area Under Active Production (FB-AG-000.C)',
                    'FB-AG-000.D': 'External Sourcing Cost (FB-AG-000.D)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FB-AG-110a.1': [
        {
            id: 'FB-AG-110a.1-1',
            code: 'FB-AG-110a.1',
            question: 'Provide your organization\'s gross global Scope 1 GHG emissions (metric tons CO₂-e) for the most recent fiscal year and the two prior fiscal years.',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.1-2',
            code: 'FB-AG-110a.1',
            question: 'Specify the calculation methodology used (e.g., GHG Protocol, ISO 14064).',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.1-3',
            code: 'FB-AG-110a.1',
            question: 'Describe the consolidation approach (equity share, operational control, or financial control).',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.1-4',
            code: 'FB-AG-110a.1',
            question: 'List the greenhouse gases included (e.g., CO₂, CH₄, N₂O, HFCs, etc.).',
            type: 'text'
        }
    ],
    'FB-AG-110a.2': [
        {
            id: 'FB-AG-110a.2-1',
            code: 'FB-AG-110a.2',
            question: 'Describe your long-term and short-term strategies to manage Scope 1 emissions.',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.2-2',
            code: 'FB-AG-110a.2',
            question: 'Provide details on targets (absolute or intensity-based), including: Base year, Target year(s), Reduction percentage or value, Scope (geographic, business units).',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.2-3',
            code: 'FB-AG-110a.2',
            question: 'Outline mechanisms to achieve targets (e.g., renewable energy adoption, efficiency measures, process changes).',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.2-4',
            code: 'FB-AG-110a.2',
            question: 'Report performance versus targets achieved to date.',
            type: 'text'
        }
    ],
    'FB-AG-110a.3': [
        {
            id: 'FB-AG-110a.3-1',
            code: 'FB-AG-110a.3',
            question: 'Provide total fleet fuel consumed (GJ) in the reporting year.',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.3-2',
            code: 'FB-AG-110a.3',
            question: 'Indicate the percentage from renewable fuels.',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.3-3',
            code: 'FB-AG-110a.3',
            question: 'Define your organization\'s renewable fuel criteria.',
            type: 'text'
        },
        {
            id: 'FB-AG-110a.3-4',
            code: 'FB-AG-110a.3',
            question: 'Describe the calculation method, scope, and any exclusions.',
            type: 'text'
        }
    ],
    'FB-AG-130a.1': [
        {
            id: 'FB-AG-130a.1-1',
            code: 'FB-AG-130a.1',
            question: 'Provide total operational energy consumed (GJ) excluding fleet vehicles.',
            type: 'text'
        },
        {
            id: 'FB-AG-130a.1-2',
            code: 'FB-AG-130a.1',
            question: 'Break down by: % from grid electricity, % from renewable energy.',
            type: 'text'
        },
        {
            id: 'FB-AG-130a.1-3',
            code: 'FB-AG-130a.1',
            question: 'Describe conversion factors, PPAs/RECs treatment, and on-site generation.',
            type: 'text'
        }
    ],
    'FB-AG-140a.1': [
        {
            id: 'FB-AG-140a.1-1',
            code: 'FB-AG-140a.1',
            question: 'Provide total water withdrawn (thousand m³) and consumed (thousand m³).',
            type: 'text'
        },
        {
            id: 'FB-AG-140a.1-2',
            code: 'FB-AG-140a.1',
            question: 'Report the percentage occurring in High/Extremely High Baseline Water Stress regions.',
            type: 'text'
        },
        {
            id: 'FB-AG-140a.1-3',
            code: 'FB-AG-140a.1',
            question: 'Identify sources of water (groundwater, surface water, municipal, etc.).',
            type: 'text'
        },
        {
            id: 'FB-AG-140a.1-4',
            code: 'FB-AG-140a.1',
            question: 'Describe methodology used for calculations.',
            type: 'text'
        }
    ],
    'FB-AG-140a.2': [
        {
            id: 'FB-AG-140a.2-1',
            code: 'FB-AG-140a.2',
            question: 'Describe key water-related risks (scarcity, quality, regulatory, reputational).',
            type: 'text'
        },
        {
            id: 'FB-AG-140a.2-2',
            code: 'FB-AG-140a.2',
            question: 'Outline mitigation strategies and practices, including: Reduction initiatives, Targets and timelines, Investments made.',
            type: 'text'
        },
        {
            id: 'FB-AG-140a.2-3',
            code: 'FB-AG-140a.2',
            question: 'Provide performance versus targets.',
            type: 'text'
        }
    ],
    'FB-AG-140a.3': [
        {
            id: 'FB-AG-140a.3-1',
            code: 'FB-AG-140a.3',
            question: 'Report the number of incidents of non-compliance with water permits, standards, or regulations.',
            type: 'text'
        },
        {
            id: 'FB-AG-140a.3-2',
            code: 'FB-AG-140a.3',
            question: 'Provide brief descriptions, outcomes, and corrective actions.',
            type: 'text'
        }
    ],
    'FB-AG-250a.1': [
        {
            id: 'FB-AG-250a.1-1',
            code: 'FB-AG-250a.1',
            question: 'Report audit non-conformance rate (major and minor).',
            type: 'text'
        },
        {
            id: 'FB-AG-250a.1-2',
            code: 'FB-AG-250a.1',
            question: 'Report corrective action rate (major and minor).',
            type: 'text'
        },
        {
            id: 'FB-AG-250a.1-3',
            code: 'FB-AG-250a.1',
            question: 'State audit scope and sample size.',
            type: 'text'
        }
    ],
    'FB-AG-250a.2': [
        {
            id: 'FB-AG-250a.2-1',
            code: 'FB-AG-250a.2',
            question: 'State the percentage (by cost) of products sourced from GFSI-certified suppliers.',
            type: 'text'
        },
        {
            id: 'FB-AG-250a.2-2',
            code: 'FB-AG-250a.2',
            question: 'List recognized certifications.',
            type: 'text'
        }
    ],
    'FB-AG-250a.3': [
        {
            id: 'FB-AG-250a.3-1',
            code: 'FB-AG-250a.3',
            question: 'Provide the number of product recalls issued and total volume (metric tons) recalled.',
            type: 'text'
        },
        {
            id: 'FB-AG-250a.3-2',
            code: 'FB-AG-250a.3',
            question: 'Describe the reasons and corrective actions.',
            type: 'text'
        }
    ],
    'FB-AG-320a.1': [
        {
            id: 'FB-AG-320a.1-1',
            code: 'FB-AG-320a.1',
            question: 'Provide: Total Recordable Incident Rate (TRIR), Fatality Rate, Near Miss Frequency Rate (NMFR).',
            type: 'text'
        },
        {
            id: 'FB-AG-320a.1-2',
            code: 'FB-AG-320a.1',
            question: 'Break down by direct employees and seasonal/migrant employees.',
            type: 'text'
        },
        {
            id: 'FB-AG-320a.1-3',
            code: 'FB-AG-320a.1',
            question: 'Provide definitions and calculation methods.',
            type: 'text'
        }
    ],
    'FB-AG-430a.1': [
        {
            id: 'FB-AG-430a.1-1',
            code: 'FB-AG-430a.1',
            question: 'State the % (by cost) of agricultural products sourced certified to environmental/social standards.',
            type: 'text'
        },
        {
            id: 'FB-AG-430a.1-2',
            code: 'FB-AG-430a.1',
            question: 'Break down by standard (e.g., RSPO, Rainforest Alliance, Fairtrade).',
            type: 'text'
        }
    ],
    'FB-AG-430a.2': [
        {
            id: 'FB-AG-430a.2-1',
            code: 'FB-AG-430a.2',
            question: 'Report supplier non-conformance rates (major/minor).',
            type: 'text'
        },
        {
            id: 'FB-AG-430a.2-2',
            code: 'FB-AG-430a.2',
            question: 'Report corrective action rates (major/minor).',
            type: 'text'
        },
        {
            id: 'FB-AG-430a.2-3',
            code: 'FB-AG-430a.2',
            question: 'Describe audit scope, frequency, and sample size.',
            type: 'text'
        }
    ],
    'FB-AG-430a.3': [
        {
            id: 'FB-AG-430a.3-1',
            code: 'FB-AG-430a.3',
            question: 'Describe strategies to manage environmental and social risks, including: Monitoring & auditing, Remediation, Supplier engagement & training, KPIs tracked.',
            type: 'text'
        }
    ],
    'FB-AG-430b.1': [
        {
            id: 'FB-AG-430b.1-1',
            code: 'FB-AG-430b.1',
            question: 'Describe your policy and strategy for GMO use.',
            type: 'text'
        },
        {
            id: 'FB-AG-430b.1-2',
            code: 'FB-AG-430b.1',
            question: 'Include: Procurement rules, Labeling and disclosure practices, Traceability systems, Risk controls and segregation practices.',
            type: 'text'
        }
    ],
    'FB-AG-440a.1': [
        {
            id: 'FB-AG-440a.1-1',
            code: 'FB-AG-440a.1',
            question: 'Identify principal crops (≥10% of revenue).',
            type: 'text'
        },
        {
            id: 'FB-AG-440a.1-2',
            code: 'FB-AG-440a.1',
            question: 'Describe climate-related risks and opportunities for each crop.',
            type: 'text'
        },
        {
            id: 'FB-AG-440a.1-3',
            code: 'FB-AG-440a.1',
            question: 'Report adaptation measures and monitoring practices.',
            type: 'text'
        },
        {
            id: 'FB-AG-440a.1-4',
            code: 'FB-AG-440a.1',
            question: 'Include results of scenario analysis (if available).',
            type: 'text'
        }
    ],
    'FB-AG-440a.2': [
        {
            id: 'FB-AG-440a.2-1',
            code: 'FB-AG-440a.2',
            question: 'Provide % (by cost) of agricultural products sourced from Tier-1 suppliers in High/Extremely High Water Stress regions.',
            type: 'text'
        },
        {
            id: 'FB-AG-440a.2-2',
            code: 'FB-AG-440a.2',
            question: 'Include: Methodology used, Definition of Tier-1, % unknown.',
            type: 'text'
        }
    ],
    'FB-AG-000.A': [
        {
            id: 'FB-AG-000.A-1',
            code: 'FB-AG-000.A',
            question: 'Provide production volumes (metric tons) by principal crop for the most recent fiscal year and prior two years.',
            type: 'text'
        }
    ],
    'FB-AG-000.B': [
        {
            id: 'FB-AG-000.B-1',
            code: 'FB-AG-000.B',
            question: 'Provide the number of processing facilities, broken down by region if possible.',
            type: 'text'
        }
    ],
    'FB-AG-000.C': [
        {
            id: 'FB-AG-000.C-1',
            code: 'FB-AG-000.C',
            question: 'Provide hectares under active production, with regional breakdown.',
            type: 'text'
        }
    ],
    'FB-AG-000.D': [
        {
            id: 'FB-AG-000.D-1',
            code: 'FB-AG-000.D',
            question: 'Provide the total monetary cost of agricultural products sourced externally.',
            type: 'text'
        },
        {
            id: 'FB-AG-000.D-2',
            code: 'FB-AG-000.D',
            question: 'Clarify treatment of contract-grown vs. third-party purchases.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Agricultural Products questionnaire...');
    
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
    
    console.log('SASB Agricultural Products questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Agricultural Products'}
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
        'greenhouse-gas-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'energy-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'food-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'supply-chain-impacts': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'gmo-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'ingredient-sourcing': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'production-metrics': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>'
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
            <h3>Welcome to the SASB Agricultural Products Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Agricultural Products sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Agricultural Products questionnaire...');
    initializeSASBQuestionnaire();
});
