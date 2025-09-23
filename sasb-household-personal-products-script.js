// SASB Household & Personal Products Questionnaire Script - Completely Separate from GRI Framework
// This file handles only SASB standards and questions for Household & Personal Products sector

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
        if (industryData.industryName !== 'Household & Personal Products') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Household & Personal Products" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    console.log('Initializing SASB Household & Personal Products Questionnaire...');
    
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

// SASB Standards Data Structure for Household & Personal Products
const sasbStandardsData = {
    'water-management': {
        name: 'Water Management (CG-HP-140a.1, CG-HP-140a.2)',
        standards: {
            'water-withdrawal-consumption': {
                name: 'CG-HP-140a.1 — (1) Total water withdrawn, (2) total water consumed; % of each in High/Extremely High Baseline Water Stress regions',
                disclosures: {
                    'water-data': 'Water Withdrawal and Consumption (CG-HP-140a.1)'
                }
            },
            'water-risks-mitigation': {
                name: 'CG-HP-140a.2 — Description of water management risks and mitigation strategies',
                disclosures: {
                    'water-risks': 'Water Management Risks and Mitigation (CG-HP-140a.2)'
                }
            }
        }
    },
    'product-environmental-safety': {
        name: 'Product Environmental, Health & Safety Performance (CG-HP-250a.1, CG-HP-250a.3, CG-HP-250a.4)',
        standards: {
            'substances-high-concern': {
                name: 'CG-HP-250a.1 — Revenue from products that contain substances of high concern',
                disclosures: {
                    'high-concern-revenue': 'Revenue from High Concern Substances (CG-HP-250a.1)'
                }
            },
            'emerging-materials-chemicals': {
                name: 'CG-HP-250a.3 — Process to identify and manage emerging materials & chemicals of concern',
                disclosures: {
                    'emerging-chemicals': 'Emerging Materials & Chemicals Management (CG-HP-250a.3)'
                }
            },
            'green-chemistry-principles': {
                name: 'CG-HP-250a.4 — Revenue from products designed with green chemistry principles',
                disclosures: {
                    'green-chemistry-revenue': 'Revenue from Green Chemistry Products (CG-HP-250a.4)'
                }
            }
        }
    },
    'packaging-lifecycle': {
        name: 'Packaging Lifecycle Management (CG-HP-410a.1, CG-HP-410a.2)',
        standards: {
            'packaging-materials': {
                name: 'CG-HP-410a.1 — (1) Total weight of packaging; (2) % from recycled or renewable materials; (3) % that is recyclable, reusable, or compostable',
                disclosures: {
                    'packaging-data': 'Packaging Materials and Sustainability (CG-HP-410a.1)'
                }
            },
            'packaging-impact-reduction': {
                name: 'CG-HP-410a.2 — Strategies to reduce packaging impact across the lifecycle',
                disclosures: {
                    'packaging-strategies': 'Packaging Impact Reduction Strategies (CG-HP-410a.2)'
                }
            }
        }
    },
    'palm-oil-supply-chain': {
        name: 'Environmental & Social Impacts of Palm Oil Supply Chain (CG-HP-430a.1)',
        standards: {
            'palm-oil-certification': {
                name: 'CG-HP-430a.1 — Amount of palm oil sourced; % certified via RSPO as (a) Identity Preserved, (b) Segregated, (c) Mass Balance, or (d) Book & Claim',
                disclosures: {
                    'palm-oil-data': 'Palm Oil Sourcing and Certification (CG-HP-430a.1)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics (CG-HP-000.A, CG-HP-000.B)',
        standards: {
            'product-sales': {
                name: 'CG-HP-000.A — Units of products sold; total weight of products sold',
                disclosures: {
                    'sales-data': 'Product Sales Metrics (CG-HP-000.A)'
                }
            },
            'manufacturing-facilities': {
                name: 'CG-HP-000.B — Number of manufacturing facilities',
                disclosures: {
                    'facility-count': 'Manufacturing Facility Count (CG-HP-000.B)'
                }
            }
        }
    }
};

// Questions Database for Household & Personal Products
const sasbQuestionsDB = {
    'water-data': [
        {
            id: 'q1',
            code: 'CG-HP-140a.1',
            question: 'Report total water withdrawn (thousand m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'CG-HP-140a.1',
            question: 'Report total water consumed (thousand m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'CG-HP-140a.1',
            question: 'For (1) and (2), provide the percentage occurring in regions with High or Extremely High Baseline Water Stress.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'CG-HP-140a.1',
            question: 'Note primary water sources and any key assumptions or data limitations.',
            type: 'text',
            answer: ''
        }
    ],
    'water-risks': [
        {
            id: 'q5',
            code: 'CG-HP-140a.2',
            question: 'Describe water-related risks (withdrawal, consumption, discharge) relevant to your operations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q6',
            code: 'CG-HP-140a.2',
            question: 'Discuss strategies and practices to mitigate these risks (e.g., efficiency projects, reuse, supplier engagement, contingency planning).',
            type: 'text',
            answer: ''
        }
    ],
    'high-concern-revenue': [
        {
            id: 'q7',
            code: 'CG-HP-250a.1',
            question: 'Disclose revenue from products that contain substances/chemicals of high concern (reporting currency).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q8',
            code: 'CG-HP-250a.1',
            question: 'Identify the list/standard used to define "substances of high concern" (e.g., ECHA SVHC Candidate List or equivalent).',
            type: 'text',
            answer: ''
        }
    ],
    'emerging-chemicals': [
        {
            id: 'q9',
            code: 'CG-HP-250a.3',
            question: 'Describe your processes to identify, assess, and manage emerging materials/chemicals of concern (screening, testing, substitution, labeling, retailer programs).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'CG-HP-250a.3',
            question: 'Note any notable chemical classes addressed and how new information is incorporated into product stewardship.',
            type: 'text',
            answer: ''
        }
    ],
    'green-chemistry-revenue': [
        {
            id: 'q11',
            code: 'CG-HP-250a.4',
            question: 'Disclose revenue from products designed with one or more green chemistry principles (reporting currency).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'CG-HP-250a.4',
            question: 'Briefly describe the frameworks/tools/certifications used to integrate green chemistry in design, manufacturing, use, or end-of-life.',
            type: 'text',
            answer: ''
        }
    ],
    'packaging-data': [
        {
            id: 'q13',
            code: 'CG-HP-410a.1',
            question: 'Report total packaging purchased (metric tonnes).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q14',
            code: 'CG-HP-410a.1',
            question: 'Of total packaging, report % (by weight) from recycled or renewable materials.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'CG-HP-410a.1',
            question: 'Of total packaging, report % (by weight) that is recyclable, reusable, or compostable.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q16',
            code: 'CG-HP-410a.1',
            question: 'Clarify scope (primary/secondary) and any exclusions or methods.',
            type: 'text',
            answer: ''
        }
    ],
    'packaging-strategies': [
        {
            id: 'q17',
            code: 'CG-HP-410a.2',
            question: 'Describe strategies to reduce environmental impact of packaging (e.g., light-weighting, material changes, reuse systems, EPR readiness).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q18',
            code: 'CG-HP-410a.2',
            question: 'Provide quantified results/targets where available (e.g., % weight reduction, % recyclability).',
            type: 'text',
            answer: ''
        }
    ],
    'palm-oil-data': [
        {
            id: 'q19',
            code: 'CG-HP-430a.1',
            question: 'Report total palm oil sourced (metric tonnes), including palm kernel oil and palm kernel expeller.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q20',
            code: 'CG-HP-430a.1',
            question: 'For total palm oil sourced, report % certified by RSPO under each supply chain model: Identity Preserved, Segregated, Mass Balance, Book & Claim.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q21',
            code: 'CG-HP-430a.1',
            question: 'Describe any policies/commitments on deforestation, traceability, or supplier compliance.',
            type: 'text',
            answer: ''
        }
    ],
    'sales-data': [
        {
            id: 'q22',
            code: 'CG-HP-000.A',
            question: 'Report units of products sold (number).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q23',
            code: 'CG-HP-000.A',
            question: 'Report total weight of products sold (metric tonnes).',
            type: 'text',
            answer: ''
        }
    ],
    'facility-count': [
        {
            id: 'q24',
            code: 'CG-HP-000.B',
            question: 'Report the number of manufacturing facilities (count) included in the reporting boundary.',
            type: 'text',
            answer: ''
        }
    ]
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
        'water-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-environmental-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'packaging-lifecycle': '<path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'palm-oil-supply-chain': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'water-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-environmental-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'packaging-lifecycle': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'palm-oil-supply-chain': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
            <p>Please provide detailed responses to the following SASB-aligned questions for the Household & Personal Products sector.</p>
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
        'water-data': 'Water Withdrawal and Consumption (CG-HP-140a.1)',
        'water-risks': 'Water Management Risks and Mitigation (CG-HP-140a.2)',
        'high-concern-revenue': 'Revenue from High Concern Substances (CG-HP-250a.1)',
        'emerging-chemicals': 'Emerging Materials & Chemicals Management (CG-HP-250a.3)',
        'green-chemistry-revenue': 'Revenue from Green Chemistry Products (CG-HP-250a.4)',
        'packaging-data': 'Packaging Materials and Sustainability (CG-HP-410a.1)',
        'packaging-strategies': 'Packaging Impact Reduction Strategies (CG-HP-410a.2)',
        'palm-oil-data': 'Palm Oil Sourcing and Certification (CG-HP-430a.1)',
        'sales-data': 'Product Sales Metrics (CG-HP-000.A)',
        'facility-count': 'Manufacturing Facility Count (CG-HP-000.B)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Household & Personal Products sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbHouseholdPersonalProductsAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbHouseholdPersonalProductsAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbHouseholdPersonalProductsAnswers', JSON.stringify(answers));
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
