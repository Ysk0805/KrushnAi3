// SASB E-Commerce Questionnaire Script - Completely Separate from GRI Framework
// This file handles only SASB standards and questions for E-Commerce sector

// Validate user selection before proceeding
function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    // Check if user has selected the correct path
    if (selectedSasbCategory !== 'consumer-goods') {
        return {
            isValid: false,
            message: 'Invalid SASB category selected. This questionnaire is only for Consumer Goods sector.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    if (!selectedSasbIndustry) {
        return {
            isValid: false,
            message: 'No SASB industry selected. Please select an industry first.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    try {
        const industryData = JSON.parse(selectedSasbIndustry);
        if (industryData.industryName !== 'E-Commerce') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "E-Commerce" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
                redirectUrl: 'data-upload.html'
            };
        }
    } catch (error) {
        return {
            isValid: false,
            message: 'Invalid industry selection data. Please select an industry again.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    return { isValid: true };
}

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB E-Commerce Questionnaire...');
    
    const validationResult = validateUserSelection();
    console.log('Validation result:', validationResult);
    
    if (!validationResult.isValid) {
        alert(validationResult.message);
        window.location.href = validationResult.redirectUrl;
        return;
    }

    console.log('Validation passed, proceeding with initialization...');
    
    loadSavedAnswers();
    generateSASBHTML();
    setupEventHandlers();
    updateValidationHeader();
    
    console.log('Initialization complete!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSASBQuestionnaire);

// SASB Standards Data Structure for E-Commerce
const sasbStandardsData = {
    'hardware-infrastructure': {
        name: 'Hardware Infrastructure Energy & Water Management (CG-EC-130a.1, CG-EC-130a.2, CG-EC-130a.3)',
        standards: {
            'energy-management': {
                name: 'CG-EC-130a.1 — (1) Total energy consumed, (2) percentage grid electricity, (3) percentage renewable',
                disclosures: {
                    'energy-data': 'Energy Consumption and Sources (CG-EC-130a.1)'
                }
            },
            'water-management': {
                name: 'CG-EC-130a.2 — (1) Total water withdrawn, (2) total water consumed; percentage in High/Extremely High Baseline Water Stress regions',
                disclosures: {
                    'water-data': 'Water Withdrawal and Consumption (CG-EC-130a.2)'
                }
            },
            'data-center-planning': {
                name: 'CG-EC-130a.3 — Discussion of environmental considerations in data-center planning',
                disclosures: {
                    'planning-considerations': 'Data Center Environmental Planning (CG-EC-130a.3)'
                }
            }
        }
    },
    'product-packaging': {
        name: 'Product Packaging & Distribution (CG-EC-130a.3, CG-EC-410a.2)',
        standards: {
            'ghg-footprint': {
                name: 'CG-EC-410a.1 — Total GHG footprint of product shipments (tank-to-wheels)',
                disclosures: {
                    'shipment-emissions': 'Product Shipment GHG Emissions (CG-EC-410a.1)'
                }
            },
            'delivery-strategies': {
                name: 'CG-EC-410a.2 — Discussion of strategies to reduce environmental impact of product delivery',
                disclosures: {
                    'delivery-optimization': 'Product Delivery Optimization (CG-EC-410a.2)'
                }
            }
        }
    },
    'data-privacy': {
        name: 'Data Privacy & Advertising Standards (CG-EC-220a.1, CG-EC-220a.2)',
        standards: {
            'secondary-purposes': {
                name: 'CG-EC-220a.1 — Number of users whose information is used for secondary purposes',
                disclosures: {
                    'user-data-usage': 'Secondary Purpose Data Usage (CG-EC-220a.1)'
                }
            },
            'behavioral-advertising': {
                name: 'CG-EC-220a.2 — Policies and practices for behavioral advertising and user privacy',
                disclosures: {
                    'privacy-policies': 'Behavioral Advertising & Privacy (CG-EC-220a.2)'
                }
            }
        }
    },
    'data-security': {
        name: 'Data Security (CG-EC-230a.1, CG-EC-230a.2)',
        standards: {
            'security-approach': {
                name: 'CG-EC-230a.1 — Description of approach to identifying and addressing data security risks',
                disclosures: {
                    'cybersecurity-management': 'Cybersecurity Risk Management (CG-EC-230a.1)'
                }
            },
            'data-breaches': {
                name: 'CG-EC-230a.2 — (1) Number of data breaches, (2) percentage involving PII, (3) number of users affected',
                disclosures: {
                    'breach-reporting': 'Data Breach Reporting (CG-EC-230a.2)'
                }
            }
        }
    },
    'employee-management': {
        name: 'Employee Recruitment, Inclusion & Performance (CG-EC-330a.1, CG-EC-330a.2, CG-EC-330a.3, CG-EC-330a.4)',
        standards: {
            'employee-engagement': {
                name: 'CG-EC-330a.1 — Employee engagement as a percentage',
                disclosures: {
                    'engagement-metrics': 'Employee Engagement (CG-EC-330a.1)'
                }
            },
            'turnover-rates': {
                name: 'CG-EC-330a.2 — (1) Voluntary and (2) involuntary turnover rate',
                disclosures: {
                    'turnover-data': 'Employee Turnover Rates (CG-EC-330a.2)'
                }
            },
            'diversity-representation': {
                name: 'CG-EC-330a.3 — Percentage gender and racial/ethnic representation for (1) management, (2) technical staff, (3) all others',
                disclosures: {
                    'diversity-metrics': 'Diversity & Representation (CG-EC-330a.3)'
                }
            },
            'h1b-visa-holders': {
                name: 'CG-EC-330a.4 — Percentage of technical employees who are H-1B visa holders',
                disclosures: {
                    'visa-holder-data': 'H-1B Visa Holder Data (CG-EC-330a.4)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics (CG-EC-000.A, CG-EC-000.B, CG-EC-000.C)',
        standards: {
            'user-activity': {
                name: 'CG-EC-000.A — Entity-defined measure of user activity',
                disclosures: {
                    'activity-measures': 'User Activity Measures (CG-EC-000.A)'
                }
            },
            'data-processing': {
                name: 'CG-EC-000.B — Data processing capacity, percentage outsourced',
                disclosures: {
                    'processing-capacity': 'Data Processing Capacity (CG-EC-000.B)'
                }
            },
            'shipments': {
                name: 'CG-EC-000.C — Number of shipments',
                disclosures: {
                    'shipment-data': 'Shipment Volume Data (CG-EC-000.C)'
                }
            }
        }
    }
};

// Generate HTML for SASB standards
function generateSASBHTML() {
    console.log('Generating SASB HTML...');
    
    const container = document.getElementById('sasb-sections-container');
    console.log('Container element:', container);
    
    if (!container) {
        console.error('Container element not found!');
        return;
    }
    
    let html = '';

    Object.entries(sasbStandardsData).forEach(([categoryId, categoryData]) => {
        console.log('Processing category:', categoryId, categoryData.name);
        html += `
            <div class="sasb-section" data-section="${categoryId}">
                <div class="section-header" data-toggle="${categoryId}">
                    <div class="section-icon">
                        ${getCategoryIcon(categoryId)}
                    </div>
                    <span>${categoryData.name}</span>
                    <div class="expand-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <polyline points="6,9 12,15 18,9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                </div>
                <div class="sub-standards" id="${categoryId}-subs">
        `;

        Object.entries(categoryData.standards).forEach(([standardId, standardData]) => {
            console.log('Processing standard:', standardId, standardData.name);
            html += `
                <div class="sub-standard" data-standard="${standardId}">
                    <div class="sub-standard-header" data-toggle="${standardId}">
                        <div class="sub-icon">
                            ${getStandardIcon(categoryId)}
                        </div>
                        <span>${standardData.name}</span>
                        <div class="expand-icon">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <polyline points="6,9 12,15 18,9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div class="disclosure-types" id="${standardId}-types">
            `;

            Object.entries(standardData.disclosures).forEach(([disclosureId, disclosureTitle]) => {
                console.log('Processing disclosure:', disclosureId, disclosureTitle);
                html += `
                    <div class="disclosure-type" data-disclosure="${disclosureId}">
                        <span>${disclosureTitle}</span>
                    </div>
                `;
            });

            html += `
                    </div>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
    });

    console.log('Generated HTML length:', html.length);
    console.log('Setting container innerHTML...');
    
    container.innerHTML = html;
    
    console.log('HTML set successfully!');
    
    // Update welcome message with industry validation
    updateWelcomeMessage();
}

// Get category icon
function getCategoryIcon(categoryId) {
    const icons = {
        'hardware-infrastructure': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-packaging': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'data-privacy': '<path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'data-security': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'employee-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'hardware-infrastructure': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-packaging': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'data-privacy': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'data-security': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'employee-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Setup event handlers for expandable sections
function setupEventHandlers() {
    console.log('Setting up event handlers...');
    
    // Section header click handlers
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-toggle');
            const subStandards = document.getElementById(sectionId + '-subs');
            const isExpanded = this.classList.contains('expanded');
            
            // Toggle expanded state
            this.classList.toggle('expanded');
            
            if (isExpanded) {
                subStandards.style.display = 'none';
            } else {
                subStandards.style.display = 'block';
            }
        });
    });

    // Sub-standard header click handlers
    document.querySelectorAll('.sub-standard-header').forEach(header => {
        header.addEventListener('click', function() {
            const standardId = this.getAttribute('data-toggle');
            const disclosureTypes = document.getElementById(standardId + '-types');
            const isExpanded = this.classList.contains('expanded');
            
            // Toggle expanded state
            this.classList.toggle('expanded');
            
            if (isExpanded) {
                disclosureTypes.style.display = 'none';
            } else {
                disclosureTypes.style.display = 'block';
            }
        });
    });

    // Disclosure type click handlers
    document.querySelectorAll('.disclosure-type').forEach(disclosure => {
        disclosure.addEventListener('click', function() {
            const disclosureId = this.getAttribute('data-disclosure');
            console.log('Disclosure clicked:', disclosureId);
            loadQuestions(disclosureId);
            
            // Remove active class from all disclosures
            document.querySelectorAll('.disclosure-type').forEach(d => d.classList.remove('active'));
            // Add active class to clicked disclosure
            this.classList.add('active');
        });
    });

    console.log('Event handlers set up successfully!');
}

// Update welcome message with industry validation
function updateWelcomeMessage() {
    try {
        const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
        if (selectedSasbIndustry) {
            const industryData = JSON.parse(selectedSasbIndustry);
            const welcomeMessage = document.querySelector('.welcome-message p');
            if (welcomeMessage) {
                welcomeMessage.innerHTML = `Select a section from the left sidebar to begin answering SASB-specific questions for the <strong>${industryData.industryName}</strong> sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.`;
            }
        }
    } catch (error) {
        console.error('Error updating welcome message:', error);
    }
}

// Update validation header
function updateValidationHeader() {
    try {
        const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
        const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
        
        if (selectedSasbCategory && selectedSasbIndustry) {
            const industryData = JSON.parse(selectedSasbIndustry);
            const validationHeader = document.getElementById('validation-header');
            
            validationHeader.innerHTML = `
                <div class="validation-header-content">
                    <div class="validation-info">
                        <div class="validation-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="validation-details">
                            <h4>Industry Selection Validated</h4>
                            <p><strong>Category:</strong> Consumer Goods | <strong>Industry:</strong> ${industryData.industryName}</p>
                        </div>
                    </div>
                    <div class="validation-status">
                        <span class="status-badge">Validated</span>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error updating validation header:', error);
    }
}

// Load saved answers (placeholder)
function loadSavedAnswers() {
    console.log('Loading saved answers...');
    // This function is called during initialization
    // Individual answers are loaded when questions are displayed
}

// Questions Database for E-Commerce (Partial - for testing)
const sasbQuestionsDB = {
    'energy-data': [
        {
            id: 'q1',
            code: 'CG-EC-130a.1',
            question: 'State the total energy consumed during the reporting period (GJ).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'CG-EC-130a.1',
            question: 'Of total energy consumed, what percentage came from grid electricity?',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'CG-EC-130a.1',
            question: 'Of total energy consumed, what percentage was from renewable sources?',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'CG-EC-130a.1',
            question: 'Describe the boundary and significant assumptions (e.g., owned vs. leased data centers, on-site generation, conversion factors).',
            type: 'text',
            answer: ''
        }
    ],
    'water-data': [
        {
            id: 'q5',
            code: 'CG-EC-130a.2',
            question: 'Report total water withdrawn (thousand m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q6',
            code: 'CG-EC-130a.2',
            question: 'Report total water consumed (thousand m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'CG-EC-130a.2',
            question: 'For both withdrawn and consumed, provide the percentage occurring in regions with High or Extremely High Baseline Water Stress.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q8',
            code: 'CG-EC-130a.2',
            question: 'Note the primary water sources (e.g., municipal, groundwater, surface water) and any key data limitations.',
            type: 'text',
            answer: ''
        }
    ],
    'planning-considerations': [
        {
            id: 'q9',
            code: 'CG-EC-130a.3',
            question: 'Describe how energy, water, location/climate, grid carbon intensity, and efficiency (e.g., PUE) inform data-center decisions (build, buy, colocate, cloud), upgrades, and site selection.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'CG-EC-130a.3',
            question: 'Summarize key targets or programs (e.g., efficiency retrofits, renewable procurement, water-saving cooling strategies) and progress.',
            type: 'text',
            answer: ''
        }
    ],
    'shipment-emissions': [
        {
            id: 'q11',
            code: 'CG-EC-410a.1',
            question: 'Report total tank-to-wheels GHG emissions from outbound product shipments (metric tons CO₂-e).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'CG-EC-410a.1',
            question: 'List modes used (road, air, rail, marine) and note any allocation methods or assumptions used.',
            type: 'text',
            answer: ''
        }
    ],
    'delivery-optimization': [
        {
            id: 'q13',
            code: 'CG-EC-410a.2',
            question: 'Describe logistics strategies (e.g., mode shift, route optimization, load factor, last-mile optimization).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q14',
            code: 'CG-EC-410a.2',
            question: 'Describe packaging strategies (e.g., right-sizing, recycled/renewable materials, reusable designs).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'CG-EC-410a.2',
            question: 'Provide any quantified results (e.g., avoided emissions, packaging weight reduction).',
            type: 'text',
            answer: ''
        }
    ],
    'user-data-usage': [
        {
            id: 'q16',
            code: 'CG-EC-220a.1',
            question: 'Provide the number of users whose personal information was used for secondary purposes during the period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q17',
            code: 'CG-EC-220a.1',
            question: 'Define what your organization treats as "secondary purposes" and where users are notified or consent is obtained.',
            type: 'text',
            answer: ''
        }
    ],
    'privacy-policies': [
        {
            id: 'q18',
            code: 'CG-EC-220a.2',
            question: 'Summarize your policies and practices for targeted/behavioral advertising, tracking technologies, cross-device attribution, data minimization, retention, consent, and user controls.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q19',
            code: 'CG-EC-220a.2',
            question: 'Note governance, training, oversight, and key updates to the privacy program during the period.',
            type: 'text',
            answer: ''
        }
    ],
    'cybersecurity-management': [
        {
            id: 'q20',
            code: 'CG-EC-230a.1',
            question: 'Describe your cybersecurity risk management approach, including frameworks used, third-party risk management, vulnerability management, incident response, testing, audits, oversight, and resourcing.',
            type: 'text',
            answer: ''
        }
    ],
    'breach-reporting': [
        {
            id: 'q21',
            code: 'CG-EC-230a.2',
            question: 'State the number of data breaches during the period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q22',
            code: 'CG-EC-230a.2',
            question: 'Of these breaches, what percentage involved personally identifiable information (PII)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'q23',
            code: 'CG-EC-230a.2',
            question: 'Provide the number of users affected.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q24',
            code: 'CG-EC-230a.2',
            question: 'Describe corrective actions taken after any material incident and your customer notification policy.',
            type: 'text',
            answer: ''
        }
    ],
    'engagement-metrics': [
        {
            id: 'q25',
            code: 'CG-EC-330a.1',
            question: 'Report employee engagement (percentage) and describe the survey methodology, frequency, and coverage.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q26',
            code: 'CG-EC-330a.1',
            question: 'Note major findings or actions arising from engagement results.',
            type: 'text',
            answer: ''
        }
    ],
    'turnover-data': [
        {
            id: 'q27',
            code: 'CG-EC-330a.2',
            question: 'Provide voluntary turnover rate (percentage) for the period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q28',
            code: 'CG-EC-330a.2',
            question: 'Provide involuntary turnover rate (percentage) for the period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q29',
            code: 'CG-EC-330a.2',
            question: 'If possible, break out by employee category and region.',
            type: 'text',
            answer: ''
        }
    ],
    'diversity-metrics': [
        {
            id: 'q30',
            code: 'CG-EC-330a.3',
            question: 'Provide gender representation (percentage) for: (1) management, (2) technical staff, (3) all other employees.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q31',
            code: 'CG-EC-330a.3',
            question: 'Provide racial/ethnic representation (percentage) for: (1) management, (2) technical staff, (3) all other employees.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q32',
            code: 'CG-EC-330a.3',
            question: 'Provide job family definitions and geographies covered.',
            type: 'text',
            answer: ''
        }
    ],
    'visa-holder-data': [
        {
            id: 'q33',
            code: 'CG-EC-330a.4',
            question: 'Report the percentage of technical employees who are H-1B visa holders.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q34',
            code: 'CG-EC-330a.4',
            question: 'If not applicable, state N/A and explain why.',
            type: 'text',
            answer: ''
        }
    ],
    'activity-measures': [
        {
            id: 'q35',
            code: 'CG-EC-000.A',
            question: 'Provide your primary user-activity measure (e.g., monthly active users, orders, transactions) and the count for the period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q36',
            code: 'CG-EC-000.A',
            question: 'Define the metric precisely, including inclusions and exclusions.',
            type: 'text',
            answer: ''
        }
    ],
    'processing-capacity': [
        {
            id: 'q37',
            code: 'CG-EC-000.B',
            question: 'State your total data processing capacity in the units you track.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q38',
            code: 'CG-EC-000.B',
            question: 'Of the total, what percentage is outsourced (including colocation and cloud services)?',
            type: 'text',
            answer: ''
        }
    ],
    'shipment-data': [
        {
            id: 'q39',
            code: 'CG-EC-000.C',
            question: 'Provide the total number of outbound shipments fulfilled during the period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q40',
            code: 'CG-EC-000.C',
            question: 'If helpful, break down by mode or region.',
            type: 'text',
            answer: ''
        }
    ]
};

// Load questions for a specific disclosure
function loadQuestions(disclosureId) {
    console.log('Loading questions for disclosure:', disclosureId);
    
    const questionsContainer = document.getElementById('sasb-questions-container');
    const questions = sasbQuestionsDB[disclosureId];
    
    if (!questions) {
        questionsContainer.innerHTML = '<div class="welcome-message"><p>No questions found for this disclosure.</p></div>';
        return;
    }
    
    let html = `
        <div class="questions-header">
            <h2>${getDisclosureTitle(disclosureId)}</h2>
            <p>Please provide detailed responses to the following SASB-aligned questions for the E-Commerce sector.</p>
        </div>
    `;
    
    questions.forEach((question, index) => {
        html += generateQuestionHTML(question, index + 1);
    });
    
    // Add section actions at the bottom
    html += `
        <div class="section-actions">
            <button class="btn-secondary" onclick="goBackToSections()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Back to Sections
            </button>
            <div>
                <button class="btn-add-question" onclick="addCustomQuestion()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Add Question
                </button>
                <button class="btn-primary" onclick="saveAnswers()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16L21 8V19C21 20.1046 20.1046 21 19 21Z" stroke="currentColor" stroke-width="2" fill="none"/>
                    </svg>
                    Save Progress
                </button>
            </div>
        </div>
    `;
    
    questionsContainer.innerHTML = html;
    
    console.log('Questions loaded successfully!');
}

// Generate HTML for individual questions
function generateQuestionHTML(question, questionNumber) {
    let html = `
        <div class="question-item" data-question-id="${question.id}">
            <div class="question-number">${questionNumber}</div>
            <div class="question-code">${question.code}</div>
            <p class="question-text">${question.question}</p>
    `;
    
    if (question.type === 'text') {
        html += `
            <textarea class="question-textarea" 
                      placeholder="Enter your response here..." 
                      data-question-id="${question.id}"
                      onchange="saveAnswer('${question.id}', this.value)">${question.answer || ''}</textarea>
        `;
    }
    
    html += `
            <div class="question-actions">
                <button class="btn-edit" onclick="editQuestion('${question.id}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 21.0609 2.42143 22.0783 3.17157 22.8284C3.92172 23.5786 4.93913 24 6 24H20C20.5304 24 21.0391 23.7893 21.4142 23.4142C21.7893 23.0391 22 22.5304 22 22V15" stroke="currentColor" stroke-width="2" fill="none"/>
                        <path d="M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10217 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Edit
                </button>
                <button class="btn-not-relevant" onclick="markNotRelevant('${question.id}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Not Relevant
                </button>
            </div>
        </div>
    `;
    
    return html;
}

// Get disclosure title
function getDisclosureTitle(disclosureId) {
    const titles = {
        'energy-data': 'Energy Consumption and Sources (CG-EC-130a.1)',
        'water-data': 'Water Withdrawal and Consumption (CG-EC-130a.2)',
        'planning-considerations': 'Data Center Environmental Planning (CG-EC-130a.3)',
        'shipment-emissions': 'Product Shipment GHG Emissions (CG-EC-410a.1)',
        'delivery-optimization': 'Product Delivery Optimization (CG-EC-410a.2)',
        'user-data-usage': 'Secondary Purpose Data Usage (CG-EC-220a.1)',
        'privacy-policies': 'Behavioral Advertising & Privacy (CG-EC-220a.2)',
        'cybersecurity-management': 'Cybersecurity Risk Management (CG-EC-230a.1)',
        'breach-reporting': 'Data Breach Reporting (CG-EC-230a.2)',
        'engagement-metrics': 'Employee Engagement (CG-EC-330a.1)',
        'turnover-data': 'Employee Turnover Rates (CG-EC-330a.2)',
        'diversity-metrics': 'Diversity & Representation (CG-EC-330a.3)',
        'visa-holder-data': 'H-1B Visa Holder Data (CG-EC-330a.4)',
        'activity-measures': 'User Activity Measures (CG-EC-000.A)',
        'processing-capacity': 'Data Processing Capacity (CG-EC-000.B)',
        'shipment-data': 'Shipment Volume Data (CG-EC-000.C)'
    };
    return titles[disclosureId] || 'Questions';
}

// Go back to sections view
function goBackToSections() {
    const questionsContainer = document.getElementById('sasb-questions-container');
    questionsContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 11H15M9 15H15M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to SASB Questionnaire</h3>
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the E-Commerce sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbEcommerceAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbEcommerceAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbEcommerceAnswers', JSON.stringify(answers));
    alert('Your answers have been saved successfully!');
}

// Edit question (placeholder function)
function editQuestion(questionId) {
    alert('Edit functionality will be implemented in the next version.');
}

// Mark question as not relevant (placeholder function)
function markNotRelevant(questionId) {
    const textarea = document.querySelector(`textarea[data-question-id="${questionId}"]`);
    if (textarea) {
        textarea.value = 'Not Relevant';
        saveAnswer(questionId, 'Not Relevant');
    }
}

// Add custom question (placeholder function)
function addCustomQuestion() {
    alert('Add custom question functionality will be implemented in the next version.');
}
