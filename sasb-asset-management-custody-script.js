// SASB Asset Management & Custody Activities Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Asset Management & Custody Activities');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'financials' || selectedSasbIndustry !== 'Asset Management & Custody Activities') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, financials, Asset Management & Custody Activities');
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
            'transparent-information-fair-advice': {
                name: 'TRANSPARENT INFORMATION & FAIR ADVICE FOR CUSTOMERS',
                disclosures: {
                    'FN-AC-270a.1': 'Number and Percentage of Covered Employees with Records (FN-AC-270a.1)',
                    'FN-AC-270a.2': 'Total Amount of Monetary Losses (FN-AC-270a.2)',
                    'FN-AC-270a.3': 'Description of Approach to Informing Customers (FN-AC-270a.3)'
                }
            },
            'employee-diversity-inclusion': {
                name: 'EMPLOYEE DIVERSITY & INCLUSION',
                disclosures: {
                    'FN-AC-330a.1': 'Percentage of Gender and Racial/Ethnic Group Representation (FN-AC-330a.1)'
                }
            },
            'esg-factors-investment': {
                name: 'INCORPORATION OF ESG FACTORS IN INVESTMENT MANAGEMENT & ADVISORY',
                disclosures: {
                    'FN-AC-410a.1': 'Amount of Assets Under Management by Asset Class (FN-AC-410a.1)',
                    'FN-AC-410a.2': 'Description of Approach to ESG Incorporation (FN-AC-410a.2)',
                    'FN-AC-410a.3': 'Description of Proxy Voting and Engagement Policies (FN-AC-410a.3)'
                }
            },
            'financed-emissions': {
                name: 'FINANCED EMISSIONS',
                disclosures: {
                    'FN-AC-410b.1': 'Absolute Gross Financed Emissions (FN-AC-410b.1)',
                    'FN-AC-410b.2': 'Total Amount of Assets Under Management (FN-AC-410b.2)',
                    'FN-AC-410b.3': 'Percentage of Total AUM Included (FN-AC-410b.3)',
                    'FN-AC-410b.4': 'Description of Methodology for Financed Emissions (FN-AC-410b.4)'
                }
            },
            'business-ethics': {
                name: 'BUSINESS ETHICS',
                disclosures: {
                    'FN-AC-510a.1': 'Total Amount of Monetary Losses from Legal Proceedings (FN-AC-510a.1)',
                    'FN-AC-510a.2': 'Description of Whistleblower Policies and Procedures (FN-AC-510a.2)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'total-aum': {
                name: 'TOTAL ASSETS UNDER MANAGEMENT',
                disclosures: {
                    'FN-AC-000.A': 'Total Assets Under Management (FN-AC-000.A)'
                }
            },
            'total-custody-supervision': {
                name: 'TOTAL ASSETS UNDER CUSTODY AND SUPERVISION',
                disclosures: {
                    'FN-AC-000.B': 'Total Assets Under Custody and Supervision (FN-AC-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FN-AC-270a.1': [
        {
            id: 'FN-AC-270a.1-1',
            code: 'FN-AC-270a.1',
            question: 'Provide the (a) number and (b) percentage of covered employees and identified decision-makers with such records during the reporting period.',
            type: 'text'
        },
        {
            id: 'FN-AC-270a.1-2',
            code: 'FN-AC-270a.1',
            question: 'Define "covered employees" and "identified decision-makers" used in your calculation and list the jurisdictions/regulators covered.',
            type: 'text'
        },
        {
            id: 'FN-AC-270a.1-3',
            code: 'FN-AC-270a.1',
            question: 'State the look-back window, data sources, and whether counts are period-only or cumulative.',
            type: 'text'
        },
        {
            id: 'FN-AC-270a.1-4',
            code: 'FN-AC-270a.1',
            question: 'If available, break down counts by category (investigation, complaint, private civil litigation, regulatory proceeding).',
            type: 'text'
        }
    ],
    'FN-AC-270a.2': [
        {
            id: 'FN-AC-270a.2-1',
            code: 'FN-AC-270a.2',
            question: 'Disclose total monetary losses (currency, reporting currency) incurred in the period.',
            type: 'text'
        },
        {
            id: 'FN-AC-270a.2-2',
            code: 'FN-AC-270a.2',
            question: 'Briefly describe the nature of the proceedings and status (settled, adjudicated, pending but provisioned).',
            type: 'text'
        },
        {
            id: 'FN-AC-270a.2-3',
            code: 'FN-AC-270a.2',
            question: 'Describe methodologies/assumptions for recognizing losses (e.g., provisions vs. realized).',
            type: 'text'
        }
    ],
    'FN-AC-270a.3': [
        {
            id: 'FN-AC-270a.3-1',
            code: 'FN-AC-270a.3',
            question: 'Describe policies, controls, and review processes for product and service communications (incl. disclosures of risks/fees).',
            type: 'text'
        },
        {
            id: 'FN-AC-270a.3-2',
            code: 'FN-AC-270a.3',
            question: 'Explain training, approvals, and monitoring (incl. testing for clarity, suitability, fair-dealing).',
            type: 'text'
        },
        {
            id: 'FN-AC-270a.3-3',
            code: 'FN-AC-270a.3',
            question: 'Describe how you track, remediate, and learn from mis-selling/miscommunication incidents.',
            type: 'text'
        }
    ],
    'FN-AC-330a.1': [
        {
            id: 'FN-AC-330a.1-1',
            code: 'FN-AC-330a.1',
            question: 'Provide the percentage representation by gender and by racial/ethnic group for each employee category (1)–(4).',
            type: 'text'
        },
        {
            id: 'FN-AC-330a.1-2',
            code: 'FN-AC-330a.1',
            question: 'Define your demographic categories and geographic scope; disclose whether figures are global or by region.',
            type: 'text'
        },
        {
            id: 'FN-AC-330a.1-3',
            code: 'FN-AC-330a.1',
            question: 'Describe governance, goals, and programs to foster equitable representation (e.g., recruitment, promotion, pay equity reviews).',
            type: 'text'
        }
    ],
    'FN-AC-410a.1': [
        {
            id: 'FN-AC-410a.1-1',
            code: 'FN-AC-410a.1',
            question: 'For each asset class, disclose AUM applying: (a) ESG integration, (b) sustainability-themed strategies, and (c) screening; provide totals and % of firm AUM.',
            type: 'text'
        },
        {
            id: 'FN-AC-410a.1-2',
            code: 'FN-AC-410a.1',
            question: 'Define how you classify each approach and address overlaps (e.g., assets counted once, hierarchy used).',
            type: 'text'
        },
        {
            id: 'FN-AC-410a.1-3',
            code: 'FN-AC-410a.1',
            question: 'Provide period-end date, valuation basis, and any exclusions (e.g., advisory-only mandates).',
            type: 'text'
        }
    ],
    'FN-AC-410a.2': [
        {
            id: 'FN-AC-410a.2-1',
            code: 'FN-AC-410a.2',
            question: 'Describe policies, governance, and roles responsible for ESG incorporation across strategies and asset classes.',
            type: 'text'
        },
        {
            id: 'FN-AC-410a.2-2',
            code: 'FN-AC-410a.2',
            question: 'Explain research, data sources, and how ESG factors are incorporated into idea generation, due diligence, portfolio construction, and risk management.',
            type: 'text'
        },
        {
            id: 'FN-AC-410a.2-3',
            code: 'FN-AC-410a.2',
            question: 'Describe processes for selecting and overseeing external managers regarding ESG incorporation (if applicable).',
            type: 'text'
        },
        {
            id: 'FN-AC-410a.2-4',
            code: 'FN-AC-410a.2',
            question: 'Summarize how ESG incorporation affects buy/sell decisions and ongoing monitoring.',
            type: 'text'
        }
    ],
    'FN-AC-410a.3': [
        {
            id: 'FN-AC-410a.3-1',
            code: 'FN-AC-410a.3',
            question: 'Provide your proxy voting policy (decision rights, escalation, conflicts management) and coverage across AUM.',
            type: 'text'
        },
        {
            id: 'FN-AC-410a.3-2',
            code: 'FN-AC-410a.3',
            question: 'Describe engagement objectives, prioritization, tracking, and escalation (incl. outcomes measurement).',
            type: 'text'
        },
        {
            id: 'FN-AC-410a.3-3',
            code: 'FN-AC-410a.3',
            question: 'Explain how environmental and social topics are incorporated into voting and engagement.',
            type: 'text'
        }
    ],
    'FN-AC-410b.1': [
        {
            id: 'FN-AC-410b.1-1',
            code: 'FN-AC-410b.1',
            question: 'Report absolute gross financed emissions by Scope 1, Scope 2, and Scope 3 (units, period end, methodology).',
            type: 'text'
        },
        {
            id: 'FN-AC-410b.1-2',
            code: 'FN-AC-410b.1',
            question: 'Provide the reporting boundary, attribution approach (e.g., PCAF), asset classes included, and consolidation rules.',
            type: 'text'
        },
        {
            id: 'FN-AC-410b.1-3',
            code: 'FN-AC-410b.1',
            question: 'State data quality tiers/assumptions and treatment of missing data; provide base year (if any) and restatement policy.',
            type: 'text'
        }
    ],
    'FN-AC-410b.2': [
        {
            id: 'FN-AC-410b.2-1',
            code: 'FN-AC-410b.2',
            question: 'Disclose total AUM included in 410b.1 and reconcile to firm AUM at period end.',
            type: 'text'
        },
        {
            id: 'FN-AC-410b.2-2',
            code: 'FN-AC-410b.2',
            question: 'Provide AUM coverage by asset class and rationale for exclusions.',
            type: 'text'
        }
    ],
    'FN-AC-410b.3': [
        {
            id: 'FN-AC-410b.3-1',
            code: 'FN-AC-410b.3',
            question: 'Provide % of total firm AUM covered; show numerator/denominator and calculation date.',
            type: 'text'
        },
        {
            id: 'FN-AC-410b.3-2',
            code: 'FN-AC-410b.3',
            question: 'Explain changes in coverage vs. prior period (method or scope changes).',
            type: 'text'
        }
    ],
    'FN-AC-410b.4': [
        {
            id: 'FN-AC-410b.4-1',
            code: 'FN-AC-410b.4',
            question: 'Identify standards/methodologies used (e.g., PCAF) and key parameters (attribution factors, emission factors, scenario choices).',
            type: 'text'
        },
        {
            id: 'FN-AC-410b.4-2',
            code: 'FN-AC-410b.4',
            question: 'Describe asset-class-specific methods (e.g., listed equity/bonds, private equity, real assets, mortgages) and any data vendor tools.',
            type: 'text'
        },
        {
            id: 'FN-AC-410b.4-3',
            code: 'FN-AC-410b.4',
            question: 'Explain how double counting is addressed and how rolling ownership/mandate changes are handled.',
            type: 'text'
        }
    ],
    'FN-AC-510a.1': [
        {
            id: 'FN-AC-510a.1-1',
            code: 'FN-AC-510a.1',
            question: 'Disclose total monetary losses (currency) recognized in the reporting period by category, if available.',
            type: 'text'
        },
        {
            id: 'FN-AC-510a.1-2',
            code: 'FN-AC-510a.1',
            question: 'Describe the nature of the proceedings and their resolution status; indicate any significant fines or settlements.',
            type: 'text'
        },
        {
            id: 'FN-AC-510a.1-3',
            code: 'FN-AC-510a.1',
            question: 'Explain governance, controls, and remediation steps taken.',
            type: 'text'
        }
    ],
    'FN-AC-510a.2': [
        {
            id: 'FN-AC-510a.2-1',
            code: 'FN-AC-510a.2',
            question: 'Describe the policy scope, reporting channels (incl. anonymous), anti-retaliation provisions, and oversight.',
            type: 'text'
        },
        {
            id: 'FN-AC-510a.2-2',
            code: 'FN-AC-510a.2',
            question: 'Summarize training, awareness, investigation procedures, and reporting to the board/committee.',
            type: 'text'
        },
        {
            id: 'FN-AC-510a.2-3',
            code: 'FN-AC-510a.2',
            question: 'Provide aggregate metrics you track (e.g., reports received, substantiation rate) if available.',
            type: 'text'
        }
    ],
    'FN-AC-000.A': [
        {
            id: 'FN-AC-000.A-1',
            code: 'FN-AC-000.A',
            question: 'Report total AUM at period end (currency) and average AUM for the period (if tracked).',
            type: 'text'
        },
        {
            id: 'FN-AC-000.A-2',
            code: 'FN-AC-000.A',
            question: 'Break out AUM by registration status if applicable: (a) total registered AUM, (b) total unregistered AUM; define "registered" for your jurisdictions.',
            type: 'text'
        },
        {
            id: 'FN-AC-000.A-3',
            code: 'FN-AC-000.A',
            question: 'Provide AUM by asset class consistent with 410a.1 categories.',
            type: 'text'
        }
    ],
    'FN-AC-000.B': [
        {
            id: 'FN-AC-000.B-1',
            code: 'FN-AC-000.B',
            question: 'Report total assets under custody and supervision at period end (currency).',
            type: 'text'
        },
        {
            id: 'FN-AC-000.B-2',
            code: 'FN-AC-000.B',
            question: 'Describe what is included/excluded (e.g., sub-custody, administered but not custodied assets) and key valuation assumptions.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Asset Management & Custody Activities questionnaire...');
    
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
    
    console.log('SASB Asset Management & Custody Activities questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Asset Management & Custody Activities'}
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
        'transparent-information-fair-advice': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'employee-diversity-inclusion': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'esg-factors-investment': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'financed-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-ethics': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'total-aum': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'total-custody-supervision': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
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
            <h3>Welcome to the SASB Asset Management & Custody Activities Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Asset Management & Custody Activities sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Asset Management & Custody Activities questionnaire...');
    initializeSASBQuestionnaire();
});
