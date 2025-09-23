// SASB Toys & Sporting Goods Questionnaire Script
// This file handles only SASB standards and questions for Toys & Sporting Goods sector

// Validate user selection before proceeding
function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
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
        if (industryData.industryName !== 'Toys & Sporting Goods') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Toys & Sporting Goods" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    console.log('Initializing SASB Toys & Sporting Goods Questionnaire...');
    
    const validationResult = validateUserSelection();
    
    if (!validationResult.isValid) {
        alert(validationResult.message);
        window.location.href = validationResult.redirectUrl;
        return;
    }

    loadSavedAnswers();
    generateSASBHTML();
    setupEventHandlers();
    updateValidationHeader();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSASBQuestionnaire);

// SASB Standards Data Structure for Toys & Sporting Goods
const sasbStandardsData = {
    'chemical-safety-hazards': {
        name: 'Chemical & Safety Hazards of Products (CG-TS-250a.1, CG-TS-250a.2, CG-TS-250a.3, CG-TS-250a.4)',
        standards: {
            'product-recalls': {
                name: 'CG-TS-250a.1 — (1) Number of recalls and (2) total units recalled',
                disclosures: {
                    'recall-data': 'Product Recall Data (CG-TS-250a.1)'
                }
            },
            'cpsc-letters': {
                name: 'CG-TS-250a.2 — Number of Letters of Advice (LOA) received from the U.S. Consumer Product Safety Commission (CPSC)',
                disclosures: {
                    'loa-data': 'CPSC Letters of Advice (CG-TS-250a.2)'
                }
            },
            'safety-legal-losses': {
                name: 'CG-TS-250a.3 — Total amount of monetary losses as a result of legal proceedings associated with product safety',
                disclosures: {
                    'legal-losses': 'Product Safety Legal Losses (CG-TS-250a.3)'
                }
            },
            'chemical-management': {
                name: 'CG-TS-250a.4 — Discussion of processes to assess and manage risks or hazards associated with chemicals in products',
                disclosures: {
                    'chemical-processes': 'Chemical Management Processes (CG-TS-250a.4)'
                }
            }
        }
    },
    'labour-conditions': {
        name: 'Labour Conditions in the Supply Chain (CG-TS-430a.1, CG-TS-430a.2)',
        standards: {
            'facility-audits': {
                name: 'CG-TS-430a.1 — Number of facilities audited to a social responsibility code of conduct',
                disclosures: {
                    'audit-data': 'Facility Audit Data (CG-TS-430a.1)'
                }
            },
            'audit-compliance': {
                name: 'CG-TS-430a.2 — Direct suppliers\' social responsibility audit (1) non-conformance rate and (2) associated corrective action rate for (a) priority non-conformances and (b) other non-conformances',
                disclosures: {
                    'compliance-data': 'Audit Compliance Data (CG-TS-430a.2)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics (CG-TS-000.A, CG-TS-000.B)',
        standards: {
            'annual-production': {
                name: 'CG-TS-000.A — Annual production (number of units)',
                disclosures: {
                    'production-data': 'Annual Production Data (CG-TS-000.A)'
                }
            },
            'manufacturing-facilities': {
                name: 'CG-TS-000.B — Number of manufacturing facilities; percentage outsourced',
                disclosures: {
                    'facility-data': 'Manufacturing Facility Data (CG-TS-000.B)'
                }
            }
        }
    }
};

// Questions Database for Toys & Sporting Goods
const sasbQuestionsDB = {
    'recall-data': [
        {
            id: 'q1',
            code: 'CG-TS-250a.1',
            question: 'Provide the total number of product recalls issued during the reporting period (include voluntary and involuntary).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'CG-TS-250a.1',
            question: 'Provide the total number of units subject to those product recalls.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'CG-TS-250a.1',
            question: 'For any notable recalls, supply: a short description, cause, number of units affected, cost to remedy, whether recall was voluntary or involuntary, corrective actions taken, and any significant outcomes (e.g., legal actions, injuries).',
            type: 'text',
            answer: ''
        }
    ],
    'loa-data': [
        {
            id: 'q4',
            code: 'CG-TS-250a.2',
            question: 'State the number of LOAs received from the U.S. CPSC during the reporting period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q5',
            code: 'CG-TS-250a.2',
            question: 'For any LOAs received, provide a brief description and status (open/closed) and corrective actions taken.',
            type: 'text',
            answer: ''
        }
    ],
    'legal-losses': [
        {
            id: 'q6',
            code: 'CG-TS-250a.3',
            question: 'State the total monetary losses (currency) incurred during the reporting period from legal proceedings associated with product safety (exclude legal defence fees).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'CG-TS-250a.3',
            question: 'Provide a short description of the nature/context of those proceedings and any corrective actions taken.',
            type: 'text',
            answer: ''
        }
    ],
    'chemical-processes': [
        {
            id: 'q8',
            code: 'CG-TS-250a.4',
            question: 'Describe your process to identify, assess and manage chemical hazards in products (screening, testing, restricted substances lists, supplier requirements, substitution programs).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q9',
            code: 'CG-TS-250a.4',
            question: 'List the primary chemical lists/standards you use (e.g., CPSC rules, IEC 62474, ECHA SVHC, company restricted list).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'CG-TS-250a.4',
            question: 'Describe governance and accountability for chemical management (owner, review frequency, supplier verification).',
            type: 'text',
            answer: ''
        }
    ],
    'audit-data': [
        {
            id: 'q11',
            code: 'CG-TS-430a.1',
            question: 'Provide the total number of supplier / contract manufacturing facilities audited to a social responsibility code of conduct during the reporting period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'CG-TS-430a.1',
            question: 'Identify which audit standards/programs were used (e.g., ICTI Ethical Toy Program, RBA/VAP, in-house code) and whether audits were internal or third-party.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q13',
            code: 'CG-TS-430a.1',
            question: 'If available, provide audit frequency and the number of facilities identified as "at risk."',
            type: 'text',
            answer: ''
        }
    ],
    'compliance-data': [
        {
            id: 'q14',
            code: 'CG-TS-430a.2',
            question: 'Provide the priority non-conformance rate (number of priority non-conformances ÷ total audited supplier facilities).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'CG-TS-430a.2',
            question: 'Provide the corrective action rate for priority non-conformances (number of corrective actions completed ÷ number of priority non-conformances).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q16',
            code: 'CG-TS-430a.2',
            question: 'Provide the other non-conformance rate and its associated corrective action rate (same calculation basis).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q17',
            code: 'CG-TS-430a.2',
            question: 'State the social responsibility standards or codes of conduct to which audit compliance was measured and whether any supplier contracts were terminated due to non-conformance.',
            type: 'text',
            answer: ''
        }
    ],
    'production-data': [
        {
            id: 'q18',
            code: 'CG-TS-000.A',
            question: 'Provide annual production for the reporting period (number of finished units produced).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q19',
            code: 'CG-TS-000.A',
            question: 'Define precisely what is included in "annual production" (finished goods only, accessories, geographic scope, consolidated entities).',
            type: 'text',
            answer: ''
        }
    ],
    'facility-data': [
        {
            id: 'q20',
            code: 'CG-TS-000.B',
            question: 'Provide the total number of manufacturing facilities included in the reporting boundary (owned and operated plus facilities directly contracted by the entity).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q21',
            code: 'CG-TS-000.B',
            question: 'Provide the percentage of manufacturing that is outsourced (percentage of manufacturing facilities directly contracted by the entity vs. owned).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q22',
            code: 'CG-TS-000.B',
            question: 'If available, attach a table listing facility name/location, owned vs. contracted, and primary products produced.',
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
        'chemical-safety-hazards': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labour-conditions': '<path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'chemical-safety-hazards': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labour-conditions': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
            <p>Please provide detailed responses to the following SASB-aligned questions for the Toys & Sporting Goods sector.</p>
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
        'recall-data': 'Product Recall Data (CG-TS-250a.1)',
        'loa-data': 'CPSC Letters of Advice (CG-TS-250a.2)',
        'legal-losses': 'Product Safety Legal Losses (CG-TS-250a.3)',
        'chemical-processes': 'Chemical Management Processes (CG-TS-250a.4)',
        'audit-data': 'Facility Audit Data (CG-TS-430a.1)',
        'compliance-data': 'Audit Compliance Data (CG-TS-430a.2)',
        'production-data': 'Annual Production Data (CG-TS-000.A)',
        'facility-data': 'Manufacturing Facility Data (CG-TS-000.B)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Toys & Sporting Goods sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbToysSportingGoodsAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbToysSportingGoodsAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbToysSportingGoodsAnswers', JSON.stringify(answers));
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
