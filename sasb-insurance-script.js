// SASB Insurance Questionnaire Script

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
        localStorage.setItem('selectedSasbCategory', 'financials');
        localStorage.setItem('selectedSasbIndustry', 'Insurance');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'financials' || selectedSasbIndustry !== 'Insurance') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, financials, Insurance');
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
            'transparent-information': {
                name: 'TRANSPARENT INFORMATION & FAIR ADVICE FOR CUSTOMERS',
                disclosures: {
                    'FN-IN-270a.1': 'Total Amount of Monetary Losses from Legal Proceedings (FN-IN-270a.1)',
                    'FN-IN-270a.2': 'Complaints-to-Claims Ratio (FN-IN-270a.2)',
                    'FN-IN-270a.3': 'Customer Retention Rate (FN-IN-270a.3)',
                    'FN-IN-270a.4': 'Description of Approach to Informing Customers (FN-IN-270a.4)'
                }
            },
            'esg-investment-management': {
                name: 'INCORPORATION OF ESG FACTORS IN INVESTMENT MANAGEMENT',
                disclosures: {
                    'FN-IN-410a.1': 'Total Invested Assets by Industry and Asset Class (FN-IN-410a.1)',
                    'FN-IN-410a.2': 'Description of Approach to ESG Factors in Investment Management (FN-IN-410a.2)'
                }
            },
            'responsible-behavior-policies': {
                name: 'POLICIES DESIGNED TO INCENTIVIZE RESPONSIBLE BEHAVIOR',
                disclosures: {
                    'FN-IN-410b.1': 'Net Premiums Written for Energy Efficiency and Low Carbon Technology (FN-IN-410b.1)',
                    'FN-IN-410b.2': 'Products or Features that Incentivize Responsible Actions (FN-IN-410b.2)'
                }
            },
            'financed-emissions': {
                name: 'FINANCED EMISSIONS',
                disclosures: {
                    'FN-IN-410c.1': 'Absolute Gross Financed Emissions (FN-IN-410c.1)',
                    'FN-IN-410c.2': 'Gross Exposure for Each Industry by Asset Class (FN-IN-410c.2)',
                    'FN-IN-410c.3': 'Percentage of Gross Exposure Included in Financed Emissions (FN-IN-410c.3)',
                    'FN-IN-410c.4': 'Description of Methodology for Financed Emissions (FN-IN-410c.4)'
                }
            },
            'risk-exposure': {
                name: 'RISK EXPOSURE (ENVIRONMENTAL RISK EXPOSURE)',
                disclosures: {
                    'FN-IN-450a.1': 'Probable Maximum Loss from Weather-Related Natural Catastrophes (FN-IN-450a.1)',
                    'FN-IN-450a.2': 'Total Amount of Monetary Losses from Natural Catastrophes (FN-IN-450a.2)',
                    'FN-IN-450a.3': 'Description of Approach to Environmental Risks (FN-IN-450a.3)'
                }
            },
            'systemic-risk-management': {
                name: 'SYSTEMIC RISK MANAGEMENT',
                disclosures: {
                    'FN-IN-550a.1': 'Exposure to Derivative Instruments by Category (FN-IN-550a.1)',
                    'FN-IN-550a.2': 'Total Fair Value of Securities Lending Collateral Assets (FN-IN-550a.2)',
                    'FN-IN-550a.3': 'Description of Approach to Managing Capital and Liquidity Risks (FN-IN-550a.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'policies-in-force': {
                name: 'NUMBER OF POLICIES IN FORCE BY SEGMENT',
                disclosures: {
                    'FN-IN-000.A': 'Number of Policies in Force by Segment (FN-IN-000.A)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FN-IN-270a.1': [
        {
            id: 'FN-IN-270a.1-1',
            code: 'FN-IN-270a.1',
            question: 'What was the total monetary loss incurred as a result of such legal proceedings during the reporting period?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.1-2',
            code: 'FN-IN-270a.1',
            question: 'How many cases were resolved and how many remain ongoing?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.1-3',
            code: 'FN-IN-270a.1',
            question: 'Please provide a brief description of the main issues and business lines involved.',
            type: 'text'
        }
    ],
    'FN-IN-270a.2': [
        {
            id: 'FN-IN-270a.2-1',
            code: 'FN-IN-270a.2',
            question: 'What was the total number of customer complaints in the reporting period?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.2-2',
            code: 'FN-IN-270a.2',
            question: 'What was the total number of claims in the reporting period?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.2-3',
            code: 'FN-IN-270a.2',
            question: 'What is the resulting complaints-to-claims ratio?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.2-4',
            code: 'FN-IN-270a.2',
            question: 'Please describe the methodology used to calculate this ratio.',
            type: 'text'
        }
    ],
    'FN-IN-270a.3': [
        {
            id: 'FN-IN-270a.3-1',
            code: 'FN-IN-270a.3',
            question: 'What is the customer retention rate (%) for the reporting period?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.3-2',
            code: 'FN-IN-270a.3',
            question: 'Please describe the formula and methodology used.',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.3-3',
            code: 'FN-IN-270a.3',
            question: 'What were the main drivers of changes compared to the previous year?',
            type: 'text'
        }
    ],
    'FN-IN-270a.4': [
        {
            id: 'FN-IN-270a.4-1',
            code: 'FN-IN-270a.4',
            question: 'What channels and materials are used to inform customers about insurance products?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.4-2',
            code: 'FN-IN-270a.4',
            question: 'What processes or controls ensure information is clear, balanced, and compliant?',
            type: 'text'
        },
        {
            id: 'FN-IN-270a.4-3',
            code: 'FN-IN-270a.4',
            question: 'How do you monitor, test, and improve communication effectiveness?',
            type: 'text'
        }
    ],
    'FN-IN-410a.1': [
        {
            id: 'FN-IN-410a.1-1',
            code: 'FN-IN-410a.1',
            question: 'Please provide total invested assets by asset class.',
            type: 'text'
        },
        {
            id: 'FN-IN-410a.1-2',
            code: 'FN-IN-410a.1',
            question: 'Please provide total invested assets by industry.',
            type: 'text'
        },
        {
            id: 'FN-IN-410a.1-3',
            code: 'FN-IN-410a.1',
            question: 'Please reconcile these figures to the financial statements.',
            type: 'text'
        }
    ],
    'FN-IN-410a.2': [
        {
            id: 'FN-IN-410a.2-1',
            code: 'FN-IN-410a.2',
            question: 'What governance, policies, and objectives guide ESG integration?',
            type: 'text'
        },
        {
            id: 'FN-IN-410a.2-2',
            code: 'FN-IN-410a.2',
            question: 'What ESG integration methods are applied?',
            type: 'text'
        },
        {
            id: 'FN-IN-410a.2-3',
            code: 'FN-IN-410a.2',
            question: 'Are there portfolio targets, constraints, or exclusions related to ESG?',
            type: 'text'
        }
    ],
    'FN-IN-410b.1': [
        {
            id: 'FN-IN-410b.1-1',
            code: 'FN-IN-410b.1',
            question: 'What is the total net premium written for products supporting energy efficiency or low-carbon technology?',
            type: 'text'
        },
        {
            id: 'FN-IN-410b.1-2',
            code: 'FN-IN-410b.1',
            question: 'Which product lines are included and what eligibility criteria apply?',
            type: 'text'
        },
        {
            id: 'FN-IN-410b.1-3',
            code: 'FN-IN-410b.1',
            question: 'What methodology and assumptions were used?',
            type: 'text'
        }
    ],
    'FN-IN-410b.2': [
        {
            id: 'FN-IN-410b.2-1',
            code: 'FN-IN-410b.2',
            question: 'What products or features incentivize responsible behaviors?',
            type: 'text'
        },
        {
            id: 'FN-IN-410b.2-2',
            code: 'FN-IN-410b.2',
            question: 'What behaviors are targeted and what evidence supports their effectiveness?',
            type: 'text'
        },
        {
            id: 'FN-IN-410b.2-3',
            code: 'FN-IN-410b.2',
            question: 'How are these products or features communicated to customers?',
            type: 'text'
        }
    ],
    'FN-IN-410c.1': [
        {
            id: 'FN-IN-410c.1-1',
            code: 'FN-IN-410c.1',
            question: 'What are the Scope 1, Scope 2, and Scope 3 financed emissions?',
            type: 'text'
        },
        {
            id: 'FN-IN-410c.1-2',
            code: 'FN-IN-410c.1',
            question: 'What portfolio coverage, boundary, and methodology were used?',
            type: 'text'
        }
    ],
    'FN-IN-410c.2': [
        {
            id: 'FN-IN-410c.2-1',
            code: 'FN-IN-410c.2',
            question: 'Please provide gross exposure by industry and asset class.',
            type: 'text'
        },
        {
            id: 'FN-IN-410c.2-2',
            code: 'FN-IN-410c.2',
            question: 'Please define the categories used and reconcile totals.',
            type: 'text'
        }
    ],
    'FN-IN-410c.3': [
        {
            id: 'FN-IN-410c.3-1',
            code: 'FN-IN-410c.3',
            question: 'What percentage of gross exposure is covered?',
            type: 'text'
        },
        {
            id: 'FN-IN-410c.3-2',
            code: 'FN-IN-410c.3',
            question: 'What rationale applies to any exclusions?',
            type: 'text'
        }
    ],
    'FN-IN-410c.4': [
        {
            id: 'FN-IN-410c.4-1',
            code: 'FN-IN-410c.4',
            question: 'What methodology or standard was used?',
            type: 'text'
        },
        {
            id: 'FN-IN-410c.4-2',
            code: 'FN-IN-410c.4',
            question: 'How are data gaps and double counting addressed?',
            type: 'text'
        }
    ],
    'FN-IN-450a.1': [
        {
            id: 'FN-IN-450a.1-1',
            code: 'FN-IN-450a.1',
            question: 'What PML metrics are reported and what are their values?',
            type: 'text'
        },
        {
            id: 'FN-IN-450a.1-2',
            code: 'FN-IN-450a.1',
            question: 'What modeling approach, assumptions, and reinsurance treatments were applied?',
            type: 'text'
        }
    ],
    'FN-IN-450a.2': [
        {
            id: 'FN-IN-450a.2-1',
            code: 'FN-IN-450a.2',
            question: 'What were payouts (gross and net) for modeled catastrophes?',
            type: 'text'
        },
        {
            id: 'FN-IN-450a.2-2',
            code: 'FN-IN-450a.2',
            question: 'What were payouts (gross and net) for non-modeled catastrophes?',
            type: 'text'
        },
        {
            id: 'FN-IN-450a.2-3',
            code: 'FN-IN-450a.2',
            question: 'Please break down by event type and geography.',
            type: 'text'
        },
        {
            id: 'FN-IN-450a.2-4',
            code: 'FN-IN-450a.2',
            question: 'What methodology and data sources were used?',
            type: 'text'
        }
    ],
    'FN-IN-450a.3': [
        {
            id: 'FN-IN-450a.3-1',
            code: 'FN-IN-450a.3',
            question: 'How are environmental risks incorporated into underwriting?',
            type: 'text'
        },
        {
            id: 'FN-IN-450a.3-2',
            code: 'FN-IN-450a.3',
            question: 'How are these risks managed at the portfolio and entity level?',
            type: 'text'
        },
        {
            id: 'FN-IN-450a.3-3',
            code: 'FN-IN-450a.3',
            question: 'How are they integrated into capital adequacy assessments?',
            type: 'text'
        }
    ],
    'FN-IN-550a.1': [
        {
            id: 'FN-IN-550a.1-1',
            code: 'FN-IN-550a.1',
            question: 'What is the total potential exposure to non-centrally cleared derivatives?',
            type: 'text'
        },
        {
            id: 'FN-IN-550a.1-2',
            code: 'FN-IN-550a.1',
            question: 'What is the total fair value of acceptable collateral posted with a central clearinghouse?',
            type: 'text'
        },
        {
            id: 'FN-IN-550a.1-3',
            code: 'FN-IN-550a.1',
            question: 'What is the total potential exposure to centrally cleared derivatives?',
            type: 'text'
        },
        {
            id: 'FN-IN-550a.1-4',
            code: 'FN-IN-550a.1',
            question: 'What definitions and calculation methods were used?',
            type: 'text'
        }
    ],
    'FN-IN-550a.2': [
        {
            id: 'FN-IN-550a.2-1',
            code: 'FN-IN-550a.2',
            question: 'What is the total fair value of securities lending collateral assets?',
            type: 'text'
        },
        {
            id: 'FN-IN-550a.2-2',
            code: 'FN-IN-550a.2',
            question: 'What program details apply (counterparties, collateral types, indemnification)?',
            type: 'text'
        }
    ],
    'FN-IN-550a.3': [
        {
            id: 'FN-IN-550a.3-1',
            code: 'FN-IN-550a.3',
            question: 'What non-insurance activities are undertaken and what risks do they pose?',
            type: 'text'
        },
        {
            id: 'FN-IN-550a.3-2',
            code: 'FN-IN-550a.3',
            question: 'What frameworks and controls manage these risks?',
            type: 'text'
        },
        {
            id: 'FN-IN-550a.3-3',
            code: 'FN-IN-550a.3',
            question: 'What governance processes apply?',
            type: 'text'
        }
    ],
    'FN-IN-000.A': [
        {
            id: 'FN-IN-000.A-1',
            code: 'FN-IN-000.A',
            question: 'Please provide the number of policies in force for Property & Casualty.',
            type: 'text'
        },
        {
            id: 'FN-IN-000.A-2',
            code: 'FN-IN-000.A',
            question: 'Please provide the number of policies in force for Life.',
            type: 'text'
        },
        {
            id: 'FN-IN-000.A-3',
            code: 'FN-IN-000.A',
            question: 'Please provide the number of policies in force for Assumed reinsurance.',
            type: 'text'
        },
        {
            id: 'FN-IN-000.A-4',
            code: 'FN-IN-000.A',
            question: 'Please describe definitions and methodologies used.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Insurance questionnaire...');
    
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
    
    console.log('SASB Insurance questionnaire initialized successfully');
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
                <strong>Category:</strong> ${selectedSasbCategory?.replace('-', ' ').toUpperCase() || 'FINANCIALS'} | 
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Insurance'}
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
        'transparent-information': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'esg-investment-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'responsible-behavior-policies': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'financed-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'risk-exposure': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'systemic-risk-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'policies-in-force': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>'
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
            <h3>Welcome to the SASB Insurance Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Insurance sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Insurance questionnaire...');
    initializeSASBQuestionnaire();
});
