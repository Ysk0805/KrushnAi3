// SASB Appliance Manufacturing Questionnaire Script - Completely Separate from GRI Framework
// This file handles only SASB standards and questions for Appliance Manufacturing sector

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
        if (industryData.industryName !== 'Appliance Manufacturing') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Appliance Manufacturing" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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

// SASB Standards Data Structure for Appliance Manufacturing
const sasbStandardsData = {
    'product-safety': {
        name: 'Product Safety (CG-AM-250a.1, CG-AM-250a.2, CG-AM-250a.3)',
        standards: {
            'recalls-metrics': {
                name: 'Metric: CG-AM-250a.1 — Number of (1) recalls issued and (2) total units recalled',
                disclosures: {
                    'recalls-data': 'Recalls Data and Process (CG-AM-250a.1)'
                }
            },
            'safety-risk-management': {
                name: 'Metric: CG-AM-250a.2 — Discussion of process to identify and manage safety risks associated with the use of its products',
                disclosures: {
                    'safety-management': 'Safety Risk Management (CG-AM-250a.2)'
                }
            },
            'legal-proceedings': {
                name: 'Metric: CG-AM-250a.3 — Total amount of monetary losses as a result of legal proceedings associated with product safety',
                disclosures: {
                    'legal-losses': 'Legal Proceedings Losses (CG-AM-250a.3)'
                }
            }
        }
    },
    'environmental-impacts': {
        name: 'Product Lifecycle Environmental Impacts (CG-AM-410a.1, CG-AM-410a.2, CG-AM-410a.3)',
        standards: {
            'energy-efficiency': {
                name: 'Metric: CG-AM-410a.1 — Percentage of eligible products by revenue certified to an energy efficiency certification',
                disclosures: {
                    'energy-certification': 'Energy Efficiency Certification (CG-AM-410a.1)'
                }
            },
            'environmental-standards': {
                name: 'Metric: CG-AM-410a.2 — Percentage of eligible products by revenue certified to an environmental product lifecycle standard',
                disclosures: {
                    'environmental-certification': 'Environmental Standards Certification (CG-AM-410a.2)'
                }
            },
            'end-of-life-management': {
                name: 'Metric: CG-AM-410a.3 — Description of efforts to manage products\' end-of-life impacts',
                disclosures: {
                    'end-of-life': 'End-of-Life Management (CG-AM-410a.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics (CG-AM-000.A)',
        standards: {
            'annual-production': {
                name: 'Metric: CG-AM-000.A — Annual production (number of units)',
                disclosures: {
                    'production-data': 'Annual Production Data (CG-AM-000.A)'
                }
            }
        }
    }
};

// Complete Questions Database for Appliance Manufacturing
const sasbQuestionsDB = {
    // Product Safety - Recalls Metrics (CG-AM-250a.1)
    'recalls-data': [
        {
            id: 'q1',
            code: 'CG-AM-250a.1',
            question: 'State the number of voluntary recalls and involuntary (regulator-mandated) recalls issued during the reporting period; provide dates, product categories, geographies affected, and recall reasons.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'CG-AM-250a.1',
            question: 'Report the total number of units recalled for each recall event and in aggregate; explain the unit counting methodology and any estimates.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'CG-AM-250a.1',
            question: 'Describe how recall decisions are triggered (e.g., thresholds, risk scoring, incident trend analysis) and who has authority to initiate a recall.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'CG-AM-250a.1',
            question: 'Summarize the end-to-end recall execution process: notifications (regulators, distributors, consumers), field actions, repair/replacement/refund options, and verification of effectiveness.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q5',
            code: 'CG-AM-250a.1',
            question: 'Provide post-recall corrective and preventive actions (CAPA), timelines to close actions, recurrence status, and how lessons learned are embedded into design and manufacturing controls.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Product Safety - Safety Risk Management (CG-AM-250a.2)
    'safety-management': [
        {
            id: 'q6',
            code: 'CG-AM-250a.2',
            question: 'Describe your product safety management system across the lifecycle (design FMEA, reliability testing, human-factors/usability, warnings/labels, after-sales monitoring).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'CG-AM-250a.2',
            question: 'List key safety standards, regulations, and certification schemes applicable to your appliances (e.g., UL/IEC standards, CE, UKCA) and how compliance is assured across markets.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q8',
            code: 'CG-AM-250a.2',
            question: 'Explain hazard identification and risk assessment methods (e.g., fault tree analysis, abuse testing, thermal/runaway risks, child safety features) and how risk acceptance criteria is set.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q9',
            code: 'CG-AM-250a.2',
            question: 'Detail supplier quality controls relevant to product safety (critical component qualification, PPAP/FAI, change control, incoming inspection, traceability).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'CG-AM-250a.2',
            question: 'Describe field surveillance programs (consumer complaints, service tickets, IoT/connected diagnostics, social listening) and how signals trigger investigations and design changes.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q11',
            code: 'CG-AM-250a.2',
            question: 'Outline governance: roles and responsibilities, training for engineers/suppliers on safety, internal audit cadence, Board/leadership oversight, and escalation pathways for safety issues.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Product Safety - Legal Proceedings (CG-AM-250a.3)
    'legal-losses': [
        {
            id: 'q12',
            code: 'CG-AM-250a.3',
            question: 'Disclose total monetary losses (gross and, if material, net of insurance) from legal proceedings related to product safety during the reporting period; provide breakdown by matter and jurisdiction.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q13',
            code: 'CG-AM-250a.3',
            question: 'Describe the nature of significant product-safety legal matters (e.g., personal injury, property damage, class actions), status (pending/settled), and key outcomes or remedies.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q14',
            code: 'CG-AM-250a.3',
            question: 'Explain methodologies and assumptions used to quantify losses (provisions, legal fees, settlement amounts) and any measurement uncertainties.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'CG-AM-250a.3',
            question: 'Discuss trends versus prior years and principal root causes driving claims; describe controls implemented to reduce future exposure.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Environmental Impacts - Energy Efficiency (CG-AM-410a.1)
    'energy-certification': [
        {
            id: 'q16',
            code: 'CG-AM-410a.1',
            question: 'Identify energy-efficiency certification programmes applicable by market (e.g., ENERGY STAR®, regional equivalents) and product categories eligible for certification.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q17',
            code: 'CG-AM-410a.1',
            question: 'Report the percentage of revenue from eligible products that are certified, by certification programme and by product category; provide numerator, denominator, and calculation period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q18',
            code: 'CG-AM-410a.1',
            question: 'Disclose the version of the certification criteria met (current vs. prior versions), the share of products on prior versions, and timelines to transition to the most current version.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q19',
            code: 'CG-AM-410a.1',
            question: 'Explain product design and engineering strategies to meet/exceed energy-efficiency criteria (e.g., variable-speed drives, inverter compressors, insulation improvements, standby-power reduction).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q20',
            code: 'CG-AM-410a.1',
            question: 'Describe internal controls for certification integrity (lab testing, third-party verification, change management for component substitutions) and how certification status is maintained in PLM/SKU systems.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Environmental Impacts - Environmental Standards (CG-AM-410a.2)
    'environmental-certification': [
        {
            id: 'q21',
            code: 'CG-AM-410a.2',
            question: 'List relevant environmental product lifecycle standards used (e.g., AHAM/ISO-type ecolabels or equivalent), jurisdictions where applicable, and eligible product categories.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q22',
            code: 'CG-AM-410a.2',
            question: 'Report the percentage of revenue from eligible products certified to each standard, by product category; provide numerator, denominator, and scope notes (markets, SKUs included).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q23',
            code: 'CG-AM-410a.2',
            question: 'Describe the materiality criteria and evidence required for certification (materials/chemicals criteria, manufacturing impacts, use-phase performance, repairability/durability, and end-of-life).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q24',
            code: 'CG-AM-410a.2',
            question: 'Explain supplier engagement to achieve/maintain certification (preferred materials lists, restricted substances, audited environmental data from component suppliers).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q25',
            code: 'CG-AM-410a.2',
            question: 'Provide targets and timelines to increase certified share of revenue and key actions (design changes, alternate materials, process upgrades).',
            type: 'text',
            answer: ''
        }
    ],
    
    // Environmental Impacts - End-of-Life Management (CG-AM-410a.3)
    'end-of-life': [
        {
            id: 'q26',
            code: 'CG-AM-410a.3',
            question: 'Describe design-for-end-of-life strategies: design for disassembly, fastener/material minimization, modularity/repairability, labeling to support recycling, and refrigerant management features.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q27',
            code: 'CG-AM-410a.3',
            question: 'Explain how you minimize or substitute hazardous constituents (e.g., refrigerants with high GWP/ODP, mercury/cadmium in components) and ensure safe handling at end-of-life.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q28',
            code: 'CG-AM-410a.3',
            question: 'Detail take-back, repair, refurbishment, or recycling programs (including retailer/installer partnerships and EPR scheme participation); provide roles (voluntary vs. mandatory) and geographies covered.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q29',
            code: 'CG-AM-410a.3',
            question: 'Disclose performance indicators/targets for end-of-life management (e.g., units collected, % materials recovered by type, refrigerant recovery rate) and verification methods.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q30',
            code: 'CG-AM-410a.3',
            question: 'Outline consumer information provided on safe disposal, data-wiping for connected products, and repair/spare-parts availability (duration, pricing policies) to extend product life.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Activity Metrics - Annual Production (CG-AM-000.A)
    'production-data': [
        {
            id: 'q31',
            code: 'CG-AM-000.A',
            question: 'Report total annual production (number of units) for the reporting period, disaggregated by relevant product categories (e.g., major appliances vs. small appliances) and by geography if material.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q32',
            code: 'CG-AM-000.A',
            question: 'Describe the counting methodology (what constitutes a "unit," treatment of kits/rework/service replacements) and systems of record used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q33',
            code: 'CG-AM-000.A',
            question: 'Reconcile production counts to shipments/sales where feasible (bridge for inventory movements, scrap, and consignment) and explain any estimation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q34',
            code: 'CG-AM-000.A',
            question: 'Provide prior-year comparatives and discuss significant changes in product mix that may affect other metrics (e.g., certification eligibility or end-of-life program design).',
            type: 'text',
            answer: ''
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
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

// Generate HTML for SASB standards
function generateSASBHTML() {
    const container = document.getElementById('sasb-sections-container');
    let html = '';

    Object.entries(sasbStandardsData).forEach(([categoryId, categoryData]) => {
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

    container.innerHTML = html;
    
    // Update welcome message with industry validation
    updateWelcomeMessage();
}

// Get category icon
function getCategoryIcon(categoryId) {
    const icons = {
        'product-safety': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'environmental-impacts': '<path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'activity-metrics': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'product-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'environmental-impacts': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Setup event handlers for expandable sections
function setupEventHandlers() {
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
            loadQuestions(disclosureId);
            
            // Remove active class from all disclosures
            document.querySelectorAll('.disclosure-type').forEach(d => d.classList.remove('active'));
            // Add active class to clicked disclosure
            this.classList.add('active');
        });
    });
}

// Load questions for a specific disclosure
function loadQuestions(disclosureId) {
    const questionsContainer = document.getElementById('sasb-questions-container');
    const questions = sasbQuestionsDB[disclosureId];
    
    if (!questions) {
        questionsContainer.innerHTML = '<div class="welcome-message"><p>No questions found for this disclosure.</p></div>';
        return;
    }
    
    let html = `
        <div class="questions-header">
            <h2>${getDisclosureTitle(disclosureId)}</h2>
            <p>Please provide detailed responses to the following SASB-aligned questions for the Appliance Manufacturing sector.</p>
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
                        <path d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16L21 8V19C21 20.1046 20.1046 21 19 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Save Progress
                </button>
            </div>
        </div>
    `;
    
    questionsContainer.innerHTML = html;
    
    // Load saved answers
    loadSavedAnswersForDisclosure(disclosureId);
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
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 21.0609 2.42143 22.0783 3.17157 22.8284C3.92172 23.5786 4.93913 24 6 24H20C20.5304 24 21.0391 23.7893 21.4142 23.4142C21.7893 23.0391 22 22.5304 22 22V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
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
        'recalls-data': 'Recalls Data and Process (CG-AM-250a.1)',
        'safety-management': 'Safety Risk Management (CG-AM-250a.2)',
        'legal-losses': 'Legal Proceedings Losses (CG-AM-250a.3)',
        'energy-certification': 'Energy Efficiency Certification (CG-AM-410a.1)',
        'environmental-certification': 'Environmental Standards Certification (CG-AM-410a.2)',
        'end-of-life': 'End-of-Life Management (CG-AM-410a.3)',
        'production-data': 'Annual Production Data (CG-AM-000.A)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Appliance Manufacturing sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    // Remove active class from all disclosures
    document.querySelectorAll('.disclosure-type').forEach(d => d.classList.remove('active'));
    
    updateWelcomeMessage();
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

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbApplianceAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbApplianceAnswers', JSON.stringify(answers));
}

// Load saved answers
function loadSavedAnswers() {
    // This function is called during initialization
    // Individual answers are loaded when questions are displayed
}

// Load saved answers for a specific disclosure
function loadSavedAnswersForDisclosure(disclosureId) {
    const answers = JSON.parse(localStorage.getItem('sasbApplianceAnswers') || '{}');
    const questions = sasbQuestionsDB[disclosureId];
    
    if (questions) {
        questions.forEach(question => {
            const textarea = document.querySelector(`textarea[data-question-id="${question.id}"]`);
            if (textarea && answers[question.id]) {
                textarea.value = answers[question.id];
            }
        });
    }
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbApplianceAnswers', JSON.stringify(answers));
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSASBQuestionnaire);
