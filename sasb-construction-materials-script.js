// SASB Construction Materials Questionnaire Script
// This file handles only SASB standards and questions for Construction Materials sector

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
        if (industryData.industryName !== 'Construction Materials') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Construction Materials" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    console.log('Initializing SASB Construction Materials Questionnaire...');
    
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

// SASB Standards Data Structure for Construction Materials
const sasbStandardsData = {
    'greenhouse-gas-emissions': {
        name: 'Greenhouse Gas Emissions',
        standards: {
            'scope1-emissions': {
                name: 'EM-CM-110a.1 — Gross global Scope 1 emissions; % covered under emissions-limiting regulations (t CO₂e; %)',
                disclosures: {
                    'scope1-data': 'Scope 1 Emissions Data (EM-CM-110a.1)'
                }
            },
            'emissions-strategy': {
                name: 'EM-CM-110a.2 — Strategy/plan to manage Scope 1; targets and performance (Narrative)',
                disclosures: {
                    'strategy-analysis': 'Emissions Strategy & Analysis (EM-CM-110a.2)'
                }
            }
        }
    },
    'air-quality': {
        name: 'Air Quality',
        standards: {
            'air-emissions': {
                name: 'EM-CM-120a.1 — Air emissions of: NOₓ (excl. N₂O), SOₓ, PM₁₀, dioxins/furans, VOCs, PAHs, heavy metals (metric tons)',
                disclosures: {
                    'air-emissions-data': 'Air Emissions Data (EM-CM-120a.1)'
                }
            }
        }
    },
    'energy-management': {
        name: 'Energy Management',
        standards: {
            'energy-consumption': {
                name: 'EM-CM-130a.1 — (1) Total energy; (2) % grid electricity; (3) % alternative; (4) % renewable (GJ; %)',
                disclosures: {
                    'energy-data': 'Energy Consumption Data (EM-CM-130a.1)'
                }
            }
        }
    },
    'water-management': {
        name: 'Water Management',
        standards: {
            'water-withdrawal': {
                name: 'EM-CM-140a.1 — (1) Total water withdrawn; (2) total water consumed; % of each in High/Extremely High Baseline Water-Stress regions (10³ m³ or ML; %)',
                disclosures: {
                    'water-data': 'Water Withdrawal & Consumption (EM-CM-140a.1)'
                }
            }
        }
    },
    'waste-management': {
        name: 'Waste Management',
        standards: {
            'waste-generation': {
                name: 'EM-CM-150a.1 — Amount of waste generated; % hazardous; % recycled (metric tons; %)',
                disclosures: {
                    'waste-data': 'Waste Generation Data (EM-CM-150a.1)'
                }
            }
        }
    },
    'biodiversity-impacts': {
        name: 'Biodiversity Impacts',
        standards: {
            'environmental-management': {
                name: 'EM-CM-160a.1 — Environmental management policies/practices for active sites (Narrative)',
                disclosures: {
                    'environmental-policies': 'Environmental Management Policies (EM-CM-160a.1)'
                }
            },
            'terrestrial-disturbance': {
                name: 'EM-CM-160a.2 — Terrestrial acreage disturbed; % of impacted area restored (ha or km²; %)',
                disclosures: {
                    'terrestrial-data': 'Terrestrial Disturbance Data (EM-CM-160a.2)'
                }
            }
        }
    },
    'workforce-health-safety': {
        name: 'Workforce Health & Safety',
        standards: {
            'safety-indicators': {
                name: 'EM-CM-320a.1 — (1) Total Recordable Incident Rate (TRIR); (2) Near-Miss Frequency Rate (NMFR) for (a) direct employees and (b) non-employee/contract workers (rates)',
                disclosures: {
                    'safety-data': 'Safety Indicators Data (EM-CM-320a.1)'
                }
            },
            'silicosis-cases': {
                name: 'EM-CM-320a.2 — Number of reported cases of silicosis (number)',
                disclosures: {
                    'silicosis-data': 'Silicosis Cases Data (EM-CM-320a.2)'
                }
            }
        }
    },
    'product-innovation': {
        name: 'Product Innovation',
        standards: {
            'sustainable-building': {
                name: 'EM-CM-410a.1 — % of products (by revenue) that qualify for credits in sustainable building design & construction certifications (e.g., LEED, BREEAM, Green Globes) (%, revenue basis)',
                disclosures: {
                    'sustainable-building-data': 'Sustainable Building Certifications (EM-CM-410a.1)'
                }
            },
            'market-share': {
                name: 'EM-CM-410a.2 — Total addressable market and share of market for products that reduce energy, water, and/or material impacts in use or production (currency; %)',
                disclosures: {
                    'market-share-data': 'Market Share Analysis (EM-CM-410a.2)'
                }
            }
        }
    },
    'pricing-integrity': {
        name: 'Pricing Integrity & Transparency (Competitive Behavior)',
        standards: {
            'legal-proceedings': {
                name: 'EM-CM-520a.1 — Total monetary losses from legal proceedings associated with cartel activities, price-fixing, antitrust (currency)',
                disclosures: {
                    'legal-proceedings-data': 'Legal Proceedings Data (EM-CM-520a.1)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'production-data': {
                name: 'EM-CM-000.A — Production by major product line (metric tons)',
                disclosures: {
                    'production-data': 'Production by Product Line (EM-CM-000.A)'
                }
            }
        }
    }
};

// Questions Database for Construction Materials
const sasbQuestionsDB = {
    'scope1-data': [
        {
            id: 'q1',
            code: 'EM-CM-110a.1',
            question: 'State your gross global Scope 1 GHG emissions for the period (t CO₂e). Include the seven Kyoto gases; specify calculation method and factors used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'EM-CM-110a.1',
            question: 'What percentage of Scope 1 emissions was covered under emissions-limiting regulations (e.g., ETS, carbon tax, cap-and-trade)? List applicable schemes, jurisdictions, and coverage.',
            type: 'text',
            answer: ''
        }
    ],
    'strategy-analysis': [
        {
            id: 'q3',
            code: 'EM-CM-110a.2',
            question: 'Describe your short- and long-term strategy/plan to manage Scope 1 emissions (e.g., energy efficiency, alternative/renewable fuels, clinker substitution/SCMs, process changes, CCUS).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'EM-CM-110a.2',
            question: 'Disclose emissions-reduction targets (baseline year/level, target year/level, interim targets, scopes covered) and performance vs. target this period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q5',
            code: 'EM-CM-110a.2',
            question: 'Note material capex/opex and key milestones tied to the strategy.',
            type: 'text',
            answer: ''
        }
    ],
    'air-emissions-data': [
        {
            id: 'q6',
            code: 'EM-CM-120a.1',
            question: 'Quantify annual emissions (metric tons) for each pollutant: (1) NOₓ (excl. N₂O); (2) SOₓ; (3) PM₁₀; (4) dioxins/furans; (5) VOCs; (6) PAHs; (7) heavy metals.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'EM-CM-120a.1',
            question: 'Describe measurement/estimation methods, standards, and significant abatement controls.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q8',
            code: 'EM-CM-120a.1',
            question: 'Identify any permit exceedances or material incidents.',
            type: 'text',
            answer: ''
        }
    ],
    'energy-data': [
        {
            id: 'q9',
            code: 'EM-CM-130a.1',
            question: 'Total energy consumed (GJ).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'EM-CM-130a.1',
            question: '% of total energy from grid electricity.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q11',
            code: 'EM-CM-130a.1',
            question: '% of total energy from alternative energy (e.g., waste-derived fuels, biomass, RDF). Define what you classify as "alternative."',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'EM-CM-130a.1',
            question: '% of total energy from renewable sources. Clarify certificates/direct contracts vs. self-generation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q13',
            code: 'EM-CM-130a.1',
            question: 'Provide major energy uses (e.g., kiln firing, grinding) and key efficiency projects delivered this period.',
            type: 'text',
            answer: ''
        }
    ],
    'water-data': [
        {
            id: 'q14',
            code: 'EM-CM-140a.1',
            question: 'Total water withdrawn, by source (surface, groundwater, third-party, seawater, other) — report in thousand m³ (or ML).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'EM-CM-140a.1',
            question: 'Total water consumed (withdrawn minus discharged plus net water incorporated/lost).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q16',
            code: 'EM-CM-140a.1',
            question: 'For both withdrawn and consumed, disclose the % occurring in regions with High or Extremely High Baseline Water Stress (identify dataset, e.g., WRI Aqueduct).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q17',
            code: 'EM-CM-140a.1',
            question: 'Summarize key water-efficiency, recycling/reuse, and catchment engagement actions.',
            type: 'text',
            answer: ''
        }
    ],
    'waste-data': [
        {
            id: 'q18',
            code: 'EM-CM-150a.1',
            question: 'Total waste generated (t), split by non-hazardous vs. hazardous; define classification basis.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q19',
            code: 'EM-CM-150a.1',
            question: '% hazardous (t hazardous / total t).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q20',
            code: 'EM-CM-150a.1',
            question: '% recycled (t recycled / total t). Provide main recovery routes (e.g., co-processing, material recycling) and significant disposal methods.',
            type: 'text',
            answer: ''
        }
    ],
    'environmental-policies': [
        {
            id: 'q21',
            code: 'EM-CM-160a.1',
            question: 'Describe policies, management systems, and practices to minimize/mitigate biodiversity impacts at active sites (e.g., siting, baseline studies, avoidance/minimization, restoration, offsets, protected species/habitats, monitoring).',
            type: 'text',
            answer: ''
        }
    ],
    'terrestrial-data': [
        {
            id: 'q22',
            code: 'EM-CM-160a.2',
            question: 'Report total terrestrial area disturbed during the period (ha or km²).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q23',
            code: 'EM-CM-160a.2',
            question: 'Report % of impacted area restored during the period; define "restored" (e.g., grading, revegetation, habitat function) and timeframes.',
            type: 'text',
            answer: ''
        }
    ],
    'safety-data': [
        {
            id: 'q24',
            code: 'EM-CM-320a.1',
            question: 'Provide TRIR for (a) employees and (b) contractors. Define denominator and standard used (e.g., OSHA, local).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q25',
            code: 'EM-CM-320a.1',
            question: 'Provide NMFR for (a) employees and (b) contractors; describe near-miss definition and tracking process.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q26',
            code: 'EM-CM-320a.1',
            question: 'Outline H&S programs, audits, leading indicators, and corrective actions implemented this period.',
            type: 'text',
            answer: ''
        }
    ],
    'silicosis-data': [
        {
            id: 'q27',
            code: 'EM-CM-320a.2',
            question: 'State number of reported cases of silicosis among current or past workers identified in the period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q28',
            code: 'EM-CM-320a.2',
            question: 'Describe controls to minimize crystalline silica exposure (engineering, administrative, PPE, medical surveillance, training).',
            type: 'text',
            answer: ''
        }
    ],
    'sustainable-building-data': [
        {
            id: 'q29',
            code: 'EM-CM-410a.1',
            question: 'Disclose % of product revenue that qualifies for credits in recognized green building certifications (name the schemes; describe qualification basis/evidence such as EPDs, HPDs).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q30',
            code: 'EM-CM-410a.1',
            question: 'List major product lines contributing to this percentage.',
            type: 'text',
            answer: ''
        }
    ],
    'market-share-data': [
        {
            id: 'q31',
            code: 'EM-CM-410a.2',
            question: 'Define the addressable market for your lower-impact products (scope, geography, product categories) and state its size (presentation currency).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q32',
            code: 'EM-CM-410a.2',
            question: 'Report your share of that market (%). Describe methodology and sources.',
            type: 'text',
            answer: ''
        }
    ],
    'legal-proceedings-data': [
        {
            id: 'q33',
            code: 'EM-CM-520a.1',
            question: 'State total monetary losses recognized in the period from legal or regulatory proceedings related to anti-competitive behavior (cartelization, price-fixing, antitrust).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q34',
            code: 'EM-CM-520a.1',
            question: 'Briefly describe the nature/context of cases and corrective actions taken (if applicable).',
            type: 'text',
            answer: ''
        }
    ],
    'production-data': [
        {
            id: 'q35',
            code: 'EM-CM-000.A',
            question: 'Report production (t) for each major product line (e.g., cement & clinker, aggregates, ready-mix concrete, asphalt, bricks/tiles, glass, insulation, roofing, other). State how "major" was determined (usually revenue).',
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
        'biodiversity-impacts': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-innovation': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'pricing-integrity': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
        'biodiversity-impacts': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-innovation': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'pricing-integrity': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
            <p>Please provide detailed responses to the following SASB-aligned questions for the Construction Materials sector.</p>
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
        'scope1-data': 'Scope 1 Emissions Data (EM-CM-110a.1)',
        'strategy-analysis': 'Emissions Strategy & Analysis (EM-CM-110a.2)',
        'air-emissions-data': 'Air Emissions Data (EM-CM-120a.1)',
        'energy-data': 'Energy Consumption Data (EM-CM-130a.1)',
        'water-data': 'Water Withdrawal & Consumption (EM-CM-140a.1)',
        'waste-data': 'Waste Generation Data (EM-CM-150a.1)',
        'environmental-policies': 'Environmental Management Policies (EM-CM-160a.1)',
        'terrestrial-data': 'Terrestrial Disturbance Data (EM-CM-160a.2)',
        'safety-data': 'Safety Indicators Data (EM-CM-320a.1)',
        'silicosis-data': 'Silicosis Cases Data (EM-CM-320a.2)',
        'sustainable-building-data': 'Sustainable Building Certifications (EM-CM-410a.1)',
        'market-share-data': 'Market Share Analysis (EM-CM-410a.2)',
        'legal-proceedings-data': 'Legal Proceedings Data (EM-CM-520a.1)',
        'production-data': 'Production by Product Line (EM-CM-000.A)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Construction Materials sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbConstructionMaterialsAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbConstructionMaterialsAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbConstructionMaterialsAnswers', JSON.stringify(answers));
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
