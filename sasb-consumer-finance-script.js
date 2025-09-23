// SASB Consumer Finance Questionnaire Script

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
        localStorage.setItem('selectedSasbIndustry', 'Consumer Finance');
        return true;
    }
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'financials' || selectedSasbIndustry !== 'Consumer Finance') {
        console.log('Validation failed, but continuing for debugging...');
        console.log('Expected: sasb, financials, Consumer Finance');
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
            'customer-privacy': {
                name: 'CUSTOMER PRIVACY',
                disclosures: {
                    'FN-CF-220a.1': 'Number of Account Holders Whose Information is Used for Secondary Purposes (FN-CF-220a.1)',
                    'FN-CF-220a.2': 'Total Amount of Monetary Losses from Customer Privacy Legal Proceedings (FN-CF-220a.2)'
                }
            },
            'data-security': {
                name: 'DATA SECURITY',
                disclosures: {
                    'FN-CF-230a.1': 'Number of Data Breaches and Account Holders Affected (FN-CF-230a.1)',
                    'FN-CF-230a.2': 'Card-Related Fraud Losses (FN-CF-230a.2)',
                    'FN-CF-230a.3': 'Description of Approach to Data Security Risks (FN-CF-230a.3)'
                }
            },
            'selling-practices': {
                name: 'SELLING PRACTICES',
                disclosures: {
                    'FN-CF-270a.1': 'Percentage of Total Remuneration for Covered Employees (FN-CF-270a.1)',
                    'FN-CF-270a.2': 'Approval Rate for Credit and Pre-Paid Products (FN-CF-270a.2)',
                    'FN-CF-270a.3': 'Average Fees and APR for Credit Products (FN-CF-270a.3)',
                    'FN-CF-270a.4': 'Number of Complaints Filed with the CFPB (FN-CF-270a.4)',
                    'FN-CF-270a.5': 'Total Amount of Monetary Losses from Legal Proceedings (FN-CF-270a.5)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'unique-consumers': {
                name: 'UNIQUE CONSUMERS WITH ACTIVE ACCOUNTS',
                disclosures: {
                    'FN-CF-000.A': 'Number of Unique Consumers with Active Accounts (FN-CF-000.A)'
                }
            },
            'account-numbers': {
                name: 'NUMBER OF ACCOUNTS',
                disclosures: {
                    'FN-CF-000.B': 'Number of Credit Card and Pre-Paid Debit Card Accounts (FN-CF-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'FN-CF-220a.1': [
        {
            id: 'FN-CF-220a.1-1',
            code: 'FN-CF-220a.1',
            question: 'Provide the number of account holders whose information was used for secondary purposes during the reporting period.',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.1-2',
            code: 'FN-CF-220a.1',
            question: 'Define "secondary purposes" used by your organization (e.g., marketing, data sharing, research).',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.1-3',
            code: 'FN-CF-220a.1',
            question: 'Describe the consents/opt-in or opt-out mechanisms and how many account holders opted out.',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.1-4',
            code: 'FN-CF-220a.1',
            question: 'Specify the data categories used (e.g., contact, demographic, transaction, geolocation).',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.1-5',
            code: 'FN-CF-220a.1',
            question: 'Identify third parties (types) with whom data was shared and the legal basis for sharing.',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.1-6',
            code: 'FN-CF-220a.1',
            question: 'Confirm whether the count includes all geographies and all product lines (credit card, personal loans, pre-paid, etc.).',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.1-7',
            code: 'FN-CF-220a.1',
            question: 'Explain measurement approach, systems, and key assumptions/exclusions.',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.1-8',
            code: 'FN-CF-220a.1',
            question: 'Provide any material changes vs. prior year (policy, scope, counting method).',
            type: 'text'
        }
    ],
    'FN-CF-220a.2': [
        {
            id: 'FN-CF-220a.2-1',
            code: 'FN-CF-220a.2',
            question: 'State the total monetary losses (currency) from customer-privacy-related legal proceedings in the period.',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.2-2',
            code: 'FN-CF-220a.2',
            question: 'Break down losses by type (fines/penalties, settlements, judgments, remediation).',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.2-3',
            code: 'FN-CF-220a.2',
            question: 'Indicate number of cases resolved and status of any ongoing cases.',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.2-4',
            code: 'FN-CF-220a.2',
            question: 'Describe root causes (e.g., unauthorized disclosure, improper sharing, consent defects).',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.2-5',
            code: 'FN-CF-220a.2',
            question: 'Note any insurance recoveries or offsets (amounts).',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.2-6',
            code: 'FN-CF-220a.2',
            question: 'Confirm scope (entities/geographies) included and any exclusions.',
            type: 'text'
        },
        {
            id: 'FN-CF-220a.2-7',
            code: 'FN-CF-220a.2',
            question: 'Summarize policy/process changes made in response.',
            type: 'text'
        }
    ],
    'FN-CF-230a.1': [
        {
            id: 'FN-CF-230a.1-1',
            code: 'FN-CF-230a.1',
            question: 'Report the number of data breaches in the period.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.1-2',
            code: 'FN-CF-230a.1',
            question: 'Of these, report the percentage that are personal data breaches (as legally defined in your jurisdictions).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.1-3',
            code: 'FN-CF-230a.1',
            question: 'Report the number of account holders affected (unique individuals).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.1-4',
            code: 'FN-CF-230a.1',
            question: 'Classify breaches by type/vector (phishing, malware, third-party vendor, lost device, internal error, etc.).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.1-5',
            code: 'FN-CF-230a.1',
            question: 'Indicate whether regulators and affected individuals were notified and notification timelines.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.1-6',
            code: 'FN-CF-230a.1',
            question: 'Provide severity categories and counts (e.g., high/medium/low) and whether PII was involved.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.1-7',
            code: 'FN-CF-230a.1',
            question: 'Describe containment and remediation steps and time to close incidents.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.1-8',
            code: 'FN-CF-230a.1',
            question: 'Confirm boundaries (owned operations, subsidiaries, joint ventures, managed service providers).',
            type: 'text'
        }
    ],
    'FN-CF-230a.2': [
        {
            id: 'FN-CF-230a.2-1',
            code: 'FN-CF-230a.2',
            question: 'Report total card-related fraud losses (currency) for the period.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.2-2',
            code: 'FN-CF-230a.2',
            question: 'Break out losses from card-not-present (CNP) transactions.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.2-3',
            code: 'FN-CF-230a.2',
            question: 'Break out losses from card-present and other fraud.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.2-4',
            code: 'FN-CF-230a.2',
            question: 'Provide loss rate per $100 (or per million) of transaction volume for CNP and card-present.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.2-5',
            code: 'FN-CF-230a.2',
            question: 'Describe controls implemented (e.g., 3-D Secure, tokenization, network token, geofencing).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.2-6',
            code: 'FN-CF-230a.2',
            question: 'Indicate chargeback volumes, win rates, and net loss after recoveries.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.2-7',
            code: 'FN-CF-230a.2',
            question: 'Provide trend vs. prior year and explain drivers (product mix, controls, fraud rings, etc.).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.2-8',
            code: 'FN-CF-230a.2',
            question: 'Confirm scope (issuer/merchant acquiring, co-brands, third-party processors).',
            type: 'text'
        }
    ],
    'FN-CF-230a.3': [
        {
            id: 'FN-CF-230a.3-1',
            code: 'FN-CF-230a.3',
            question: 'Describe your cybersecurity governance (board/management oversight, committees, frequency).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.3-2',
            code: 'FN-CF-230a.3',
            question: 'Outline your risk assessment process (frameworks, e.g., NIST/ISO; risk register; testing cadence).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.3-3',
            code: 'FN-CF-230a.3',
            question: 'Summarize technical controls (network segmentation, encryption, MFA, EDR, PAM, DLP, secure SDLC).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.3-4',
            code: 'FN-CF-230a.3',
            question: 'Explain third-party risk management (due diligence, contracting, monitoring, breach obligations).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.3-5',
            code: 'FN-CF-230a.3',
            question: 'Provide training/awareness coverage and frequency for employees and contractors.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.3-6',
            code: 'FN-CF-230a.3',
            question: 'Describe incident response (playbooks, tabletop exercises, RTO/RPO targets, lessons learned).',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.3-7',
            code: 'FN-CF-230a.3',
            question: 'Note independent assurance (SOC 2, ISO 27001, external audits, penetration tests) and findings remediation.',
            type: 'text'
        },
        {
            id: 'FN-CF-230a.3-8',
            code: 'FN-CF-230a.3',
            question: 'Explain privacy-by-design and data minimization practices, including data retention.',
            type: 'text'
        }
    ],
    'FN-CF-270a.1': [
        {
            id: 'FN-CF-270a.1-1',
            code: 'FN-CF-270a.1',
            question: 'Define "covered employees" (roles, channels, geography).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.1-2',
            code: 'FN-CF-270a.1',
            question: 'Provide the percentage of total remuneration that is variable for covered employees.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.1-3',
            code: 'FN-CF-270a.1',
            question: 'Of that variable pay, provide the percentage linked to sales volume/amount of products/services.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.1-4',
            code: 'FN-CF-270a.1',
            question: 'Describe risk-balancing features (caps, deferrals, clawbacks/malus, conduct gates).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.1-5',
            code: 'FN-CF-270a.1',
            question: 'List customer-outcome metrics used in pay (e.g., complaints, charge-offs, persistency, suitability).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.1-6',
            code: 'FN-CF-270a.1',
            question: 'Explain governance/controls over incentive design, approval, and periodic review.',
            type: 'text'
        }
    ],
    'FN-CF-270a.2': [
        {
            id: 'FN-CF-270a.2-1',
            code: 'FN-CF-270a.2',
            question: 'Provide approval rates (%) for credit products by FICO ≥660 and FICO <660.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.2-2',
            code: 'FN-CF-270a.2',
            question: 'Provide approval rates (%) for pre-paid products by the same FICO split (if applicable).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.2-3',
            code: 'FN-CF-270a.2',
            question: 'Define applicant population and inclusion/exclusion criteria (duplicates, fraud, multiple apps).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.2-4',
            code: 'FN-CF-270a.2',
            question: 'Describe underwriting models and manual overrides; indicate any alternative data used.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.2-5',
            code: 'FN-CF-270a.2',
            question: 'Provide geography and product cuts (credit card, unsecured personal, auto, etc.) if material.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.2-6',
            code: 'FN-CF-270a.2',
            question: 'Explain material changes in approval policy vs. prior year.',
            type: 'text'
        }
    ],
    'FN-CF-270a.3': [
        {
            id: 'FN-CF-270a.3-1',
            code: 'FN-CF-270a.3',
            question: 'Provide average fees from add-on products by FICO ≥660 and FICO <660.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.3-2',
            code: 'FN-CF-270a.3',
            question: 'Provide average APR for credit products by the same FICO split.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.3-3',
            code: 'FN-CF-270a.3',
            question: 'Provide average age (months) of credit products by FICO split.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.3-4',
            code: 'FN-CF-270a.3',
            question: 'Provide average number of credit accounts per customer by FICO split.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.3-5',
            code: 'FN-CF-270a.3',
            question: 'Provide average annual fees for pre-paid products by FICO split.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.3-6',
            code: 'FN-CF-270a.3',
            question: 'Define product and fee categories included/excluded (e.g., insurance, identity protection, payment protection, maintenance).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.3-7',
            code: 'FN-CF-270a.3',
            question: 'Describe calculation methods, time-weighting, outlier handling, and key assumptions.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.3-8',
            code: 'FN-CF-270a.3',
            question: 'Explain changes vs. prior year in pricing, fee structures, or product mix that affect averages.',
            type: 'text'
        }
    ],
    'FN-CF-270a.4': [
        {
            id: 'FN-CF-270a.4-1',
            code: 'FN-CF-270a.4',
            question: 'Provide the number of CFPB complaints received in the period.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.4-2',
            code: 'FN-CF-270a.4',
            question: 'Provide the percentage with monetary relief and percentage with non-monetary relief.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.4-3',
            code: 'FN-CF-270a.4',
            question: 'Provide the percentage disputed by the consumer.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.4-4',
            code: 'FN-CF-270a.4',
            question: 'Provide the percentage that resulted in CFPB investigation.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.4-5',
            code: 'FN-CF-270a.4',
            question: 'Break down complaints by product (credit card, personal loans, pre-paid, etc.) and issue type.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.4-6',
            code: 'FN-CF-270a.4',
            question: 'Describe root-cause analysis, remediation steps, and trend vs. prior year.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.4-7',
            code: 'FN-CF-270a.4',
            question: 'Confirm scope (subsidiaries, co-brands, third-party servicers/collectors).',
            type: 'text'
        }
    ],
    'FN-CF-270a.5': [
        {
            id: 'FN-CF-270a.5-1',
            code: 'FN-CF-270a.5',
            question: 'State total monetary losses (currency) from legal proceedings related to selling and servicing.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.5-2',
            code: 'FN-CF-270a.5',
            question: 'Break down by type (fines/penalties, settlements, judgments, restitution).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.5-3',
            code: 'FN-CF-270a.5',
            question: 'Indicate number of cases resolved and status of ongoing cases.',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.5-4',
            code: 'FN-CF-270a.5',
            question: 'Identify products/practices implicated (add-ons, collections, disclosures, fees, servicing).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.5-5',
            code: 'FN-CF-270a.5',
            question: 'Note any insurance recoveries or offsets (amounts).',
            type: 'text'
        },
        {
            id: 'FN-CF-270a.5-6',
            code: 'FN-CF-270a.5',
            question: 'Describe policy/procedure changes implemented in response.',
            type: 'text'
        }
    ],
    'FN-CF-000.A': [
        {
            id: 'FN-CF-000.A-1',
            code: 'FN-CF-000.A',
            question: 'Report unique consumers with active credit card accounts at period end.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.A-2',
            code: 'FN-CF-000.A',
            question: 'Report unique consumers with active pre-paid debit card accounts at period end.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.A-3',
            code: 'FN-CF-000.A',
            question: 'Define "active" (e.g., open + activity within last 12 months) and "unique consumer" (deduplication rules).',
            type: 'text'
        },
        {
            id: 'FN-CF-000.A-4',
            code: 'FN-CF-000.A',
            question: 'Provide average monthly active consumers (12-month average), if tracked.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.A-5',
            code: 'FN-CF-000.A',
            question: 'Break out by geography and channel/brand where material.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.A-6',
            code: 'FN-CF-000.A',
            question: 'Describe systems, data sources, and assumptions/exclusions.',
            type: 'text'
        }
    ],
    'FN-CF-000.B': [
        {
            id: 'FN-CF-000.B-1',
            code: 'FN-CF-000.B',
            question: 'Report the number of credit card accounts at period end.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.B-2',
            code: 'FN-CF-000.B',
            question: 'Report the number of pre-paid debit card accounts at period end.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.B-3',
            code: 'FN-CF-000.B',
            question: 'Provide average accounts outstanding over the period (12-month average), if available.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.B-4',
            code: 'FN-CF-000.B',
            question: 'Disaggregate by product type/brand (e.g., co-brand, private label, general purpose) where material.',
            type: 'text'
        },
        {
            id: 'FN-CF-000.B-5',
            code: 'FN-CF-000.B',
            question: 'Explain account status included (open/active/inactive) and exclusions (charged-off, dormant thresholds).',
            type: 'text'
        },
        {
            id: 'FN-CF-000.B-6',
            code: 'FN-CF-000.B',
            question: 'Describe methodology and any material changes vs. prior year.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Consumer Finance questionnaire...');
    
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
    
    console.log('SASB Consumer Finance questionnaire initialized successfully');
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
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Consumer Finance'}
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
        'customer-privacy': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'data-security': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'selling-practices': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'unique-consumers': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'account-numbers': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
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
            <h3>Welcome to the SASB Consumer Finance Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Consumer Finance sector. Click on any section in the left sidebar to begin answering questions.</p>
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
    console.log('DOM loaded, initializing SASB Consumer Finance questionnaire...');
    initializeSASBQuestionnaire();
});
