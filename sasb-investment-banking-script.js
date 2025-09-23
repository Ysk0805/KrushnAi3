// SASB Investment Banking & Brokerage Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Investment Banking & Brokerage');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'financials' || selectedSasbIndustry !== 'Investment Banking & Brokerage') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, financials, Investment Banking & Brokerage');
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
            'employee-diversity-inclusion': {
                name: 'EMPLOYEE DIVERSITY & INCLUSION',
                disclosures: {
                    'FN-IB-330a.1': 'Percentage of Gender and Racial/Ethnic Group Representation (FN-IB-330a.1)'
                }
            },
            'esg-integration': {
                name: 'INCORPORATION OF ESG FACTORS IN INVESTMENT BANKING & BROKERAGE ACTIVITIES',
                disclosures: {
                    'FN-IB-410a.1': 'Revenue from Underwriting, Advisory, and Securitization Transactions (FN-IB-410a.1)',
                    'FN-IB-410a.2': 'Number and Total Value of Investments and Loans (FN-IB-410a.2)',
                    'FN-IB-410a.3': 'Description of Approach to ESG Factors (FN-IB-410a.3)'
                }
            },
            'business-ethics': {
                name: 'BUSINESS ETHICS',
                disclosures: {
                    'FN-IB-510a.1': 'Total Amount of Monetary Losses from Legal Proceedings (FN-IB-510a.1)',
                    'FN-IB-510a.2': 'Description of Whistleblower Policies and Procedures (FN-IB-510a.2)'
                }
            },
            'professional-integrity': {
                name: 'PROFESSIONAL INTEGRITY (INCLUDING DUTY OF CARE)',
                disclosures: {
                    'FN-IB-510b.1': 'Number and Percentage of Licensed Employees (FN-IB-510b.1)',
                    'FN-IB-510b.2': 'Number of Mediation and Arbitration Cases (FN-IB-510b.2)',
                    'FN-IB-510b.3': 'Total Amount of Monetary Losses from Professional Integrity (FN-IB-510b.3)',
                    'FN-IB-510b.4': 'Description of Approach to Professional Integrity (FN-IB-510b.4)'
                }
            },
            'systemic-risk-management': {
                name: 'SYSTEMIC RISK MANAGEMENT',
                disclosures: {
                    'FN-IB-550a.1': 'Global Systemically Important Bank (G-SIB) Score (FN-IB-550a.1)',
                    'FN-IB-550a.2': 'Description of Approach to Stress Tests (FN-IB-550a.2)'
                }
            },
            'employee-incentives-risk': {
                name: 'EMPLOYEE INCENTIVES & RISK TAKING',
                disclosures: {
                    'FN-IB-550b.1': 'Percentage of Total Remuneration that is Variable (FN-IB-550b.1)',
                    'FN-IB-550b.2': 'Percentage of Variable Remuneration Deferred (FN-IB-550b.2)',
                    'FN-IB-550b.3': 'Discussion of Policies around Level 3 Assets (FN-IB-550b.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'transaction-metrics': {
                name: 'TRANSACTION METRICS',
                disclosures: {
                    'FN-IB-000.A': 'Number and Value of Underwriting, Advisory, and Securitization Transactions (FN-IB-000.A)',
                    'FN-IB-000.B': 'Number and Value of Proprietary Investments and Loans (FN-IB-000.B)',
                    'FN-IB-000.C': 'Number and Value of Market Making Transactions (FN-IB-000.C)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FN-IB-330a.1': [
        {
            id: 'FN-IB-330a.1-1',
            code: 'FN-IB-330a.1',
            question: 'Provide headcount and percentage breakdown by gender for: (a) executive management, (b) non-executive management, (c) professionals, (d) all other employees.',
            type: 'text'
        },
        {
            id: 'FN-IB-330a.1-2',
            code: 'FN-IB-330a.1',
            question: 'Provide headcount and percentage breakdown by racial/ethnic group for the same four categories.',
            type: 'text'
        },
        {
            id: 'FN-IB-330a.1-3',
            code: 'FN-IB-330a.1',
            question: 'Define the job levels used and the geographic scope included.',
            type: 'text'
        },
        {
            id: 'FN-IB-330a.1-4',
            code: 'FN-IB-330a.1',
            question: 'State the data as of the period end and disclose any exclusions/assumptions.',
            type: 'text'
        }
    ],
    'FN-IB-410a.1': [
        {
            id: 'FN-IB-410a.1-1',
            code: 'FN-IB-410a.1',
            question: 'Report revenue from transactions that incorporated ESG factors, disaggregated by: (a) underwriting, (b) advisory, (c) securitization.',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.1-2',
            code: 'FN-IB-410a.1',
            question: 'For each of (a)–(c), disaggregate by industry using GICS (6-digit where available) for at least the top ten industries by amount or those ≥2% of total.',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.1-3',
            code: 'FN-IB-410a.1',
            question: 'Describe the criteria used to determine that a transaction incorporated ESG factors (e.g., ESRM review, screening, integration policy).',
            type: 'text'
        }
    ],
    'FN-IB-410a.2': [
        {
            id: 'FN-IB-410a.2-1',
            code: 'FN-IB-410a.2',
            question: 'Provide the number and total value of proprietary investments and relationship loans that incorporated ESG factors during the period.',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.2-2',
            code: 'FN-IB-410a.2',
            question: 'Disaggregate by industry (GICS, 6-digit where available) for at least the top ten industries by exposure or those ≥2% of the portfolio.',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.2-3',
            code: 'FN-IB-410a.2',
            question: 'List asset classes included (e.g., debt securities/loans, public/private equity, infrastructure, real estate) and any exclusions (e.g., retail/commercial/mortgage lending).',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.2-4',
            code: 'FN-IB-410a.2',
            question: 'Briefly describe the integration approach applied to these investments/loans.',
            type: 'text'
        }
    ],
    'FN-IB-410a.3': [
        {
            id: 'FN-IB-410a.3-1',
            code: 'FN-IB-410a.3',
            question: 'Describe policies, processes, and governance for ESG integration across: (a) underwriting, (b) advisory, (c) securitization, (d) investing & lending, and (e) securities services (where applicable).',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.3-2',
            code: 'FN-IB-410a.3',
            question: 'Summarize screening/ESRM thresholds, sector frameworks, and escalation/approval procedures.',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.3-3',
            code: 'FN-IB-410a.3',
            question: 'Describe training, data sources, and tools used (e.g., internal research, external ratings).',
            type: 'text'
        },
        {
            id: 'FN-IB-410a.3-4',
            code: 'FN-IB-410a.3',
            question: 'Explain how ESG integration influences pricing, structuring, committee decisions, and post-deal monitoring.',
            type: 'text'
        }
    ],
    'FN-IB-510a.1': [
        {
            id: 'FN-IB-510a.1-1',
            code: 'FN-IB-510a.1',
            question: 'Disclose the total monetary losses recognized during the reporting period from legal proceedings in scope of this metric.',
            type: 'text'
        },
        {
            id: 'FN-IB-510a.1-2',
            code: 'FN-IB-510a.1',
            question: 'Provide a brief breakdown by matter type (fraud, insider trading, anti-trust/anti-competitive, market manipulation, malpractice, other), if available.',
            type: 'text'
        },
        {
            id: 'FN-IB-510a.1-3',
            code: 'FN-IB-510a.1',
            question: 'Describe any methodological notes (materiality thresholds, timing of recognition).',
            type: 'text'
        }
    ],
    'FN-IB-510a.2': [
        {
            id: 'FN-IB-510a.2-1',
            code: 'FN-IB-510a.2',
            question: 'Provide a summary of whistleblower policies, reporting channels (anonymous options), protections, and non-retaliation statements.',
            type: 'text'
        },
        {
            id: 'FN-IB-510a.2-2',
            code: 'FN-IB-510a.2',
            question: 'Describe governance and oversight, investigation processes, and training/communication.',
            type: 'text'
        },
        {
            id: 'FN-IB-510a.2-3',
            code: 'FN-IB-510a.2',
            question: 'State whether policies apply to employees, contractors, and third parties and the jurisdictions covered.',
            type: 'text'
        }
    ],
    'FN-IB-510b.1': [
        {
            id: 'FN-IB-510b.1-1',
            code: 'FN-IB-510b.1',
            question: 'Provide the number and percentage of licensed employees and identified decision-makers with the specified records during the reporting period.',
            type: 'text'
        },
        {
            id: 'FN-IB-510b.1-2',
            code: 'FN-IB-510b.1',
            question: 'Define "identified decision-makers," data sources used, and the look-back period and jurisdictions covered.',
            type: 'text'
        },
        {
            id: 'FN-IB-510b.1-3',
            code: 'FN-IB-510b.1',
            question: 'Outline any remediation or disciplinary actions taken.',
            type: 'text'
        }
    ],
    'FN-IB-510b.2': [
        {
            id: 'FN-IB-510b.2-1',
            code: 'FN-IB-510b.2',
            question: 'Report the number of cases, disaggregated by party: (a) clients, (b) employees, (c) other.',
            type: 'text'
        },
        {
            id: 'FN-IB-510b.2-2',
            code: 'FN-IB-510b.2',
            question: 'Provide case outcomes categories where available (e.g., dismissed, settled, award for/against).',
            type: 'text'
        }
    ],
    'FN-IB-510b.3': [
        {
            id: 'FN-IB-510b.3-1',
            code: 'FN-IB-510b.3',
            question: 'Disclose the total monetary losses recognized during the reporting period related to professional integrity/duty-of-care proceedings.',
            type: 'text'
        },
        {
            id: 'FN-IB-510b.3-2',
            code: 'FN-IB-510b.3',
            question: 'Provide high-level breakdown by matter type or business line, if available.',
            type: 'text'
        },
        {
            id: 'FN-IB-510b.3-3',
            code: 'FN-IB-510b.3',
            question: 'Note estimation or recognition methodologies and thresholds.',
            type: 'text'
        }
    ],
    'FN-IB-510b.4': [
        {
            id: 'FN-IB-510b.4-1',
            code: 'FN-IB-510b.4',
            question: 'Describe policies, controls, and monitoring to ensure professional integrity and duty of care (e.g., suitability, conflicts management, best execution).',
            type: 'text'
        },
        {
            id: 'FN-IB-510b.4-2',
            code: 'FN-IB-510b.4',
            question: 'Summarize training, licensing/registration oversight, surveillance, and culture/conduct programs.',
            type: 'text'
        },
        {
            id: 'FN-IB-510b.4-3',
            code: 'FN-IB-510b.4',
            question: 'Explain governance (e.g., compliance, risk, internal audit) and escalation processes.',
            type: 'text'
        }
    ],
    'FN-IB-550a.1': [
        {
            id: 'FN-IB-550a.1-1',
            code: 'FN-IB-550a.1',
            question: 'If applicable, disclose the G-SIB score by Basel Committee categories and the bucket assigned at period end.',
            type: 'text'
        },
        {
            id: 'FN-IB-550a.1-2',
            code: 'FN-IB-550a.1',
            question: 'Provide references to the regulatory filings and any material changes year over year.',
            type: 'text'
        }
    ],
    'FN-IB-550a.2': [
        {
            id: 'FN-IB-550a.2-1',
            code: 'FN-IB-550a.2',
            question: 'Describe the stress testing framework (scenarios, frequency, scope, governance).',
            type: 'text'
        },
        {
            id: 'FN-IB-550a.2-2',
            code: 'FN-IB-550a.2',
            question: 'Explain how results inform capital planning, risk appetite, liquidity/funding, and strategic decisions.',
            type: 'text'
        },
        {
            id: 'FN-IB-550a.2-3',
            code: 'FN-IB-550a.2',
            question: 'Summarize remedial actions or enhancements undertaken based on stress-test outcomes.',
            type: 'text'
        }
    ],
    'FN-IB-550b.1': [
        {
            id: 'FN-IB-550b.1-1',
            code: 'FN-IB-550b.1',
            question: 'Disclose the percentage of total remuneration that is variable for Material Risk Takers (MRTs).',
            type: 'text'
        },
        {
            id: 'FN-IB-550b.1-2',
            code: 'FN-IB-550b.1',
            question: 'Define MRTs for your organization and list covered businesses/jurisdictions.',
            type: 'text'
        }
    ],
    'FN-IB-550b.2': [
        {
            id: 'FN-IB-550b.2-1',
            code: 'FN-IB-550b.2',
            question: 'Disclose the percentage of variable remuneration deferred for MRTs and the deferral horizon (e.g., years, vesting).',
            type: 'text'
        },
        {
            id: 'FN-IB-550b.2-2',
            code: 'FN-IB-550b.2',
            question: 'Describe forms of deferral (cash, equity, performance-linked instruments) and malus/clawback provisions.',
            type: 'text'
        }
    ],
    'FN-IB-550b.3': [
        {
            id: 'FN-IB-550b.3-1',
            code: 'FN-IB-550b.3',
            question: 'Describe policies and controls for valuation governance of Level 3 instruments (independent price verification, model validation, valuation adjustments).',
            type: 'text'
        },
        {
            id: 'FN-IB-550b.3-2',
            code: 'FN-IB-550b.3',
            question: 'Summarize roles and responsibilities (front office, valuation control, model risk, internal audit) and frequency of reviews.',
            type: 'text'
        },
        {
            id: 'FN-IB-550b.3-3',
            code: 'FN-IB-550b.3',
            question: 'Explain exception handling, back-testing, and escalation procedures.',
            type: 'text'
        }
    ],
    'FN-IB-000.A': [
        {
            id: 'FN-IB-000.A-1',
            code: 'FN-IB-000.A',
            question: 'Provide the number and aggregate value of transactions for: (a) underwriting, (b) advisory, (c) securitization.',
            type: 'text'
        },
        {
            id: 'FN-IB-000.A-2',
            code: 'FN-IB-000.A',
            question: 'For syndicate transactions, include only the value for which your entity was accountable.',
            type: 'text'
        },
        {
            id: 'FN-IB-000.A-3',
            code: 'FN-IB-000.A',
            question: 'Provide brief method notes (e.g., inclusions/exclusions, currency, FX rates).',
            type: 'text'
        }
    ],
    'FN-IB-000.B': [
        {
            id: 'FN-IB-000.B-1',
            code: 'FN-IB-000.B',
            question: 'Provide the number and aggregate value of proprietary investments and loans outstanding/initiated during the period.',
            type: 'text'
        },
        {
            id: 'FN-IB-000.B-2',
            code: 'FN-IB-000.B',
            question: 'Disaggregate by sector using GICS (state level of granularity used; 6-digit preferred).',
            type: 'text'
        },
        {
            id: 'FN-IB-000.B-3',
            code: 'FN-IB-000.B',
            question: 'Specify scope (e.g., balance-sheet investments, relationship lending) and exclude retail/commercial/mortgage lending, if not applicable per policy.',
            type: 'text'
        }
    ],
    'FN-IB-000.C': [
        {
            id: 'FN-IB-000.C-1',
            code: 'FN-IB-000.C',
            question: 'Provide the number and aggregate value of market-making transactions for each product category (a)–(e).',
            type: 'text'
        },
        {
            id: 'FN-IB-000.C-2',
            code: 'FN-IB-000.C',
            question: 'Describe definitions used for "market making" across businesses and any exclusions (e.g., agency only).',
            type: 'text'
        },
        {
            id: 'FN-IB-000.C-3',
            code: 'FN-IB-000.C',
            question: 'State data sources/systems and any assumptions.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Investment Banking questionnaire...');
    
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
    
    console.log('SASB Investment Banking questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Investment Banking & Brokerage'}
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
        'employee-diversity-inclusion': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'esg-integration': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-ethics': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'professional-integrity': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'systemic-risk-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'employee-incentives-risk': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'transaction-metrics': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>'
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
            <h3>Welcome to the SASB Investment Banking & Brokerage Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Investment Banking & Brokerage sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Investment Banking questionnaire...');
    initializeSASBQuestionnaire();
});
