// SASB Iron and Steel Producers Questionnaire Script
// This file handles only SASB standards and questions for Iron and Steel Producers sector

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
        if (industryData.industryName !== 'Iron & Steel Producers') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Iron & Steel Producers" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    console.log('Initializing SASB Iron and Steel Producers Questionnaire...');
    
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

// SASB Standards Data Structure for Iron and Steel Producers
const sasbStandardsData = {
    'greenhouse-gas-emissions': {
        name: 'Greenhouse Gas Emissions (EM-IS-110a.1; EM-IS-110a.2)',
        standards: {
            'scope1-emissions': {
                name: 'EM-IS-110a.1 — Gross global Scope 1 emissions; % covered by emissions-limiting regulations',
                disclosures: {
                    'scope1-data': 'Scope 1 Emissions Data (EM-IS-110a.1)'
                }
            },
            'emissions-strategy': {
                name: 'EM-IS-110a.2 — Strategy/plan to manage Scope 1; targets; performance',
                disclosures: {
                    'strategy-analysis': 'Emissions Strategy & Analysis (EM-IS-110a.2)'
                }
            }
        }
    },
    'air-quality': {
        name: 'Air Quality (Air Emissions) (EM-IS-120a.1)',
        standards: {
            'air-emissions': {
                name: 'EM-IS-120a.1 — Air emissions of the following pollutants (metric tons)',
                disclosures: {
                    'air-emissions-data': 'Air Emissions Data (EM-IS-120a.1)'
                }
            }
        }
    },
    'energy-management': {
        name: 'Energy Management (EM-IS-130a.1; EM-IS-130a.2)',
        standards: {
            'energy-consumption': {
                name: 'EM-IS-130a.1 — (1) Total energy consumed; (2) % grid electricity; (3) % renewable',
                disclosures: {
                    'energy-data': 'Energy Consumption Data (EM-IS-130a.1)'
                }
            },
            'fuel-consumption': {
                name: 'EM-IS-130a.2 — (1) Total fuel consumed; (2) % coal; (3) % natural gas; (4) % renewable',
                disclosures: {
                    'fuel-data': 'Fuel Consumption Data (EM-IS-130a.2)'
                }
            }
        }
    },
    'water-management': {
        name: 'Water Management (EM-IS-140a.1)',
        standards: {
            'water-withdrawal': {
                name: 'EM-IS-140a.1 — (1) Total water withdrawn; (2) total water consumed; % of each in High/Extremely High Baseline Water Stress regions',
                disclosures: {
                    'water-data': 'Water Withdrawal & Consumption (EM-IS-140a.1)'
                }
            }
        }
    },
    'waste-management': {
        name: 'Waste Management (EM-IS-150a.1)',
        standards: {
            'waste-generation': {
                name: 'EM-IS-150a.1 — Amount of waste generated; % hazardous; % recycled',
                disclosures: {
                    'waste-data': 'Waste Generation Data (EM-IS-150a.1)'
                }
            }
        }
    },
    'workforce-health-safety': {
        name: 'Workforce Health & Safety (EM-IS-320a.1)',
        standards: {
            'safety-indicators': {
                name: 'EM-IS-320a.1 — (1) TRIR; (2) Fatality rate; (3) Near-miss frequency rate (NMFR) for (a) employees and (b) contractors',
                disclosures: {
                    'safety-data': 'Safety Indicators Data (EM-IS-320a.1)'
                }
            }
        }
    },
    'supply-chain-management': {
        name: 'Supply Chain Management (EM-IS-430a.1)',
        standards: {
            'supplier-risks': {
                name: 'EM-IS-430a.1 — Process for managing iron ore or coking coal sourcing risks arising from environmental and social issues',
                disclosures: {
                    'supplier-risks-data': 'Supplier Risk Management (EM-IS-430a.1)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics (EM-IS-000.A; EM-IS-000.B; EM-IS-000.C)',
        standards: {
            'steel-production': {
                name: 'EM-IS-000.A — Raw steel production; % by process',
                disclosures: {
                    'steel-production-data': 'Steel Production Data (EM-IS-000.A)'
                }
            },
            'iron-ore-production': {
                name: 'EM-IS-000.B — Total iron ore production (metric tons)',
                disclosures: {
                    'iron-ore-data': 'Iron Ore Production Data (EM-IS-000.B)'
                }
            },
            'coking-coal-production': {
                name: 'EM-IS-000.C — Total coking coal production (metric tons)',
                disclosures: {
                    'coking-coal-data': 'Coking Coal Production Data (EM-IS-000.C)'
                }
            }
        }
    }
};

// Questions Database for Iron and Steel Producers
const sasbQuestionsDB = {
    'scope1-data': [
        {
            id: 'q1',
            code: 'EM-IS-110a.1',
            question: 'Report total Scope 1 GHG emissions (t CO₂-e) for the reporting period (gross, before offsets).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'EM-IS-110a.1',
            question: 'Specify the % of Scope 1 emissions covered by emissions-limiting regulations (e.g., cap-and-trade, carbon tax, command-and-control permits).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'EM-IS-110a.1',
            question: 'List the jurisdictions/programs covering emissions and the tonnes CO₂-e under each.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'EM-IS-110a.1',
            question: 'Describe the organizational boundary and consolidation approach (e.g., financial control, equity share) and any exclusions/estimates.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q5',
            code: 'EM-IS-110a.1',
            question: 'Identify calculation methods (e.g., CEMS, emission factors) and GWPs used.',
            type: 'text',
            answer: ''
        }
    ],
    'strategy-analysis': [
        {
            id: 'q6',
            code: 'EM-IS-110a.2',
            question: 'Provide your short- and long-term plan to manage Scope 1 emissions (key levers, technologies, timelines).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'EM-IS-110a.2',
            question: 'Disclose GHG target(s): type (absolute/intensity), scope/coverage, base year, target year, reduction %, and status.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q8',
            code: 'EM-IS-110a.2',
            question: 'Quantify year-over-year performance vs. target(s); explain drivers of change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q9',
            code: 'EM-IS-110a.2',
            question: 'Summarize capex/opex or operational changes tied to decarbonization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'EM-IS-110a.2',
            question: 'Describe risks/constraints (e.g., regulation, technology, feedstock, energy availability).',
            type: 'text',
            answer: ''
        }
    ],
    'air-emissions-data': [
        {
            id: 'q11',
            code: 'EM-IS-120a.1',
            question: 'Report annual emissions (metric tons) for: (1) CO (carbon monoxide), (2) NOx (excluding N₂O), (3) SOx, (4) Particulate matter (PM10), (5) Manganese (MnO), (6) Lead (Pb), (7) VOCs, (8) PAHs.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'EM-IS-120a.1',
            question: 'Describe emission sources included (process stacks, combustion, mobile sources) and measurement methods (CEMS, stack tests, calculations).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q13',
            code: 'EM-IS-120a.1',
            question: 'Provide site-level results where available and note any permitting exceedances or enforcement actions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q14',
            code: 'EM-IS-120a.1',
            question: 'Explain material gaps or non-applicability (e.g., if MnO/PAHs are not relevant to operations) and plans to improve coverage.',
            type: 'text',
            answer: ''
        }
    ],
    'energy-data': [
        {
            id: 'q15',
            code: 'EM-IS-130a.1',
            question: 'Report total energy consumption (GJ) for the reporting period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q16',
            code: 'EM-IS-130a.1',
            question: 'Report % grid electricity of total energy.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q17',
            code: 'EM-IS-130a.1',
            question: 'Report % renewable energy (on-site and procured); describe instruments (PPAs, EACs/RECs) and additionality where applicable.',
            type: 'text',
            answer: ''
        }
    ],
    'fuel-data': [
        {
            id: 'q18',
            code: 'EM-IS-130a.2',
            question: 'Report total fuel consumed (GJ).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q19',
            code: 'EM-IS-130a.2',
            question: 'Provide fuel mix (%): coal, natural gas, renewable (and note any other fuels used).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q20',
            code: 'EM-IS-130a.2',
            question: 'Describe energy data boundaries, metering/estimations, conversion factors, and material changes in energy intensity.',
            type: 'text',
            answer: ''
        }
    ],
    'water-data': [
        {
            id: 'q21',
            code: 'EM-IS-140a.1',
            question: 'Report total water withdrawn (thousand m³) by source (surface, groundwater, third-party, seawater where relevant).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q22',
            code: 'EM-IS-140a.1',
            question: 'Report total water consumed (thousand m³) (withdrawal – discharge ± storage change).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q23',
            code: 'EM-IS-140a.1',
            question: 'For both withdrawal and consumption, disclose the % occurring in High or Extremely High Baseline Water Stress regions and the screening tool used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q24',
            code: 'EM-IS-140a.1',
            question: 'Summarize key water risks/opportunities (availability, quality, costs, permitting) and mitigation actions (recycling, closed-loop, alternative sources).',
            type: 'text',
            answer: ''
        }
    ],
    'waste-data': [
        {
            id: 'q25',
            code: 'EM-IS-150a.1',
            question: 'Report total waste generated (metric tons) across operations (include slag, dusts, mill scale, refractories, packaging, etc., as applicable).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q26',
            code: 'EM-IS-150a.1',
            question: 'Report % hazardous waste (per applicable regulation).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q27',
            code: 'EM-IS-150a.1',
            question: 'Report % of total waste recycled; specify key waste streams recycled (e.g., slag sales, metallics recovery) and destinations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q28',
            code: 'EM-IS-150a.1',
            question: 'Define classification methods, boundaries, and treatment of by-products; explain significant year-over-year changes.',
            type: 'text',
            answer: ''
        }
    ],
    'safety-data': [
        {
            id: 'q29',
            code: 'EM-IS-320a.1',
            question: 'Report TRIR for employees and contractors (rate definitions and denominator hours).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q30',
            code: 'EM-IS-320a.1',
            question: 'Report fatality rate for employees and contractors (include number of fatalities and rate).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q31',
            code: 'EM-IS-320a.1',
            question: 'Report near-miss frequency rate (NMFR) for employees and contractors (definition and tracking method).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q32',
            code: 'EM-IS-320a.1',
            question: 'Describe material safety programs, certification (e.g., ISO 45001), leading indicators used, and lessons learned from incidents.',
            type: 'text',
            answer: ''
        }
    ],
    'supplier-risks-data': [
        {
            id: 'q33',
            code: 'EM-IS-430a.1',
            question: 'Describe your due-diligence process for iron ore and/or coking coal suppliers (screening, onboarding, ongoing monitoring).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q34',
            code: 'EM-IS-430a.1',
            question: 'Identify key ESG risk areas (e.g., biodiversity/land, water, air quality, tailings, labor & H&S, community rights) and how they\'re assessed and prioritized.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q35',
            code: 'EM-IS-430a.1',
            question: 'Explain standards/criteria (e.g., supplier codes, certifications, audits) and remediation/escalation practices.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q36',
            code: 'EM-IS-430a.1',
            question: 'Summarize traceability, grievance mechanisms, and supplier engagement/improvement activities.',
            type: 'text',
            answer: ''
        }
    ],
    'steel-production-data': [
        {
            id: 'q37',
            code: 'EM-IS-000.A',
            question: 'Report raw steel production (metric tons) and % by process: (1) basic oxygen furnace (BOF), (2) electric arc furnace (EAF).',
            type: 'text',
            answer: ''
        }
    ],
    'iron-ore-data': [
        {
            id: 'q38',
            code: 'EM-IS-000.B',
            question: 'Report total iron ore production (t) (include both sold and internally consumed). If not applicable, state N/A.',
            type: 'text',
            answer: ''
        }
    ],
    'coking-coal-data': [
        {
            id: 'q39',
            code: 'EM-IS-000.C',
            question: 'Report total coking coal production (t) (include both sold and internally consumed). If not applicable, state N/A.',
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
        'air-quality': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'energy-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'waste-management': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'supply-chain-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'greenhouse-gas-emissions': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'air-quality': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'energy-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'waste-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'supply-chain-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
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
            <p>Please provide detailed responses to the following SASB-aligned questions for the Iron and Steel Producers sector.</p>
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
        'scope1-data': 'Scope 1 Emissions Data (EM-IS-110a.1)',
        'strategy-analysis': 'Emissions Strategy & Analysis (EM-IS-110a.2)',
        'air-emissions-data': 'Air Emissions Data (EM-IS-120a.1)',
        'energy-data': 'Energy Consumption Data (EM-IS-130a.1)',
        'fuel-data': 'Fuel Consumption Data (EM-IS-130a.2)',
        'water-data': 'Water Withdrawal & Consumption (EM-IS-140a.1)',
        'waste-data': 'Waste Generation Data (EM-IS-150a.1)',
        'safety-data': 'Safety Indicators Data (EM-IS-320a.1)',
        'supplier-risks-data': 'Supplier Risk Management (EM-IS-430a.1)',
        'steel-production-data': 'Steel Production Data (EM-IS-000.A)',
        'iron-ore-data': 'Iron Ore Production Data (EM-IS-000.B)',
        'coking-coal-data': 'Coking Coal Production Data (EM-IS-000.C)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Iron and Steel Producers sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbIronSteelProducersAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbIronSteelProducersAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbIronSteelProducersAnswers', JSON.stringify(answers));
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
