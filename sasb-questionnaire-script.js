// SASB Questionnaire Script - Completely Separate from GRI Framework
// This file handles only SASB standards and questions for Apparel, Accessories & Footwear sector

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
        if (industryData.industryName !== 'Apparel, Accessories & Footwear') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Apparel, Accessories & Footwear" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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

// SASB Standards Data Structure for Apparel, Accessories & Footwear
const sasbStandardsData = {
    'disclosure-topics': {
        name: 'Disclosure Topics and Metrics',
        standards: {
            'chemical-management': {
                name: '1. MANAGEMENT OF CHEMICALS IN PRODUCTS (CG-AA-250a.1, CG-AA-250a.2)',
                disclosures: {
                    'chemical-programs': '1.1 Chemical Management Programs (CG-AA-250a.1)',
                    'chemical-testing': '1.2 Chemical Testing and Verification (CG-AA-250a.2)'
                }
            },
            'environmental-supply-chain': {
                name: '2. ENVIRONMENTAL IMPACTS IN THE SUPPLY CHAIN (CG-AA-430a.1, CG-AA-430a.2, CG-AA-430a.3)',
                disclosures: {
                    'environmental-assessment': '2.1 Environmental Impact Assessment (CG-AA-430a.1)',
                    'supplier-performance': '2.2 Supplier Environmental Performance (CG-AA-430a.2)',
                    'environmental-risks': '2.3 Environmental Risks and Prioritization (CG-AA-430a.3)'
                }
            },
            'labor-conditions': {
                name: '3. LABOR CONDITIONS IN THE SUPPLY CHAIN (CG-AA-430b.1, CG-AA-430b.2, CG-AA-430b.3)',
                disclosures: {
                    'labor-standards': '3.1 Labor Standards and Monitoring (CG-AA-430b.1)',
                    'labor-audits': '3.2 Labor Audit Results and Corrective Actions (CG-AA-430b.2)',
                    'priority-non-conformance': '3.3 Priority Non-Conformance Rate (CG-AA-430b.3)'
                }
            },
            'raw-materials': {
                name: '4. RAW MATERIALS SOURCING (CG-AA-440a.1, CG-AA-440a.2)',
                disclosures: {
                    'environmental-social-risks': '4.1 Environmental and Social Risks in Raw Materials (CG-AA-440a.1)',
                    'third-party-standards': '4.2 Third-Party Environmental and Social Standards (CG-AA-440a.2)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'supplier-facilities': {
                name: '5.1 Number of (1) Tier 1 Supplier Facilities and (2) Supplier Facilities Beyond Tier 1 (CG-AA-000.A)',
                disclosures: {
                    'tier-1-facilities': 'Tier 1 Supplier Facilities (CG-AA-000.A)',
                    'beyond-tier-1': 'Beyond Tier 1 Supplier Facilities (CG-AA-000.A)'
                }
            },
            'product-units': {
                name: '5.2 Total Product Units Sold (CG-AA-000.B)',
                disclosures: {
                    'total-units': 'Total Product Units Sold (CG-AA-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database for Apparel, Accessories & Footwear
let sasbQuestionsDB = {
    // Chemical Management Questions
    'chemical-programs': [
        {
            id: 'cg-aa-250a.1-1',
            code: 'CG-AA-250a.1',
            question: 'Describe your company\'s approach to managing chemicals used in products, including: What formal chemical management programs or policies do you have in place?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.1-2',
            code: 'CG-AA-250a.1',
            question: 'How do you assess and prioritize chemicals of concern in your products?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.1-3',
            code: 'CG-AA-250a.1',
            question: 'What processes do you use to identify, evaluate, and restrict harmful chemicals?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.1-4',
            code: 'CG-AA-250a.1',
            question: 'Do you maintain a Manufacturing Restricted Substances List (MRSL) or similar?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.1-5',
            code: 'CG-AA-250a.1',
            question: 'How do you ensure supplier compliance with chemical restrictions?',
            type: 'text',
            answer: ''
        }
    ],

    'chemical-testing': [
        {
            id: 'cg-aa-250a.2-1',
            code: 'CG-AA-250a.2',
            question: 'Provide details on your chemical testing and verification processes: What percentage of your products undergo chemical testing for restricted substances?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.2-2',
            code: 'CG-AA-250a.2',
            question: 'How frequently do you test products for compliance with chemical restrictions?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.2-3',
            code: 'CG-AA-250a.2',
            question: 'What third-party certifications or standards do you follow (e.g., OEKO-TEX, GREENGUARD)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.2-4',
            code: 'CG-AA-250a.2',
            question: 'How do you verify that suppliers meet your chemical management requirements?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-250a.2-5',
            code: 'CG-AA-250a.2',
            question: 'What actions do you take when non-compliance is identified?',
            type: 'text',
            answer: ''
        }
    ],

    // Environmental Supply Chain Questions
    'environmental-assessment': [
        {
            id: 'cg-aa-430a.1-1',
            code: 'CG-AA-430a.1',
            question: 'Describe your approach to identifying and addressing environmental impacts in your supply chain: How do you assess environmental impacts across your supply chain (water, energy, waste, emissions)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.1-2',
            code: 'CG-AA-430a.1',
            question: 'What environmental standards or requirements do you impose on suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.1-3',
            code: 'CG-AA-430a.1',
            question: 'Do you conduct environmental audits of supplier facilities?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.1-4',
            code: 'CG-AA-430a.1',
            question: 'How do you prioritize suppliers for environmental improvement initiatives?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.1-5',
            code: 'CG-AA-430a.1',
            question: 'What environmental management systems do you require from key suppliers?',
            type: 'text',
            answer: ''
        }
    ],

    'supplier-performance': [
        {
            id: 'cg-aa-430a.2-1',
            code: 'CG-AA-430a.2',
            question: 'Provide quantitative data on supplier environmental performance: What percentage of your suppliers have been assessed for environmental impacts?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.2-2',
            code: 'CG-AA-430a.2',
            question: 'How many supplier facilities have achieved environmental certifications (ISO 14001, etc.)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.2-3',
            code: 'CG-AA-430a.2',
            question: 'What percentage of your supply chain has been audited for environmental compliance in the past year?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.2-4',
            code: 'CG-AA-430a.2',
            question: 'How do you measure and track environmental improvements among suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.2-5',
            code: 'CG-AA-430a.2',
            question: 'What corrective action plans have been implemented for environmental non-compliance?',
            type: 'text',
            answer: ''
        }
    ],

    'environmental-risks': [
        {
            id: 'cg-aa-430a.3-1',
            code: 'CG-AA-430a.3',
            question: 'Explain how you prioritize environmental risks in your supply chain: What are the most significant environmental risks you have identified in your supply chain?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.3-2',
            code: 'CG-AA-430a.3',
            question: 'How do you assess and rank environmental risks by geography, supplier type, or production process?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.3-3',
            code: 'CG-AA-430a.3',
            question: 'What criteria do you use to prioritize suppliers for environmental improvement programs?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.3-4',
            code: 'CG-AA-430a.3',
            question: 'How do you integrate environmental considerations into supplier selection and evaluation?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430a.3-5',
            code: 'CG-AA-430a.3',
            question: 'What long-term environmental goals have you set for your supply chain?',
            type: 'text',
            answer: ''
        }
    ],

    // Labor Conditions Questions
    'labor-standards': [
        {
            id: 'cg-aa-430b.1-1',
            code: 'CG-AA-430b.1',
            question: 'Describe your approach to monitoring and ensuring fair labor conditions: What labor standards and codes of conduct do you maintain for suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.1-2',
            code: 'CG-AA-430b.1',
            question: 'How do you monitor compliance with labor standards across your supply chain?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.1-3',
            code: 'CG-AA-430b.1',
            question: 'What is the frequency and scope of labor audits conducted at supplier facilities?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.1-4',
            code: 'CG-AA-430b.1',
            question: 'How do you address issues related to working hours, wages, and working conditions?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.1-5',
            code: 'CG-AA-430b.1',
            question: 'What grievance mechanisms are available to workers in your supply chain?',
            type: 'text',
            answer: ''
        }
    ],

    'labor-audits': [
        {
            id: 'cg-aa-430b.2-1',
            code: 'CG-AA-430b.2',
            question: 'Provide data on labor audits and corrective actions: How many supplier facilities were audited for labor conditions in the reporting period?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Number of Facilities Audited', 'Total Supplier Facilities', 'Percentage Audited'],
            tableRows: [
                ['Current Year', '', '', ''],
                ['Previous Year', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-430b.2-2',
            code: 'CG-AA-430b.2',
            question: 'What percentage of audited facilities had non-conformances related to labor conditions?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.2-3',
            code: 'CG-AA-430b.2',
            question: 'What are the most common types of labor violations identified?',
            type: 'table',
            tableHeaders: ['Type of Violation', 'Number of Incidents', 'Percentage of Total Violations', 'Severity Level'],
            tableRows: [
                ['Working Hours Violations', '', '', ''],
                ['Wage and Compensation Issues', '', '', ''],
                ['Health and Safety Violations', '', '', ''],
                ['Freedom of Association Issues', '', '', ''],
                ['Other', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-430b.2-4',
            code: 'CG-AA-430b.2',
            question: 'How many corrective action plans were issued and what was the completion rate?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'CAPs Issued', 'CAPs Completed', 'Completion Rate (%)', 'Average Days to Complete'],
            tableRows: [
                ['Current Year', '', '', '', ''],
                ['Previous Year', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-430b.2-5',
            code: 'CG-AA-430b.2',
            question: 'Have you terminated relationships with suppliers due to persistent labor violations?',
            type: 'text',
            answer: ''
        }
    ],

    'priority-non-conformance': [
        {
            id: 'cg-aa-430b.3-1',
            code: 'CG-AA-430b.3',
            question: 'Report on priority non-conformances in labor conditions: What constitutes a "priority" non-conformance in your labor monitoring system?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.3-2',
            code: 'CG-AA-430b.3',
            question: 'What is your priority non-conformance rate for labor conditions (percentage of audits)?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Total Audits Conducted', 'Priority Non-Conformances', 'Priority Non-Conformance Rate (%)'],
            tableRows: [
                ['Current Year', '', '', ''],
                ['Previous Year', '', '', ''],
                ['Two Years Ago', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-430b.3-3',
            code: 'CG-AA-430b.3',
            question: 'How has this rate changed over time and what factors contributed to changes?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.3-4',
            code: 'CG-AA-430b.3',
            question: 'What specific actions have you taken to reduce priority non-conformances?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-430b.3-5',
            code: 'CG-AA-430b.3',
            question: 'How do you ensure sustained improvement in labor conditions among suppliers?',
            type: 'text',
            answer: ''
        }
    ],

    // Raw Materials Questions
    'environmental-social-risks': [
        {
            id: 'cg-aa-440a.1-1',
            code: 'CG-AA-440a.1',
            question: 'Describe how you identify and address environmental and social risks associated with priority raw materials: What are your priority raw materials and how do you define them?',
            type: 'table',
            tableHeaders: ['Priority Raw Material', 'Definition/Criteria', 'Annual Volume/Spend', 'Key Suppliers', 'Geographic Regions'],
            tableRows: [
                ['Cotton', '', '', '', ''],
                ['Polyester', '', '', '', ''],
                ['Leather', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-440a.1-2',
            code: 'CG-AA-440a.1',
            question: 'How do you assess environmental and social risks in the sourcing of these materials?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-440a.1-3',
            code: 'CG-AA-440a.1',
            question: 'What specific risks have you identified (deforestation, water scarcity, labor issues, etc.)?',
            type: 'table',
            tableHeaders: ['Risk Category', 'Specific Risk', 'Raw Materials Affected', 'Geographic Regions', 'Mitigation Strategy'],
            tableRows: [
                ['Environmental', 'Water scarcity', '', '', ''],
                ['Environmental', 'Deforestation', '', '', ''],
                ['Social', 'Child labor', '', '', ''],
                ['Social', 'Worker safety', '', '', ''],
                ['Other', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-440a.1-4',
            code: 'CG-AA-440a.1',
            question: 'What due diligence processes do you have for raw material suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-440a.1-5',
            code: 'CG-AA-440a.1',
            question: 'How do you trace materials back to their origin or source?',
            type: 'text',
            answer: ''
        }
    ],

    'third-party-standards': [
        {
            id: 'cg-aa-440a.2-1',
            code: 'CG-AA-440a.2',
            question: 'Provide information on your use of third-party environmental and social standards: What percentage of your priority raw materials are certified to third-party environmental and/or social standards?',
            type: 'table',
            tableHeaders: ['Priority Raw Material', 'Total Volume/Spend', 'Certified Volume/Spend', 'Percentage Certified (%)', 'Certification Standard(s)'],
            tableRows: [
                ['Cotton', '', '', '', ''],
                ['Polyester', '', '', '', ''],
                ['Leather', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-440a.2-2',
            code: 'CG-AA-440a.2',
            question: 'Which specific certifications do you recognize or require (e.g., Better Cotton Initiative, Forest Stewardship Council, Global Organic Textile Standard)?',
            type: 'table',
            tableHeaders: ['Certification/Standard', 'Raw Materials Covered', 'Recognized/Required', 'Current Adoption Rate (%)', 'Target Adoption Rate (%)'],
            tableRows: [
                ['Better Cotton Initiative (BCI)', '', '', '', ''],
                ['Global Organic Textile Standard (GOTS)', '', '', '', ''],
                ['Forest Stewardship Council (FSC)', '', '', '', ''],
                ['Cradle to Cradle Certified', '', '', '', ''],
                ['OEKO-TEX Standards', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-440a.2-3',
            code: 'CG-AA-440a.2',
            question: 'How do you verify and track certified materials throughout your supply chain?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-440a.2-4',
            code: 'CG-AA-440a.2',
            question: 'What are your targets for increasing the use of certified sustainable materials?',
            type: 'table',
            tableHeaders: ['Raw Material', 'Current Certified %', '2025 Target %', '2030 Target %', 'Key Initiatives'],
            tableRows: [
                ['Cotton', '', '', '', ''],
                ['Polyester', '', '', '', ''],
                ['Leather', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-440a.2-5',
            code: 'CG-AA-440a.2',
            question: 'How do you work with suppliers to increase adoption of third-party standards?',
            type: 'text',
            answer: ''
        }
    ],

    // Activity Metrics Questions
    'tier-1-facilities': [
        {
            id: 'cg-aa-000.a-1',
            code: 'CG-AA-000.A',
            question: 'Provide the total count of supplier facilities in your network: Tier 1 Supplier Facilities: How many facilities directly supply finished goods to your company?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Total Tier 1 Facilities', 'Manufacturing Facilities', 'Distribution Centers', 'Other Facilities'],
            tableRows: [
                ['Current Year', '', '', '', ''],
                ['Previous Year', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-000.a-2',
            code: 'CG-AA-000.A',
            question: 'Beyond Tier 1 Supplier Facilities: How many facilities are in your extended supply chain (Tier 2, 3, etc.)?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Tier 2 Facilities', 'Tier 3 Facilities', 'Beyond Tier 3', 'Total Beyond Tier 1'],
            tableRows: [
                ['Current Year', '', '', '', ''],
                ['Previous Year', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-000.a-3',
            code: 'CG-AA-000.A',
            question: 'How do you define and categorize different supplier tiers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-000.a-4',
            code: 'CG-AA-000.A',
            question: 'What percentage of your total procurement spend comes from each tier?',
            type: 'table',
            tableHeaders: ['Supplier Tier', 'Procurement Spend ($)', 'Percentage of Total Spend (%)', 'Number of Suppliers'],
            tableRows: [
                ['Tier 1', '', '', ''],
                ['Tier 2', '', '', ''],
                ['Tier 3+', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-000.a-5',
            code: 'CG-AA-000.A',
            question: 'How has your supplier network changed in size over the reporting period?',
            type: 'text',
            answer: ''
        }
    ],

    'total-units': [
        {
            id: 'cg-aa-000.b-1',
            code: 'CG-AA-000.B',
            question: 'Report your total product units sold: Total Product Units Sold: What is the total number of individual product units sold during the reporting period?',
            type: 'table',
            tableHeaders: ['Product Category', 'Units Sold (Current Year)', 'Units Sold (Previous Year)', 'Change (%)', 'Unit Definition'],
            tableRows: [
                ['Apparel', '', '', '', ''],
                ['Accessories', '', '', '', ''],
                ['Footwear', '', '', '', ''],
                ['Total', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'cg-aa-000.b-2',
            code: 'CG-AA-000.B',
            question: 'How do you define and count product units (per item, per SKU, etc.)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-000.b-3',
            code: 'CG-AA-000.B',
            question: 'What product categories are included in this count?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-000.b-4',
            code: 'CG-AA-000.B',
            question: 'How has your sales volume changed compared to previous reporting periods?',
            type: 'text',
            answer: ''
        },
        {
            id: 'cg-aa-000.b-5',
            code: 'CG-AA-000.B',
            question: 'What factors contributed to changes in sales volume?',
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
    updateValidationHeader(); // Call this function to populate the validation header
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

// Update welcome message with industry validation
function updateWelcomeMessage() {
    const container = document.getElementById('sasb-questions-container');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    let industryName = 'Apparel, Accessories & Footwear';
    if (selectedSasbIndustry) {
        try {
            const industryData = JSON.parse(selectedSasbIndustry);
            industryName = industryData.industryName;
        } catch (error) {
            console.error('Error parsing industry data:', error);
        }
    }
    
    container.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 11H15M9 15H15M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to SASB Questionnaire</h3>
            <div class="industry-validation">
                <div class="validation-badge">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Validated for: ${industryName}</span>
                </div>
                <p class="validation-text">This questionnaire is specifically designed for the <strong>${industryName}</strong> industry within the Consumer Goods sector. All questions are tailored to your specific industry requirements.</p>
            </div>
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the ${industryName} sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
}

// Update validation header
function updateValidationHeader() {
    const header = document.getElementById('validation-header');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    if (!header) return;
    
    let categoryName = 'Consumer Goods';
    let industryName = 'Apparel, Accessories & Footwear';
    
    if (selectedSasbIndustry) {
        try {
            const industryData = JSON.parse(selectedSasbIndustry);
            industryName = industryData.industryName;
        } catch (error) {
            console.error('Error parsing industry data:', error);
        }
    }
    
    header.innerHTML = `
        <div class="validation-header-content">
            <div class="validation-info">
                <div class="validation-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <div class="validation-details">
                    <h4>SASB Framework: ${categoryName} Sector</h4>
                    <p>Industry: <strong>${industryName}</strong></p>
                </div>
            </div>
            <div class="validation-status">
                <span class="status-badge">Validated</span>
            </div>
        </div>
    `;
}

// Get category icon
function getCategoryIcon(categoryId) {
    const icons = {
        'disclosure-topics': '<path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'activity-metrics': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'disclosure-topics': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Setup event handlers
function setupEventHandlers() {
    // Section toggle functionality
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-toggle');
            const subs = document.getElementById(sectionId + '-subs');
            const expandIcon = this.querySelector('.expand-icon svg');
            
            // Toggle expanded state
            this.classList.toggle('expanded');
            
            if (subs.style.display === 'none' || subs.style.display === '') {
                subs.style.display = 'block';
            } else {
                subs.style.display = 'none';
            }
        });
    });

    // Sub-standard toggle functionality
    document.querySelectorAll('.sub-standard-header').forEach(header => {
        header.addEventListener('click', function() {
            const standardId = this.getAttribute('data-toggle');
            const types = document.getElementById(standardId + '-types');
            const expandIcon = this.querySelector('.expand-icon svg');
            
            // Toggle expanded state
            this.classList.toggle('expanded');
            
            if (types.style.display === 'none' || types.style.display === '') {
                types.style.display = 'block';
            } else {
                types.style.display = 'none';
            }
        });
    });

    // Disclosure type click functionality
    document.querySelectorAll('.disclosure-type').forEach(disclosure => {
        disclosure.addEventListener('click', function() {
            // Remove active class from all disclosure types
            document.querySelectorAll('.disclosure-type').forEach(d => d.classList.remove('active'));
            
            // Add active class to clicked disclosure type
            this.classList.add('active');
            
            const disclosureId = this.getAttribute('data-disclosure');
            loadDisclosureQuestions(disclosureId);
        });
    });
}

// Load disclosure questions
function loadDisclosureQuestions(disclosureId) {
    const container = document.getElementById('sasb-questions-container');
    const questions = sasbQuestionsDB[disclosureId];
    
    if (!questions) {
        container.innerHTML = `
            <div class="questions-header">
                <h2>Questions Not Available</h2>
                <p>No questions available for this disclosure.</p>
            </div>
        `;
        return;
    }

    let html = `
        <div class="questions-header">
            <h2>${getDisclosureTitle(disclosureId)}</h2>
            <p>Please answer the following SASB questions for the Apparel, Accessories & Footwear sector:</p>
        </div>
        <div class="questions-container">
    `;

    questions.forEach((question, index) => {
        html += `
            <div class="question-item" data-question-id="${question.id}">
                <div class="question-number">${index + 1}</div>
                <div class="question-content">
                    <div class="question-code">${question.code}</div>
                    <h4 class="question-text">${question.question}</h4>
                    ${generateQuestionInput(question)}
                    <div class="question-actions">
                        <button class="btn-edit" onclick="editQuestion('${question.id}')">Edit</button>
                        <button class="btn-not-relevant" onclick="markNotRelevant('${question.id}')">Not Relevant</button>
                    </div>
                </div>
            </div>
        `;
    });

    html += `
        </div>
        <div class="section-actions">
            <button class="btn-secondary" onclick="goBackToSections()">Back to Sections</button>
            <button class="btn-add-question" onclick="addCustomQuestion('${disclosureId}')">Add Question</button>
            <button class="btn-primary" onclick="saveProgress()">Save Progress</button>
        </div>
    `;

    container.innerHTML = html;
    
    // Load saved answers for text inputs
    loadSavedAnswersForDisplay();
}

// Get disclosure title
function getDisclosureTitle(disclosureId) {
    const titles = {
        'chemical-programs': 'Chemical Management Programs (CG-AA-250a.1)',
        'chemical-testing': 'Chemical Testing and Verification (CG-AA-250a.2)',
        'environmental-assessment': 'Environmental Impact Assessment (CG-AA-430a.1)',
        'supplier-performance': 'Supplier Environmental Performance (CG-AA-430a.2)',
        'environmental-risks': 'Environmental Risks and Prioritization (CG-AA-430a.3)',
        'labor-standards': 'Labor Standards and Monitoring (CG-AA-430b.1)',
        'labor-audits': 'Labor Audit Results and Corrective Actions (CG-AA-430b.2)',
        'priority-non-conformance': 'Priority Non-Conformance Rate (CG-AA-430b.3)',
        'environmental-social-risks': 'Environmental and Social Risks in Raw Materials (CG-AA-440a.1)',
        'third-party-standards': 'Third-Party Environmental and Social Standards (CG-AA-440a.2)',
        'tier-1-facilities': 'Tier 1 Supplier Facilities (CG-AA-000.A)',
        'total-units': 'Total Product Units Sold (CG-AA-000.B)'
    };
    return titles[disclosureId] || disclosureId;
}

// Generate question input based on type
function generateQuestionInput(question) {
    if (question.type === 'text') {
        return `
            <textarea 
                class="question-textarea" 
                placeholder="Enter your response here..."
                data-question-id="${question.id}"
                onchange="updateAnswer('${question.id}', this.value)"
            >${question.answer || ''}</textarea>
        `;
    } else if (question.type === 'table') {
        let tableHTML = `
            <div class="question-table">
                <table>
                    <thead>
                        <tr>
        `;
        
        question.tableHeaders.forEach(header => {
            tableHTML += `<th>${header}</th>`;
        });
        
        tableHTML += `
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        question.tableRows.forEach((row, rowIndex) => {
            tableHTML += '<tr>';
            row.forEach((cell, colIndex) => {
                tableHTML += `<td><input type="text" value="${cell || ''}" data-row="${rowIndex}" data-col="${colIndex}" onchange="updateTableData('${question.id}', ${rowIndex}, ${colIndex}, this.value)"></td>`;
            });
            tableHTML += '</tr>';
        });
        
        tableHTML += `
                    </tbody>
                </table>
                <div class="table-actions">
                    <button class="btn-add-row" onclick="addTableRow('${question.id}')">Add Row</button>
                    <button class="btn-add-column" onclick="addTableColumn('${question.id}')">Add Column</button>
                </div>
            </div>
        `;
        
        return tableHTML;
    }
    
    return '';
}

// Update text answer
function updateAnswer(questionId, value) {
    const question = findQuestionById(questionId);
    if (question) {
        question.answer = value;
        saveAnswers();
    }
}

// Update table data
function updateTableData(questionId, rowIndex, colIndex, value) {
    const question = findQuestionById(questionId);
    if (question && question.tableRows[rowIndex]) {
        question.tableRows[rowIndex][colIndex] = value;
        saveAnswers();
    }
}

// Add table row
function addTableRow(questionId) {
    const question = findQuestionById(questionId);
    if (question) {
        const newRow = question.tableHeaders.map(() => '');
        question.tableRows.push(newRow);
        saveAnswers();
        
        // Reload the current disclosure to show the new row
        const activeDisclosure = document.querySelector('.disclosure-type.active');
        if (activeDisclosure) {
            const disclosureId = activeDisclosure.getAttribute('data-disclosure');
            loadDisclosureQuestions(disclosureId);
        }
    }
}

// Add table column
function addTableColumn(questionId) {
    const question = findQuestionById(questionId);
    if (question) {
        question.tableHeaders.push('New Column');
        question.tableRows.forEach(row => row.push(''));
        saveAnswers();
        
        // Reload the current disclosure to show the new column
        const activeDisclosure = document.querySelector('.disclosure-type.active');
        if (activeDisclosure) {
            const disclosureId = activeDisclosure.getAttribute('data-disclosure');
            loadDisclosureQuestions(disclosureId);
        }
    }
}

// Find question by ID
function findQuestionById(questionId) {
    for (const disclosureId in sasbQuestionsDB) {
        const question = sasbQuestionsDB[disclosureId].find(q => q.id === questionId);
        if (question) return question;
    }
    return null;
}

// Edit question
function editQuestion(questionId) {
    // Implementation for editing question text
    console.log('Edit question:', questionId);
    alert('Edit functionality will be implemented in the next version.');
}

// Mark question as not relevant
function markNotRelevant(questionId) {
    // Implementation for marking question as not relevant
    console.log('Mark not relevant:', questionId);
    alert('Not Relevant functionality will be implemented in the next version.');
}

// Add custom question
function addCustomQuestion(disclosureId) {
    // Implementation for adding custom questions
    console.log('Add custom question to:', disclosureId);
    alert('Add Question functionality will be implemented in the next version.');
}

// Save progress
function saveProgress() {
    saveAnswers();
    alert('Progress saved successfully!');
}

// Go back to sections
function goBackToSections() {
    const container = document.getElementById('sasb-questions-container');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    let industryName = 'Apparel, Accessories & Footwear';
    if (selectedSasbIndustry) {
        try {
            const industryData = JSON.parse(selectedSasbIndustry);
            industryName = industryData.industryName;
        } catch (error) {
            console.error('Error parsing industry data:', error);
        }
    }
    
    container.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 11H15M9 15H15M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to SASB Questionnaire</h3>
            <div class="industry-validation">
                <div class="validation-badge">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Validated for: ${industryName}</span>
                </div>
                <p class="validation-text">This questionnaire is specifically designed for the <strong>${industryName}</strong> industry within the Consumer Goods sector. All questions are tailored to your specific industry requirements.</p>
            </div>
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the ${industryName} sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    // Remove active class from all disclosure types
    document.querySelectorAll('.disclosure-type').forEach(d => d.classList.remove('active'));
}

// Load saved answers
function loadSavedAnswers() {
    const saved = localStorage.getItem('sasbAnswers');
    if (saved) {
        try {
            const answers = JSON.parse(saved);
            Object.keys(answers).forEach(disclosureId => {
                if (sasbQuestionsDB[disclosureId]) {
                    sasbQuestionsDB[disclosureId].forEach(question => {
                        if (answers[disclosureId][question.id]) {
                            if (question.type === 'text') {
                                question.answer = answers[disclosureId][question.id];
                            } else if (question.type === 'table') {
                                question.tableRows = answers[disclosureId][question.id];
                            }
                        }
                    });
                }
            });
        } catch (error) {
            console.error('Error loading saved answers:', error);
        }
    }
}

// Load saved answers for display
function loadSavedAnswersForDisplay() {
    // This function is called after the HTML is generated to populate saved answers
    // The answers are already loaded in the generateQuestionInput function
}

// Save answers
function saveAnswers() {
    const answers = {};
    
    Object.keys(sasbQuestionsDB).forEach(disclosureId => {
        answers[disclosureId] = {};
        sasbQuestionsDB[disclosureId].forEach(question => {
            if (question.type === 'text') {
                answers[disclosureId][question.id] = question.answer;
            } else if (question.type === 'table') {
                answers[disclosureId][question.id] = question.tableRows;
            }
        });
    });
    
    localStorage.setItem('sasbAnswers', JSON.stringify(answers));
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSASBQuestionnaire);
