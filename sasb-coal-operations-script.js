// SASB Coal Operations Questionnaire Script
// This file handles only SASB standards and questions for Coal Operations sector

// Validate user selection before proceeding
function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    if (selectedSasbCategory !== 'extractives-minerals') {
        return {
            isValid: false,
            message: 'Invalid SASB category selected. This questionnaire is only for Extractives & Minerals Processing sector.',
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
        if (industryData.industryName !== 'Coal Operations') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Coal Operations" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    console.log('Initializing SASB Coal Operations Questionnaire...');
    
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

// SASB Standards Data Structure for Coal Operations
const sasbStandardsData = {
    'greenhouse-gas-emissions': {
        name: 'Greenhouse Gas Emissions',
        standards: {
            'scope1-emissions': {
                name: 'EM-CO-110a.1 — Gross global Scope 1 emissions, percentage covered under emissions-limiting regulations',
                disclosures: {
                    'scope1-data': 'Scope 1 Emissions Data (EM-CO-110a.1)'
                }
            },
            'emissions-strategy': {
                name: 'EM-CO-110a.2 — Discussion of long- and short-term strategy or plan to manage Scope 1 emissions, emissions reduction targets, and an analysis of performance against those targets',
                disclosures: {
                    'strategy-analysis': 'Emissions Strategy & Analysis (EM-CO-110a.2)'
                }
            }
        }
    },
    'water-management': {
        name: 'Water Management',
        standards: {
            'water-withdrawal': {
                name: 'EM-CO-140a.1 — (1) Total water withdrawn, (2) total water consumed; percentage of each in regions with High or Extremely High Baseline Water Stress',
                disclosures: {
                    'water-data': 'Water Withdrawal & Consumption (EM-CO-140a.1)'
                }
            },
            'water-compliance': {
                name: 'EM-CO-140a.2 — Number of incidents of non-compliance associated with water quality permits, standards and regulations',
                disclosures: {
                    'compliance-incidents': 'Water Quality Compliance (EM-CO-140a.2)'
                }
            }
        }
    },
    'waste-management': {
        name: 'Waste Management',
        standards: {
            'non-mineral-waste': {
                name: 'EM-CO-150a.2 — Total weight of non-mineral waste generated',
                disclosures: {
                    'waste-data': 'Non-Mineral Waste Data (EM-CO-150a.2)'
                }
            },
            'tailings-production': {
                name: 'EM-CO-150a.3 — Total weight of tailings produced',
                disclosures: {
                    'tailings-data': 'Tailings Production Data (EM-CO-150a.3)'
                }
            },
            'waste-rock': {
                name: 'EM-CO-150a.4 — Total weight of waste rock generated',
                disclosures: {
                    'waste-rock-data': 'Waste Rock Data (EM-CO-150a.4)'
                }
            },
            'hazardous-waste': {
                name: 'EM-CO-150a.5 — Total weight of hazardous waste generated',
                disclosures: {
                    'hazardous-waste-data': 'Hazardous Waste Generation (EM-CO-150a.5)'
                }
            },
            'hazardous-recycling': {
                name: 'EM-CO-150a.6 — Total weight of hazardous waste recycled',
                disclosures: {
                    'hazardous-recycling-data': 'Hazardous Waste Recycling (EM-CO-150a.6)'
                }
            },
            'hazardous-incidents': {
                name: 'EM-CO-150a.7 — Number of significant incidents associated with hazardous waste management',
                disclosures: {
                    'hazardous-incidents-data': 'Hazardous Waste Incidents (EM-CO-150a.7)'
                }
            },
            'waste-policies': {
                name: 'EM-CO-150a.8 — Description of waste management policies and procedures for active and inactive operations',
                disclosures: {
                    'waste-policies-data': 'Waste Management Policies (EM-CO-150a.8)'
                }
            }
        }
    },
    'biodiversity-ecological': {
        name: 'Biodiversity / Ecological Impacts',
        standards: {
            'environmental-management': {
                name: 'EM-CO-160a.1 — Description of environmental management policies and practices for active sites',
                disclosures: {
                    'environmental-policies': 'Environmental Management Policies (EM-CO-160a.1)'
                }
            },
            'acid-rock-drainage': {
                name: 'EM-CO-160a.2 — Percentage of mine sites where acid rock drainage is: (1) predicted to occur, (2) actively mitigated, and (3) under treatment or remediation',
                disclosures: {
                    'ard-data': 'Acid Rock Drainage Data (EM-CO-160a.2)'
                }
            },
            'protected-sites': {
                name: 'EM-CO-160a.3 — Percentage of (1) proved and (2) probable reserves in or near sites with protected conservation status or endangered species habitat',
                disclosures: {
                    'protected-sites-data': 'Protected Sites Data (EM-CO-160a.3)'
                }
            }
        }
    },
    'indigenous-rights': {
        name: 'Rights of Indigenous Peoples',
        standards: {
            'indigenous-land': {
                name: 'EM-CO-210a.1 — Percentage of (1) proved and (2) probable reserves in or near indigenous land',
                disclosures: {
                    'indigenous-land-data': 'Indigenous Land Data (EM-CO-210a.1)'
                }
            },
            'indigenous-engagement': {
                name: 'EM-CO-210a.2 — Discussion of engagement processes and due diligence practices with respect to the management of indigenous rights',
                disclosures: {
                    'indigenous-engagement-data': 'Indigenous Engagement (EM-CO-210a.2)'
                }
            }
        }
    },
    'community-relations': {
        name: 'Community Relations',
        standards: {
            'community-rights': {
                name: 'EM-CO-210b.1 — Discussion of process to manage risks and opportunities associated with community rights and interests',
                disclosures: {
                    'community-rights-data': 'Community Rights Management (EM-CO-210b.1)'
                }
            },
            'non-technical-delays': {
                name: 'EM-CO-210b.2 — (1) Number and (2) duration of non-technical delays',
                disclosures: {
                    'delays-data': 'Non-Technical Delays (EM-CO-210b.2)'
                }
            }
        }
    },
    'labour-relations': {
        name: 'Labour Relations',
        standards: {
            'collective-agreements': {
                name: 'EM-CO-310a.1 — Percentage of active workforce employed under collective agreements',
                disclosures: {
                    'collective-agreements-data': 'Collective Agreements Data (EM-CO-310a.1)'
                }
            },
            'strikes-lockouts': {
                name: 'EM-CO-310a.2 — (1) Number and (2) duration of strikes and lockouts',
                disclosures: {
                    'strikes-data': 'Strikes and Lockouts Data (EM-CO-310a.2)'
                }
            }
        }
    },
    'workforce-health-safety': {
        name: 'Workforce Health & Safety',
        standards: {
            'safety-indicators': {
                name: 'EM-CO-320a.1 — (1) All-incidence rate, (2) fatality rate, and (3) near miss frequency rate (NMFR) for (a) direct employees and (b) contract employees',
                disclosures: {
                    'safety-data': 'Safety Indicators Data (EM-CO-320a.1)'
                }
            },
            'safety-management': {
                name: 'EM-CO-320a.2 — Discussion of management of accident and safety risks and longterm health and safety risks',
                disclosures: {
                    'safety-management-data': 'Safety Risk Management (EM-CO-320a.2)'
                }
            }
        }
    },
    'reserves-valuation': {
        name: 'Reserves Valuation & Capital Expenditures',
        standards: {
            'price-sensitivity': {
                name: 'EM-CO-420a.1 — Sensitivity of coal reserve levels to future price projection scenarios that account for a price on carbon emissions',
                disclosures: {
                    'price-sensitivity-data': 'Price Sensitivity Analysis (EM-CO-420a.1)'
                }
            },
            'embedded-emissions': {
                name: 'EM-CO-420a.2 — Estimated carbon dioxide emissions embedded in proven coal reserves',
                disclosures: {
                    'embedded-emissions-data': 'Embedded Emissions Data (EM-CO-420a.2)'
                }
            },
            'capex-strategy': {
                name: 'EM-CO-420a.3 — Discussion of how price and demand for coal or climate regulation influence the capital expenditure strategy for exploration, acquisition and development of assets',
                disclosures: {
                    'capex-strategy-data': 'Capital Expenditure Strategy (EM-CO-420a.3)'
                }
            }
        }
    },
    'tailings-management': {
        name: 'Tailings Storage Facilities Management',
        standards: {
            'tsf-inventory': {
                name: 'EM-CO-540a.1 — Tailings storage facility inventory',
                disclosures: {
                    'tsf-inventory-data': 'TSF Inventory Data (EM-CO-540a.1)'
                }
            },
            'tailings-governance': {
                name: 'EM-CO-540a.2 — Summary of tailings management systems and governance structure used to monitor and maintain the stability of tailings storage facilities',
                disclosures: {
                    'tailings-governance-data': 'Tailings Governance (EM-CO-540a.2)'
                }
            },
            'eprp-approach': {
                name: 'EM-CO-540a.3 — Approach to development of Emergency Preparedness and Response Plans (EPRPs) for tailings storage facilities',
                disclosures: {
                    'eprp-approach-data': 'EPRP Development Approach (EM-CO-540a.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'thermal-coal': {
                name: 'EM-CO-000.A — Production of thermal coal',
                disclosures: {
                    'thermal-production-data': 'Thermal Coal Production (EM-CO-000.A)'
                }
            },
            'metallurgical-coal': {
                name: 'EM-CO-000.B — Production of metallurgical coal',
                disclosures: {
                    'metallurgical-production-data': 'Metallurgical Coal Production (EM-CO-000.B)'
                }
            }
        }
    }
};

// Questions Database for Coal Operations
const sasbQuestionsDB = {
    'scope1-data': [
        {
            id: 'q1',
            code: 'EM-CO-110a.1',
            question: 'What were your gross global Scope 1 GHG emissions for the reporting period (metric tons CO₂-e)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'EM-CO-110a.1',
            question: 'What percentage of those Scope 1 emissions are covered under emissions-limiting regulations (e.g., ETS, carbon tax)? (t CO₂-e; %)',
            type: 'text',
            answer: ''
        }
    ],
    'strategy-analysis': [
        {
            id: 'q3',
            code: 'EM-CO-110a.2',
            question: 'Describe your long- and short-term strategy/plan to manage Scope 1 emissions',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'EM-CO-110a.2',
            question: 'List emissions-reduction targets (base year, target year, absolute vs intensity)',
            type: 'text',
            answer: ''
        },
        {
            id: 'q5',
            code: 'EM-CO-110a.2',
            question: 'Provide an analysis of performance vs targets (explain methodology, boundary, and any changes to base year).',
            type: 'text',
            answer: ''
        }
    ],
    'water-data': [
        {
            id: 'q6',
            code: 'EM-CO-140a.1',
            question: 'Report (a) total water withdrawn and (b) total water consumed for the reporting period (thousand m³)',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'EM-CO-140a.1',
            question: 'Report percentage of each that occurs in regions with High or Extremely High Baseline Water Stress. (thousand m³; %)',
            type: 'text',
            answer: ''
        }
    ],
    'compliance-incidents': [
        {
            id: 'q8',
            code: 'EM-CO-140a.2',
            question: 'How many incidents of non-compliance occurred during the reporting period related to water-quality permits, standards, or regulations?',
            type: 'text',
            answer: ''
        },
        {
            id: 'q9',
            code: 'EM-CO-140a.2',
            question: 'Provide descriptions of material incidents and corrective actions.',
            type: 'text',
            answer: ''
        }
    ],
    'waste-data': [
        {
            id: 'q10',
            code: 'EM-CO-150a.2',
            question: 'Total weight of non-mineral waste generated in the reporting period (metric tonnes). (t)',
            type: 'text',
            answer: ''
        }
    ],
    'tailings-data': [
        {
            id: 'q11',
            code: 'EM-CO-150a.3',
            question: 'Total weight of tailings produced in the reporting period (metric tonnes). (t)',
            type: 'text',
            answer: ''
        }
    ],
    'waste-rock-data': [
        {
            id: 'q12',
            code: 'EM-CO-150a.4',
            question: 'Total weight of waste rock generated in the reporting period (metric tonnes). (t)',
            type: 'text',
            answer: ''
        }
    ],
    'hazardous-waste-data': [
        {
            id: 'q13',
            code: 'EM-CO-150a.5',
            question: 'Total weight of hazardous waste generated in the reporting period (metric tonnes). (t)',
            type: 'text',
            answer: ''
        }
    ],
    'hazardous-recycling-data': [
        {
            id: 'q14',
            code: 'EM-CO-150a.6',
            question: 'Total weight of hazardous waste recycled in the reporting period (metric tonnes). (t)',
            type: 'text',
            answer: ''
        }
    ],
    'hazardous-incidents-data': [
        {
            id: 'q15',
            code: 'EM-CO-150a.7',
            question: 'Number of significant incidents associated with hazardous-waste management during the reporting period. For each incident provide date, location, cause, impact and remediation.',
            type: 'text',
            answer: ''
        }
    ],
    'waste-policies-data': [
        {
            id: 'q16',
            code: 'EM-CO-150a.8',
            question: 'Provide a concise description of your waste management policies and procedures for both active and inactive operations (including definitions and frameworks used to classify hazardous/recycled waste).',
            type: 'text',
            answer: ''
        }
    ],
    'environmental-policies': [
        {
            id: 'q17',
            code: 'EM-CO-160a.1',
            question: 'Describe environmental management policies and practices for active sites (e.g., biodiversity management, monitoring, mitigation and restoration).',
            type: 'text',
            answer: ''
        }
    ],
    'ard-data': [
        {
            id: 'q18',
            code: 'EM-CO-160a.2',
            question: 'What percentage of your mine sites are in the following categories regarding acid rock drainage (ARD): (1) predicted to occur, (2) actively mitigated, (3) under treatment or remediation? (% for each)',
            type: 'text',
            answer: ''
        }
    ],
    'protected-sites-data': [
        {
            id: 'q19',
            code: 'EM-CO-160a.3',
            question: 'What percentage of your proved and probable reserves (by weight) are in or near sites with protected conservation status or endangered species habitat? (percentage for proved; percentage for probable)',
            type: 'text',
            answer: ''
        }
    ],
    'indigenous-land-data': [
        {
            id: 'q20',
            code: 'EM-CO-210a.1',
            question: 'What percentage of your proved and probable reserves (by weight) are located in or near Indigenous Peoples\' land?',
            type: 'text',
            answer: ''
        }
    ],
    'indigenous-engagement-data': [
        {
            id: 'q21',
            code: 'EM-CO-210a.2',
            question: 'Describe your engagement processes and due-diligence practices with respect to the management of Indigenous Peoples\' rights (including how "near" is defined). (discussion)',
            type: 'text',
            answer: ''
        }
    ],
    'community-rights-data': [
        {
            id: 'q22',
            code: 'EM-CO-210b.1',
            question: 'Describe the process your company uses to identify, manage and track risks and opportunities associated with community rights and interests.',
            type: 'text',
            answer: ''
        }
    ],
    'delays-data': [
        {
            id: 'q23',
            code: 'EM-CO-210b.2',
            question: 'Provide the number and total duration (days) of non-technical delays (e.g., community disputes, permitting delays) in the reporting period, with explanations for significant delays. (number; days; reasons)',
            type: 'text',
            answer: ''
        }
    ],
    'collective-agreements-data': [
        {
            id: 'q24',
            code: 'EM-CO-310a.1',
            question: 'What percentage of the active workforce is employed under collective bargaining agreements? Break out U.S. vs foreign employees if applicable. (%)',
            type: 'text',
            answer: ''
        }
    ],
    'strikes-data': [
        {
            id: 'q25',
            code: 'EM-CO-310a.2',
            question: 'Provide the number and duration (days) of strikes and lockouts during the reporting period and the reason for each stoppage. (number; days; reason)',
            type: 'text',
            answer: ''
        }
    ],
    'safety-data': [
        {
            id: 'q26',
            code: 'EM-CO-320a.1',
            question: 'Report the following safety indicators separately for (a) direct employees and (b) contract employees for the reporting period: a. All-incidence rate (specify definition and denominator used) b. Fatality rate (number per 200,000 hours or other denominator — state denominator) c. Near Miss Frequency Rate (NMFR) (specify calculation). (Provide values and calculation methods.)',
            type: 'text',
            answer: ''
        }
    ],
    'safety-management-data': [
        {
            id: 'q27',
            code: 'EM-CO-320a.2',
            question: 'Describe how you manage accident and safety risks and long-term occupational health risks (e.g., chronic illnesses), including training, PPE, technology, and governance (board/site oversight).',
            type: 'text',
            answer: ''
        }
    ],
    'price-sensitivity-data': [
        {
            id: 'q28',
            code: 'EM-CO-420a.1',
            question: 'Provide sensitivity results showing the sensitivity of your coal reserve levels to future coal-price projection scenarios that account for a price on carbon (report results in million metric tons and describe scenarios and assumptions). (Mt; scenario descriptions)',
            type: 'text',
            answer: ''
        }
    ],
    'embedded-emissions-data': [
        {
            id: 'q29',
            code: 'EM-CO-420a.2',
            question: 'Estimated CO₂ emissions embedded in proven coal reserves (metric tons CO₂-e). Describe methodology and emission factors used. (t CO₂-e)',
            type: 'text',
            answer: ''
        }
    ],
    'capex-strategy-data': [
        {
            id: 'q30',
            code: 'EM-CO-420a.3',
            question: 'Discuss how changes in coal price, demand or climate regulation influence your capital-expenditure strategy for exploration, acquisition and development of assets (including any changes to capex plans).',
            type: 'text',
            answer: ''
        }
    ],
    'tsf-inventory-data': [
        {
            id: 'q31',
            code: 'EM-CO-540a.1',
            question: 'Provide a tailings storage facility (TSF) inventory table for all TSFs, including the following columns: facility name, location, ownership status, operational status, construction method, maximum permitted storage capacity, current amount of tailings stored, consequence classification, date of most recent independent technical review, material findings from that review, mitigation measures, Site specific EPRP',
            type: 'text',
            answer: ''
        }
    ],
    'tailings-governance-data': [
        {
            id: 'q32',
            code: 'EM-CO-540a.2',
            question: 'Provide a concise summary of tailings management systems and the governance structure used to monitor and maintain TSF stability (roles, reporting lines, frequency of reviews, independent oversight).',
            type: 'text',
            answer: ''
        }
    ],
    'eprp-approach-data': [
        {
            id: 'q33',
            code: 'EM-CO-540a.3',
            question: 'Describe your approach to developing EPRPs for tailings storage facilities (frequency of testing, stakeholder engagement, drills, linkage to GISTM if applicable).',
            type: 'text',
            answer: ''
        }
    ],
    'thermal-production-data': [
        {
            id: 'q34',
            code: 'EM-CO-000.A',
            question: 'Production of thermal coal during the reporting period (million metric tons). (Mt)',
            type: 'text',
            answer: ''
        }
    ],
    'metallurgical-production-data': [
        {
            id: 'q35',
            code: 'EM-CO-000.B',
            question: 'Production of metallurgical (met) coal during the reporting period (million metric tons). (Mt)',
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
        'greenhouse-gas-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'waste-management': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>',
        'biodiversity-ecological': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'indigenous-rights': '<path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'community-relations': '<path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labour-relations': '<path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'reserves-valuation': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'tailings-management': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>',
        'activity-metrics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'greenhouse-gas-emissions': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'waste-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'biodiversity-ecological': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'indigenous-rights': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'community-relations': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labour-relations': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'reserves-valuation': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'tailings-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
                            <p><strong>Category:</strong> Extractives & Minerals Processing | <strong>Industry:</strong> ${industryData.industryName}</p>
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
            <p>Please provide detailed responses to the following SASB-aligned questions for the Coal Operations sector.</p>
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
        'scope1-data': 'Scope 1 Emissions Data (EM-CO-110a.1)',
        'strategy-analysis': 'Emissions Strategy & Analysis (EM-CO-110a.2)',
        'water-data': 'Water Withdrawal & Consumption (EM-CO-140a.1)',
        'compliance-incidents': 'Water Quality Compliance (EM-CO-140a.2)',
        'waste-data': 'Non-Mineral Waste Data (EM-CO-150a.2)',
        'tailings-data': 'Tailings Production Data (EM-CO-150a.3)',
        'waste-rock-data': 'Waste Rock Data (EM-CO-150a.4)',
        'hazardous-waste-data': 'Hazardous Waste Generation (EM-CO-150a.5)',
        'hazardous-recycling-data': 'Hazardous Waste Recycling (EM-CO-150a.6)',
        'hazardous-incidents-data': 'Hazardous Waste Incidents (EM-CO-150a.7)',
        'waste-policies-data': 'Waste Management Policies (EM-CO-150a.8)',
        'environmental-policies': 'Environmental Management Policies (EM-CO-160a.1)',
        'ard-data': 'Acid Rock Drainage Data (EM-CO-160a.2)',
        'protected-sites-data': 'Protected Sites Data (EM-CO-160a.3)',
        'indigenous-land-data': 'Indigenous Land Data (EM-CO-210a.1)',
        'indigenous-engagement-data': 'Indigenous Engagement (EM-CO-210a.2)',
        'community-rights-data': 'Community Rights Management (EM-CO-210b.1)',
        'delays-data': 'Non-Technical Delays (EM-CO-210b.2)',
        'collective-agreements-data': 'Collective Agreements Data (EM-CO-310a.1)',
        'strikes-data': 'Strikes and Lockouts Data (EM-CO-310a.2)',
        'safety-data': 'Safety Indicators Data (EM-CO-320a.1)',
        'safety-management-data': 'Safety Risk Management (EM-CO-320a.2)',
        'price-sensitivity-data': 'Price Sensitivity Analysis (EM-CO-420a.1)',
        'embedded-emissions-data': 'Embedded Emissions Data (EM-CO-420a.2)',
        'capex-strategy-data': 'Capital Expenditure Strategy (EM-CO-420a.3)',
        'tsf-inventory-data': 'TSF Inventory Data (EM-CO-540a.1)',
        'tailings-governance-data': 'Tailings Governance (EM-CO-540a.2)',
        'eprp-approach-data': 'EPRP Development Approach (EM-CO-540a.3)',
        'thermal-production-data': 'Thermal Coal Production (EM-CO-000.A)',
        'metallurgical-production-data': 'Metallurgical Coal Production (EM-CO-000.B)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Coal Operations sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbCoalOperationsAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbCoalOperationsAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbCoalOperationsAnswers', JSON.stringify(answers));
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
