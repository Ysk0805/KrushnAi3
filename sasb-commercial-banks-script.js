// SASB Commercial Banks Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Commercial Banks');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'financials' || selectedSasbIndustry !== 'Commercial Banks') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, financials, Commercial Banks');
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
            'data-security': {
                name: 'DATA SECURITY',
                disclosures: {
                    'FN-CB-230a.1': 'Number of Data Breaches and Account Holders Affected (FN-CB-230a.1)',
                    'FN-CB-230a.2': 'Description of Approach to Data Security Risks (FN-CB-230a.2)'
                }
            },
            'financial-inclusion': {
                name: 'FINANCIAL INCLUSION & CAPACITY BUILDING',
                disclosures: {
                    'FN-CB-240a.1': 'Number and Amount of Qualifying Loans Outstanding (FN-CB-240a.1)',
                    'FN-CB-240a.2': 'Number and Amount of Past-Due Qualifying Loans (FN-CB-240a.2)',
                    'FN-CB-240a.3': 'Number of No-Cost Retail Checking Accounts (FN-CB-240a.3)',
                    'FN-CB-240a.4': 'Number of Participants in Financial Literacy Initiatives (FN-CB-240a.4)'
                }
            },
            'esg-factors-credit': {
                name: 'INCORPORATION OF ESG FACTORS IN CREDIT ANALYSIS',
                disclosures: {
                    'FN-CB-410a.2': 'Description of Approach to ESG Factors in Credit Analysis (FN-CB-410a.2)'
                }
            },
            'financed-emissions': {
                name: 'FINANCED EMISSIONS',
                disclosures: {
                    'FN-CB-410b.1': 'Absolute Gross Financed Emissions (FN-CB-410b.1)',
                    'FN-CB-410b.2': 'Gross Exposure for Each Industry by Asset Class (FN-CB-410b.2)',
                    'FN-CB-410b.3': 'Percentage of Gross Exposure Included (FN-CB-410b.3)',
                    'FN-CB-410b.4': 'Methodology Used to Calculate Financed Emissions (FN-CB-410b.4)'
                }
            },
            'business-ethics': {
                name: 'BUSINESS ETHICS',
                disclosures: {
                    'FN-CB-510a.1': 'Total Amount of Monetary Losses from Legal Proceedings (FN-CB-510a.1)',
                    'FN-CB-510a.2': 'Description of Whistleblower Policies and Procedures (FN-CB-510a.2)'
                }
            },
            'systemic-risk': {
                name: 'SYSTEMIC RISK MANAGEMENT',
                disclosures: {
                    'FN-CB-550a.1': 'G-SIB Score by Category (FN-CB-550a.1)',
                    'FN-CB-550a.2': 'Integration of Stress Test Results (FN-CB-550a.2)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'checking-savings-accounts': {
                name: 'CHECKING AND SAVINGS ACCOUNTS BY SEGMENT',
                disclosures: {
                    'FN-CB-000.A': 'Number and Value of Checking and Savings Accounts (FN-CB-000.A)'
                }
            },
            'loans-by-segment': {
                name: 'LOANS BY SEGMENT',
                disclosures: {
                    'FN-CB-000.B': 'Number and Value of Loans by Segment (FN-CB-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FN-CB-230a.1': [
        {
            id: 'FN-CB-230a.1-1',
            code: 'FN-CB-230a.1',
            question: 'How many data breaches occurred during the reporting period?',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.1-2',
            code: 'FN-CB-230a.1',
            question: 'Of these, what percentage involved personally identifiable information (PII)?',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.1-3',
            code: 'FN-CB-230a.1',
            question: 'How many account holders were affected?',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.1-4',
            code: 'FN-CB-230a.1',
            question: 'Provide root cause categories (e.g., phishing, ransomware, insider threat, vendor breach).',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.1-5',
            code: 'FN-CB-230a.1',
            question: 'Describe material impacts (financial loss, regulatory action, litigation, reputational harm).',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.1-6',
            code: 'FN-CB-230a.1',
            question: 'Disclose whether customers, regulators, and other stakeholders were notified.',
            type: 'text'
        }
    ],
    'FN-CB-230a.2': [
        {
            id: 'FN-CB-230a.2-1',
            code: 'FN-CB-230a.2',
            question: 'Describe your cybersecurity governance structure, including board and management oversight.',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.2-2',
            code: 'FN-CB-230a.2',
            question: 'List frameworks, standards, and controls adopted (e.g., NIST CSF, ISO 27001, COBIT, SOC 2).',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.2-3',
            code: 'FN-CB-230a.2',
            question: 'Explain your approach to data encryption, multi-factor authentication, and endpoint protection.',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.2-4',
            code: 'FN-CB-230a.2',
            question: 'Describe third-party/vendor data security risk management (due diligence, monitoring, SLAs).',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.2-5',
            code: 'FN-CB-230a.2',
            question: 'Summarize incident response procedures, including detection, testing, and communication.',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.2-6',
            code: 'FN-CB-230a.2',
            question: 'Provide details on penetration testing, red-team exercises, and vulnerability scanning.',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.2-7',
            code: 'FN-CB-230a.2',
            question: 'Explain how you remediate audit or test findings, including timelines and accountability.',
            type: 'text'
        },
        {
            id: 'FN-CB-230a.2-8',
            code: 'FN-CB-230a.2',
            question: 'Disclose training/awareness programs (coverage, frequency, phishing simulations, metrics).',
            type: 'text'
        }
    ],
    'FN-CB-240a.1': [
        {
            id: 'FN-CB-240a.1-1',
            code: 'FN-CB-240a.1',
            question: 'Total number of qualifying loans outstanding.',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.1-2',
            code: 'FN-CB-240a.1',
            question: 'Total dollar amount of qualifying loans.',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.1-3',
            code: 'FN-CB-240a.1',
            question: 'Describe programs and eligibility criteria (e.g., SBA loans, CDFI partnerships, microfinance).',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.1-4',
            code: 'FN-CB-240a.1',
            question: 'Provide a breakdown by region, borrower segment, or product type.',
            type: 'text'
        }
    ],
    'FN-CB-240a.2': [
        {
            id: 'FN-CB-240a.2-1',
            code: 'FN-CB-240a.2',
            question: 'Number of qualifying loans that are past due, in nonaccrual, or in forbearance.',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.2-2',
            code: 'FN-CB-240a.2',
            question: 'Total dollar amount of such loans.',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.2-3',
            code: 'FN-CB-240a.2',
            question: 'Define "past due," "nonaccrual," and "forbearance" as used in reporting.',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.2-4',
            code: 'FN-CB-240a.2',
            question: 'Summarize collection, restructuring, or recovery practices.',
            type: 'text'
        }
    ],
    'FN-CB-240a.3': [
        {
            id: 'FN-CB-240a.3-1',
            code: 'FN-CB-240a.3',
            question: 'Number of no-cost accounts opened and active for unbanked/underbanked customers.',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.3-2',
            code: 'FN-CB-240a.3',
            question: 'Define how you identify "unbanked" or "underbanked" (e.g., census data, internal scoring, regulator definitions).',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.3-3',
            code: 'FN-CB-240a.3',
            question: 'Provide account retention rates and usage levels (e.g., active balances, transaction activity).',
            type: 'text'
        }
    ],
    'FN-CB-240a.4': [
        {
            id: 'FN-CB-240a.4-1',
            code: 'FN-CB-240a.4',
            question: 'Total number of participants in financial literacy programs.',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.4-2',
            code: 'FN-CB-240a.4',
            question: 'Describe types of programs (workshops, digital tools, in-school sessions, partnerships).',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.4-3',
            code: 'FN-CB-240a.4',
            question: 'Identify target populations (low-income, youth, minorities, rural).',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.4-4',
            code: 'FN-CB-240a.4',
            question: 'Describe delivery channels (in-person, online, mobile apps).',
            type: 'text'
        },
        {
            id: 'FN-CB-240a.4-5',
            code: 'FN-CB-240a.4',
            question: 'Share impact metrics (knowledge improvement, account uptake, loan repayment rates).',
            type: 'text'
        }
    ],
    'FN-CB-410a.2': [
        {
            id: 'FN-CB-410a.2-1',
            code: 'FN-CB-410a.2',
            question: 'Summarize policies and procedures for integrating ESG into lending/project finance.',
            type: 'text'
        },
        {
            id: 'FN-CB-410a.2-2',
            code: 'FN-CB-410a.2',
            question: 'Identify responsible teams/roles (credit risk, ESG risk, investment committees).',
            type: 'text'
        },
        {
            id: 'FN-CB-410a.2-3',
            code: 'FN-CB-410a.2',
            question: 'Describe how ESG factors influence creditworthiness, terms, or loan pricing.',
            type: 'text'
        },
        {
            id: 'FN-CB-410a.2-4',
            code: 'FN-CB-410a.2',
            question: 'Provide examples of ESG considerations (climate risk in energy lending, governance in corporate lending).',
            type: 'text'
        },
        {
            id: 'FN-CB-410a.2-5',
            code: 'FN-CB-410a.2',
            question: 'Describe scenario analysis or portfolio stress-testing linked to ESG factors.',
            type: 'text'
        },
        {
            id: 'FN-CB-410a.2-6',
            code: 'FN-CB-410a.2',
            question: 'Highlight concentrations of credit exposure to ESG-sensitive sectors (oil & gas, mining, real estate).',
            type: 'text'
        },
        {
            id: 'FN-CB-410a.2-7',
            code: 'FN-CB-410a.2',
            question: 'Outline data sources (PCAF, CDP, Bloomberg, MSCI) and quality assurance processes.',
            type: 'text'
        },
        {
            id: 'FN-CB-410a.2-8',
            code: 'FN-CB-410a.2',
            question: 'Describe training provided to credit officers on ESG integration.',
            type: 'text'
        }
    ],
    'FN-CB-410b.1': [
        {
            id: 'FN-CB-410b.1-1',
            code: 'FN-CB-410b.1',
            question: 'Report absolute gross financed emissions (Scope 1, 2, 3; metric tons CO₂e).',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.1-2',
            code: 'FN-CB-410b.1',
            question: 'Provide reporting boundary and attribution methodology (e.g., PCAF, equity share, EVIC).',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.1-3',
            code: 'FN-CB-410b.1',
            question: 'Specify asset classes included (corporate loans, mortgages, project finance, securities).',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.1-4',
            code: 'FN-CB-410b.1',
            question: 'Disclose data quality tiers, assumptions, treatment of missing data.',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.1-5',
            code: 'FN-CB-410b.1',
            question: 'Provide base year, restatement policies, and whether external assurance is obtained.',
            type: 'text'
        }
    ],
    'FN-CB-410b.2': [
        {
            id: 'FN-CB-410b.2-1',
            code: 'FN-CB-410b.2',
            question: 'Report gross exposure (currency) by industry and asset class.',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.2-2',
            code: 'FN-CB-410b.2',
            question: 'Define asset classes used and explain any differences from financial statements.',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.2-3',
            code: 'FN-CB-410b.2',
            question: 'Provide top 5–10 sectors by exposure.',
            type: 'text'
        }
    ],
    'FN-CB-410b.3': [
        {
            id: 'FN-CB-410b.3-1',
            code: 'FN-CB-410b.3',
            question: 'Percentage of gross exposure included in financed emissions calculation.',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.3-2',
            code: 'FN-CB-410b.3',
            question: 'Explain exclusions and coverage gaps (industries, asset classes, geographies).',
            type: 'text'
        }
    ],
    'FN-CB-410b.4': [
        {
            id: 'FN-CB-410b.4-1',
            code: 'FN-CB-410b.4',
            question: 'Describe methodology, standards, and tools used (e.g., PCAF, SBTi, GHG Protocol).',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.4-2',
            code: 'FN-CB-410b.4',
            question: 'Explain treatment of overlaps/double counting across asset classes.',
            type: 'text'
        },
        {
            id: 'FN-CB-410b.4-3',
            code: 'FN-CB-410b.4',
            question: 'Describe quality assurance and third-party verification processes.',
            type: 'text'
        }
    ],
    'FN-CB-510a.1': [
        {
            id: 'FN-CB-510a.1-1',
            code: 'FN-CB-510a.1',
            question: 'Report total monetary losses from legal proceedings (currency).',
            type: 'text'
        },
        {
            id: 'FN-CB-510a.1-2',
            code: 'FN-CB-510a.1',
            question: 'Provide nature, type, and status of proceedings (e.g., fraud, AML, consumer protection, antitrust).',
            type: 'text'
        },
        {
            id: 'FN-CB-510a.1-3',
            code: 'FN-CB-510a.1',
            question: 'Distinguish between settled, pending, or dismissed cases.',
            type: 'text'
        }
    ],
    'FN-CB-510a.2': [
        {
            id: 'FN-CB-510a.2-1',
            code: 'FN-CB-510a.2',
            question: 'Describe scope of whistleblower policy (covered employees, contractors, third parties).',
            type: 'text'
        },
        {
            id: 'FN-CB-510a.2-2',
            code: 'FN-CB-510a.2',
            question: 'Provide channels for reporting (hotline, web, in-person, anonymous).',
            type: 'text'
        },
        {
            id: 'FN-CB-510a.2-3',
            code: 'FN-CB-510a.2',
            question: 'Outline protections against retaliation.',
            type: 'text'
        },
        {
            id: 'FN-CB-510a.2-4',
            code: 'FN-CB-510a.2',
            question: 'Describe process for investigation, escalation, and board oversight.',
            type: 'text'
        },
        {
            id: 'FN-CB-510a.2-5',
            code: 'FN-CB-510a.2',
            question: 'Provide training coverage rates and awareness initiatives.',
            type: 'text'
        },
        {
            id: 'FN-CB-510a.2-6',
            code: 'FN-CB-510a.2',
            question: 'Report number of whistleblower cases raised and resolved (aggregated).',
            type: 'text'
        }
    ],
    'FN-CB-550a.1': [
        {
            id: 'FN-CB-550a.1-1',
            code: 'FN-CB-550a.1',
            question: 'Report G-SIB scores by category: Size, Interconnectedness, Substitutability/Complexity, Cross-jurisdictional activity, Additional risk indicators.',
            type: 'text'
        },
        {
            id: 'FN-CB-550a.1-2',
            code: 'FN-CB-550a.1',
            question: 'If not applicable, state "Not a G-SIB" and explain.',
            type: 'text'
        }
    ],
    'FN-CB-550a.2': [
        {
            id: 'FN-CB-550a.2-1',
            code: 'FN-CB-550a.2',
            question: 'Describe stress testing frameworks (regulatory and internal).',
            type: 'text'
        },
        {
            id: 'FN-CB-550a.2-2',
            code: 'FN-CB-550a.2',
            question: 'Summarize scenarios used (macro, climate, credit, liquidity).',
            type: 'text'
        },
        {
            id: 'FN-CB-550a.2-3',
            code: 'FN-CB-550a.2',
            question: 'Explain how results inform capital planning, risk appetite, liquidity buffers, and business strategy.',
            type: 'text'
        },
        {
            id: 'FN-CB-550a.2-4',
            code: 'FN-CB-550a.2',
            question: 'Provide examples of enhancements made based on results (e.g., divestments, new hedging strategies, capital raising).',
            type: 'text'
        }
    ],
    'FN-CB-000.A': [
        {
            id: 'FN-CB-000.A-1',
            code: 'FN-CB-000.A',
            question: 'Personal (Retail Customers): Number of accounts and total value of deposits (currency).',
            type: 'text'
        },
        {
            id: 'FN-CB-000.A-2',
            code: 'FN-CB-000.A',
            question: 'Small Business: Number of accounts and total value of deposits (currency).',
            type: 'text'
        },
        {
            id: 'FN-CB-000.A-3',
            code: 'FN-CB-000.A',
            question: 'Corporate / Institutional (if applicable): Number of accounts and total value of deposits (currency).',
            type: 'text'
        }
    ],
    'FN-CB-000.B': [
        {
            id: 'FN-CB-000.B-1',
            code: 'FN-CB-000.B',
            question: 'Personal (Consumer Loans): Number of loans and total principal value outstanding (currency). Examples: mortgages, auto loans, personal lines of credit, credit cards.',
            type: 'text'
        },
        {
            id: 'FN-CB-000.B-2',
            code: 'FN-CB-000.B',
            question: 'Small Business Loans: Number of loans and total principal value outstanding (currency). Include loans for working capital, equipment financing, and commercial real estate under small business classification.',
            type: 'text'
        },
        {
            id: 'FN-CB-000.B-3',
            code: 'FN-CB-000.B',
            question: 'Corporate Loans: Number of loans and total principal value outstanding (currency). Include large commercial loans, syndicated loans, project finance.',
            type: 'text'
        },
        {
            id: 'FN-CB-000.B-4',
            code: 'FN-CB-000.B',
            question: 'Other Loan Categories (if applicable): Specify category, number of loans, and total principal value outstanding (currency).',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Commercial Banks questionnaire...');
    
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
    
    console.log('SASB Commercial Banks questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Commercial Banks'}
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
        'data-security': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'financial-inclusion': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'esg-factors-credit': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'financed-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-ethics': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'systemic-risk': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'checking-savings-accounts': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'loans-by-segment': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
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
            <h3>Welcome to the SASB Commercial Banks Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Commercial Banks sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Commercial Banks questionnaire...');
    initializeSASBQuestionnaire();
});
