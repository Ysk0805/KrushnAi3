// SASB Oil & Gas – Services Questionnaire Script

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
        localStorage.setItem('selectedSasbCategory', 'extractives-minerals');
        localStorage.setItem('selectedSasbIndustry', 'Oil & Gas – Services');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'extractives-minerals' || selectedSasbIndustry !== 'Oil & Gas – Services') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, extractives-minerals, Oil & Gas – Services');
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
            'emissions-reduction-services': {
                name: 'EMISSIONS REDUCTION SERVICES & FUELS MANAGEMENT',
                disclosures: {
                    'EM-SV-110a.1': 'Total Fuel Consumed & Renewable Percentage (EM-SV-110a.1)',
                    'EM-SV-110a.2': 'Strategy/Plan for Air Emissions (EM-SV-110a.2)',
                    'EM-SV-110a.3': 'Tier 4 Compliance Engines (EM-SV-110a.3)'
                }
            },
            'water-management-services': {
                name: 'WATER MANAGEMENT SERVICES',
                disclosures: {
                    'EM-SV-140a.1': 'Fresh Water Handled & Recycled (EM-SV-140a.1)',
                    'EM-SV-140a.2': 'Strategy/Plan for Water Management (EM-SV-140a.2)'
                }
            },
            'chemicals-management': {
                name: 'CHEMICALS MANAGEMENT',
                disclosures: {
                    'EM-SV-150a.1': 'Hydraulic Fracturing Fluid (EM-SV-150a.1)',
                    'EM-SV-150a.2': 'Strategy/Plan for Chemical Risks (EM-SV-150a.2)'
                }
            },
            'ecological-impact-management': {
                name: 'ECOLOGICAL IMPACT MANAGEMENT',
                disclosures: {
                    'EM-SV-160a.1': 'Average Disturbed Acreage per Well Site (EM-SV-160a.1)',
                    'EM-SV-160a.2': 'Strategy/Plan for Ecological Impacts (EM-SV-160a.2)'
                }
            },
            'workforce-health-safety': {
                name: 'WORKFORCE HEALTH & SAFETY',
                disclosures: {
                    'EM-SV-320a.1': 'Safety Performance & Training (EM-SV-320a.1)',
                    'EM-SV-320a.2': 'Safety Management Systems (EM-SV-320a.2)'
                }
            },
            'business-ethics': {
                name: 'BUSINESS ETHICS & PAYMENTS TRANSPARENCY',
                disclosures: {
                    'EM-SV-510a.1': 'Net Revenue in High-Corruption Countries (EM-SV-510a.1)',
                    'EM-SV-510a.2': 'Anti-Corruption Management System (EM-SV-510a.2)'
                }
            },
            'legal-regulatory': {
                name: 'MANAGEMENT OF THE LEGAL & REGULATORY ENVIRONMENT',
                disclosures: {
                    'EM-SV-530a.1': 'Corporate Positions on Regulations (EM-SV-530a.1)'
                }
            },
            'critical-incident-risk': {
                name: 'CRITICAL INCIDENT RISK MANAGEMENT',
                disclosures: {
                    'EM-SV-540a.1': 'Catastrophic and Tail-End Risk Management (EM-SV-540a.1)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'active-rig-sites': {
                name: 'ACTIVE RIG SITES',
                disclosures: {
                    'EM-SV-000.A': 'Number of Active Rig Sites (EM-SV-000.A)'
                }
            },
            'active-well-sites': {
                name: 'ACTIVE WELL SITES',
                disclosures: {
                    'EM-SV-000.B': 'Number of Active Well Sites (EM-SV-000.B)'
                }
            },
            'drilling-performed': {
                name: 'DRILLING PERFORMED',
                disclosures: {
                    'EM-SV-000.C': 'Total Amount of Drilling Performed (EM-SV-000.C)'
                }
            },
            'hours-worked': {
                name: 'HOURS WORKED',
                disclosures: {
                    'EM-SV-000.D': 'Total Hours Worked by All Employees (EM-SV-000.D)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'EM-SV-110a.1': [
        {
            id: 'EM-SV-110a.1-1',
            code: 'EM-SV-110a.1',
            question: 'Report total fuel consumed (GJ).',
            type: 'text'
        },
        {
            id: 'EM-SV-110a.1-2',
            code: 'EM-SV-110a.1',
            question: 'Report percentage of fuel from renewable sources (%).',
            type: 'text'
        },
        {
            id: 'EM-SV-110a.1-3',
            code: 'EM-SV-110a.1',
            question: 'Report percentage of total fuel used in: (1) on-road equipment/vehicles (%) and (2) off-road equipment (%).',
            type: 'text'
        }
    ],
    'EM-SV-110a.2': [
        {
            id: 'EM-SV-110a.2-1',
            code: 'EM-SV-110a.2',
            question: 'Describe strategies/plans to manage air emissions from services operations (technologies, practices, timelines, performance tracking).',
            type: 'text'
        }
    ],
    'EM-SV-110a.3': [
        {
            id: 'EM-SV-110a.3-1',
            code: 'EM-SV-110a.3',
            question: 'Report percentage of engines in service that meet Tier 4 compliance (%).',
            type: 'text'
        },
        {
            id: 'EM-SV-110a.3-2',
            code: 'EM-SV-110a.3',
            question: 'Briefly describe fleet upgrade/maintenance and verification processes.',
            type: 'text'
        }
    ],
    'EM-SV-140a.1': [
        {
            id: 'EM-SV-140a.1-1',
            code: 'EM-SV-140a.1',
            question: 'Report total volume of fresh water handled in operations (thousand m³).',
            type: 'text'
        },
        {
            id: 'EM-SV-140a.1-2',
            code: 'EM-SV-140a.1',
            question: 'Report percentage of that water recycled (%).',
            type: 'text'
        }
    ],
    'EM-SV-140a.2': [
        {
            id: 'EM-SV-140a.2-1',
            code: 'EM-SV-140a.2',
            question: 'Describe strategies/plans to manage water sourcing, recycling, treatment, and disposal (including third-party providers and controls).',
            type: 'text'
        }
    ],
    'EM-SV-150a.1': [
        {
            id: 'EM-SV-150a.1-1',
            code: 'EM-SV-150a.1',
            question: 'Report total volume of hydraulic fracturing fluid used (thousand m³).',
            type: 'text'
        },
        {
            id: 'EM-SV-150a.1-2',
            code: 'EM-SV-150a.1',
            question: 'Report percentage of that volume classified as hazardous (%).',
            type: 'text'
        },
        {
            id: 'EM-SV-150a.1-3',
            code: 'EM-SV-150a.1',
            question: 'Identify primary chemical categories and applicable disclosure frameworks (e.g., registries).',
            type: 'text'
        }
    ],
    'EM-SV-150a.2': [
        {
            id: 'EM-SV-150a.2-1',
            code: 'EM-SV-150a.2',
            question: 'Describe policies, controls, substitution/reduction initiatives, and oversight related to chemical selection, use, transport, and disposal.',
            type: 'text'
        }
    ],
    'EM-SV-160a.1': [
        {
            id: 'EM-SV-160a.1-1',
            code: 'EM-SV-160a.1',
            question: 'Report average disturbed acreage per (1) oil well site (acres/well) and (2) gas well site (acres/well).',
            type: 'text'
        },
        {
            id: 'EM-SV-160a.1-2',
            code: 'EM-SV-160a.1',
            question: 'Describe estimation methods and scope (own vs. client-controlled activities).',
            type: 'text'
        }
    ],
    'EM-SV-160a.2': [
        {
            id: 'EM-SV-160a.2-1',
            code: 'EM-SV-160a.2',
            question: 'Describe how ecological risks are identified, mitigated, and monitored (e.g., routing, site preparation, restoration, invasive species controls).',
            type: 'text'
        }
    ],
    'EM-SV-320a.1': [
        {
            id: 'EM-SV-320a.1-1',
            code: 'EM-SV-320a.1',
            question: 'For (a) full-time employees, (b) contract employees, and (c) short-service employees, report Total Recordable Incident Rate (TRIR) (per 200,000 hours).',
            type: 'text'
        },
        {
            id: 'EM-SV-320a.1-2',
            code: 'EM-SV-320a.1',
            question: 'For (a) full-time employees, (b) contract employees, and (c) short-service employees, report Fatality rate (per 200,000 hours) and number of fatalities.',
            type: 'text'
        },
        {
            id: 'EM-SV-320a.1-3',
            code: 'EM-SV-320a.1',
            question: 'For (a) full-time employees, (b) contract employees, and (c) short-service employees, report Near-Miss Frequency Rate (NMFR) (per 200,000 hours).',
            type: 'text'
        },
        {
            id: 'EM-SV-320a.1-4',
            code: 'EM-SV-320a.1',
            question: 'For (a) full-time employees, (b) contract employees, and (c) short-service employees, report Total Vehicle Incident Rate (TVIR) (per 200,000 hours).',
            type: 'text'
        },
        {
            id: 'EM-SV-320a.1-5',
            code: 'EM-SV-320a.1',
            question: 'For (a) full-time employees, (b) contract employees, and (c) short-service employees, report Average hours of health, safety, and emergency response training per worker.',
            type: 'text'
        },
        {
            id: 'EM-SV-320a.1-6',
            code: 'EM-SV-320a.1',
            question: 'Provide total hours worked used in the denominators.',
            type: 'text'
        }
    ],
    'EM-SV-320a.2': [
        {
            id: 'EM-SV-320a.2-1',
            code: 'EM-SV-320a.2',
            question: 'Describe management systems used to integrate a culture of safety across the value chain and project lifecycle (governance, hazard ID, MOC, leading indicators).',
            type: 'text'
        }
    ],
    'EM-SV-510a.1': [
        {
            id: 'EM-SV-510a.1-1',
            code: 'EM-SV-510a.1',
            question: 'Report amount of net revenue generated in countries ranked in the bottom 20 of Transparency International\'s CPI (reporting currency).',
            type: 'text'
        },
        {
            id: 'EM-SV-510a.1-2',
            code: 'EM-SV-510a.1',
            question: 'List applicable countries and basis (CPI year used).',
            type: 'text'
        }
    ],
    'EM-SV-510a.2': [
        {
            id: 'EM-SV-510a.2-1',
            code: 'EM-SV-510a.2',
            question: 'Describe the system for preventing corruption and bribery across the value chain (policies, training, third-party due diligence, monitoring, remediation).',
            type: 'text'
        }
    ],
    'EM-SV-530a.1': [
        {
            id: 'EM-SV-530a.1-1',
            code: 'EM-SV-530a.1',
            question: 'Describe corporate positions and engagement on government regulations/policy proposals addressing environmental and social factors for oil & gas services.',
            type: 'text'
        },
        {
            id: 'EM-SV-530a.1-2',
            code: 'EM-SV-530a.1',
            question: 'Explain governance/oversight of policy engagement and approach to trade-association alignment.',
            type: 'text'
        }
    ],
    'EM-SV-540a.1': [
        {
            id: 'EM-SV-540a.1-1',
            code: 'EM-SV-540a.1',
            question: 'Describe management systems used to identify and mitigate catastrophic and tail-end risks (barriers, major hazards, emergency response, drills, assurance).',
            type: 'text'
        }
    ],
    'EM-SV-000.A': [
        {
            id: 'EM-SV-000.A-1',
            code: 'EM-SV-000.A',
            question: 'Report number of active rig sites (average or year-end; specify basis).',
            type: 'text'
        }
    ],
    'EM-SV-000.B': [
        {
            id: 'EM-SV-000.B-1',
            code: 'EM-SV-000.B',
            question: 'Report number of active well sites (average or year-end; specify basis).',
            type: 'text'
        }
    ],
    'EM-SV-000.C': [
        {
            id: 'EM-SV-000.C-1',
            code: 'EM-SV-000.C',
            question: 'Report total amount of drilling performed (specify units—e.g., feet/meters drilled or well-count by type).',
            type: 'text'
        }
    ],
    'EM-SV-000.D': [
        {
            id: 'EM-SV-000.D-1',
            code: 'EM-SV-000.D',
            question: 'Report total number of hours worked by all employees (hours).',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Oil & Gas – Services questionnaire...');
    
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
    
    console.log('SASB Oil & Gas – Services questionnaire initialized successfully');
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
                <strong>Category:</strong> ${selectedSasbCategory?.replace('-', ' ').toUpperCase() || 'EXTRACTIVES & MINERALS PROCESSING'} | 
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Oil & Gas – Services'}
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
        'emissions-reduction-services': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management-services': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'chemicals-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'ecological-impact-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-ethics': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'legal-regulatory': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'critical-incident-risk': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'active-rig-sites': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'active-well-sites': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'drilling-performed': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'hours-worked': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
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
            <h3>Welcome to the SASB Oil & Gas – Services Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Oil & Gas – Services sector. Click on any section in the left sidebar to begin answering questions.</p>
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
function addCustomQuestion() {
    alert('Add custom question functionality would be implemented here.');
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing SASB Oil & Gas – Services questionnaire...');
    initializeSASBQuestionnaire();
});
