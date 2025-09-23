// SASB Questionnaire Script - Completely Separate from GRI Framework
// This file handles only SASB standards and questions for Oil & Gas Exploration & Production sector

// Validate user selection before proceeding
function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    // Check if user has selected the correct path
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
        if (industryData.industryName !== 'Oil & Gas – Exploration & Production') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Oil & Gas – Exploration & Production" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    console.log('Initializing SASB Oil & Gas Exploration & Production Questionnaire...');
    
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

// SASB Standards Data Structure for Oil & Gas Exploration & Production
const sasbStandardsData = {
    'disclosure-topics': {
        name: 'Disclosure Topics and Metrics',
        standards: {
            'greenhouse-gas-emissions': {
                name: '1. GREENHOUSE GAS EMISSIONS (EM-EP-110a.1, EM-EP-110a.2, EM-EP-110a.3)',
                disclosures: {
                    'scope1-emissions': '1.1 Scope 1 Emissions Data (EM-EP-110a.1)',
                    'scope1-by-source': '1.2 Scope 1 Emissions by Source (EM-EP-110a.2)',
                    'strategy-targets': '1.3 Strategy, Targets & Performance (EM-EP-110a.3)'
                }
            },
            'air-quality': {
                name: '2. AIR QUALITY (EM-EP-120a.1)',
                disclosures: {
                    'air-emissions': '2.1 Air Emissions Data (EM-EP-120a.1)'
                }
            },
            'water-management': {
                name: '3. WATER MANAGEMENT (EM-EP-140a.1, EM-EP-140a.2, EM-EP-140a.3, EM-EP-140a.4)',
                disclosures: {
                    'freshwater': '3.1 Freshwater Withdrawal & Consumption (EM-EP-140a.1)',
                    'produced-water': '3.2 Produced Water Management (EM-EP-140a.2)',
                    'fracturing-chemicals': '3.3 Fracturing Fluid Chemicals (EM-EP-140a.3)',
                    'water-quality': '3.4 Water Quality Degradation (EM-EP-140a.4)'
                }
            },
            'biodiversity-impacts': {
                name: '4. BIODIVERSITY IMPACTS (EM-EP-160a.1, EM-EP-160a.2, EM-EP-160a.3)',
                disclosures: {
                    'environmental-management': '4.1 Environmental Management (EM-EP-160a.1)',
                    'hydrocarbon-spills': '4.2 Hydrocarbon Spills (EM-EP-160a.2)',
                    'reserves-protected-habitats': '4.3 Reserves Near Protected Areas (EM-EP-160a.3)'
                }
            },
            'security-human-rights': {
                name: '5. SECURITY, HUMAN RIGHTS & INDIGENOUS PEOPLES (EM-EP-210a.1, EM-EP-210a.2, EM-EP-210a.3)',
                disclosures: {
                    'reserves-conflict': '5.1 Reserves in Conflict Areas (EM-EP-210a.1)',
                    'reserves-indigenous': '5.2 Reserves Near Indigenous Lands (EM-EP-210a.2)',
                    'hr-indigenous-rights': '5.3 HR & Indigenous Rights (EM-EP-210a.3)'
                }
            },
            'community-relations': {
                name: '6. COMMUNITY RELATIONS (EM-EP-210b.1, EM-EP-210b.2)',
                disclosures: {
                    'community-rights': '6.1 Community Rights & Interests (EM-EP-210b.1)',
                    'non-technical-delays': '6.2 Non-Technical Delays (EM-EP-210b.2)'
                }
            },
            'workforce-health-safety': {
                name: '7. WORKFORCE HEALTH & SAFETY (EM-EP-320a.1, EM-EP-320a.2)',
                disclosures: {
                    'safety-performance': '7.1 Safety Performance Metrics (EM-EP-320a.1)',
                    'safety-culture': '7.2 Safety Culture & Management (EM-EP-320a.2)'
                }
            },
            'reserves-valuation': {
                name: '8. RESERVES VALUATION & CAPITAL EXPENDITURES (EM-EP-420a.1, EM-EP-420a.2, EM-EP-420a.3, EM-EP-420a.4)',
                disclosures: {
                    'reserves-price-carbon': '8.1 Price-Carbon Sensitivity (EM-EP-420a.1)',
                    'embedded-co2': '8.2 Embedded CO₂ in Reserves (EM-EP-420a.2)',
                    'renewable-energy': '8.3 Renewable Energy Investment (EM-EP-420a.3)',
                    'capex-strategy': '8.4 Capex Strategy & Climate (EM-EP-420a.4)'
                }
            },
            'business-ethics': {
                name: '9. BUSINESS ETHICS & TRANSPARENCY (EM-EP-510a.1, EM-EP-510a.2)',
                disclosures: {
                    'high-corruption-countries': '9.1 High-Corruption Countries (EM-EP-510a.1)',
                    'anti-corruption': '9.2 Anti-Corruption Systems (EM-EP-510a.2)'
                }
            },
            'legal-regulatory': {
                name: '10. LEGAL & REGULATORY ENVIRONMENT (EM-EP-530a.1)',
                disclosures: {
                    'policy-engagement': '10.1 Policy Engagement & Advocacy (EM-EP-530a.1)'
                }
            },
            'critical-incident-risk': {
                name: '11. CRITICAL INCIDENT RISK MANAGEMENT (EM-EP-540a.1, EM-EP-540a.2)',
                disclosures: {
                    'process-safety-event': '11.1 Process Safety Events (EM-EP-540a.1)',
                    'catastrophic-risk': '11.2 Catastrophic Risk Management (EM-EP-540a.2)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'production-volumes': {
                name: '12. PRODUCTION VOLUMES (EM-EP-000.A)',
                disclosures: {
                    'production-data': 'Production Volumes by Type (EM-EP-000.A)'
                }
            },
            'offshore-sites': {
                name: '13. OFFSHORE SITES (EM-EP-000.B)',
                disclosures: {
                    'offshore-count': 'Offshore Site Count (EM-EP-000.B)'
                }
            },
            'terrestrial-sites': {
                name: '14. TERRESTRIAL SITES (EM-EP-000.C)',
                disclosures: {
                    'terrestrial-count': 'Terrestrial Site Count (EM-EP-000.C)'
                }
            }
        }
    }
};

// Questions Database for Oil & Gas Exploration & Production
const sasbQuestionsDB = {
    'scope1-emissions': [
        {
            id: 'q1',
            code: 'EM-EP-110a.1',
            question: 'Report gross global Scope 1 GHG emissions (t CO₂-e).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'EM-EP-110a.1',
            question: 'Provide % of emissions that are methane (CH₄).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'EM-EP-110a.1',
            question: 'Provide % of Scope 1 emissions covered under emissions-limiting regulations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'EM-EP-110a.1',
            question: 'List the regulations and jurisdictions corresponding to the coverage.',
            type: 'text',
            answer: ''
        }
    ],
    'scope1-by-source': [
        {
            id: 'q5',
            code: 'EM-EP-110a.2',
            question: 'Report Scope 1 emissions (t CO₂-e) broken down into:\n• Flared hydrocarbons\n• Other combustion\n• Process emissions\n• Other vented emissions\n• Fugitive emissions',
            type: 'text',
            answer: ''
        }
    ],
    'strategy-targets': [
        {
            id: 'q6',
            code: 'EM-EP-110a.3',
            question: 'Describe your long-term and short-term plan/strategy to manage Scope 1 emissions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'EM-EP-110a.3',
            question: 'Provide your emissions reduction targets (type, baseline, target year, boundary).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q8',
            code: 'EM-EP-110a.3',
            question: 'Analyze performance vs. targets: progress achieved, drivers, variances.',
            type: 'text',
            answer: ''
        }
    ],
    'air-emissions': [
        {
            id: 'q9',
            code: 'EM-EP-120a.1',
            question: 'Report annual emissions (t) for:\n• NOₓ (excluding N₂O)\n• SOₓ\n• VOCs (volatile organic compounds)\n• PM₁₀ (particulate matter ≤10 µm)',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'EM-EP-120a.1',
            question: 'Describe measurement methods, emission sources, and control technologies.',
            type: 'text',
            answer: ''
        }
    ],
    'freshwater': [
        {
            id: 'q11',
            code: 'EM-EP-140a.1',
            question: 'Report total fresh water withdrawn (m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'EM-EP-140a.1',
            question: 'Report total fresh water consumed (m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q13',
            code: 'EM-EP-140a.1',
            question: 'Provide % of withdrawn and consumed water in High or Extremely High Baseline Water Stress regions.',
            type: 'text',
            answer: ''
        }
    ],
    'produced-water': [
        {
            id: 'q14',
            code: 'EM-EP-140a.2',
            question: 'Report volume of produced water and flowback generated (m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'EM-EP-140a.2',
            question: 'Provide % discharged, % injected, % recycled.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q16',
            code: 'EM-EP-140a.2',
            question: 'Report hydrocarbon content in discharged water (if applicable).',
            type: 'text',
            answer: ''
        }
    ],
    'fracturing-chemicals': [
        {
            id: 'q17',
            code: 'EM-EP-140a.3',
            question: 'Provide % of hydraulically fractured wells for which all fracturing fluid chemicals are publicly disclosed.',
            type: 'text',
            answer: ''
        }
    ],
    'water-quality': [
        {
            id: 'q18',
            code: 'EM-EP-140a.4',
            question: 'Provide % of hydraulic fracturing sites where ground or surface water quality has deteriorated compared to a baseline.',
            type: 'text',
            answer: ''
        }
    ],
    'environmental-management': [
        {
            id: 'q19',
            code: 'EM-EP-160a.1',
            question: 'Describe your environmental management policies and practices at active E&P sites.',
            type: 'text',
            answer: ''
        }
    ],
    'hydrocarbon-spills': [
        {
            id: 'q20',
            code: 'EM-EP-160a.2',
            question: 'Report:\n• Number of hydrocarbon spills\n• Aggregate volume spilled\n• Volume spilled in Arctic regions\n• Volume impacting shorelines with ESI 8–10 rankings\n• Volume recovered',
            type: 'text',
            answer: ''
        }
    ],
    'reserves-protected-habitats': [
        {
            id: 'q21',
            code: 'EM-EP-160a.3',
            question: 'Provide % of proved and probable reserves located in or near protected conservation areas or endangered species habitats.',
            type: 'text',
            answer: ''
        }
    ],
    'reserves-conflict': [
        {
            id: 'q22',
            code: 'EM-EP-210a.1',
            question: 'Provide % of proved and probable reserves in or near areas of conflict.',
            type: 'text',
            answer: ''
        }
    ],
    'reserves-indigenous': [
        {
            id: 'q23',
            code: 'EM-EP-210a.2',
            question: 'Provide % of proved and probable reserves in or near Indigenous lands.',
            type: 'text',
            answer: ''
        }
    ],
    'hr-indigenous-rights': [
        {
            id: 'q24',
            code: 'EM-EP-210a.3',
            question: 'Describe your due diligence and engagement processes regarding human rights, Indigenous rights, and operations in conflict-affected areas.',
            type: 'text',
            answer: ''
        }
    ],
    'community-rights': [
        {
            id: 'q25',
            code: 'EM-EP-210b.1',
            question: 'Describe processes for identifying, assessing, and managing risks/opportunities related to community rights and interests.',
            type: 'text',
            answer: ''
        }
    ],
    'non-technical-delays': [
        {
            id: 'q26',
            code: 'EM-EP-210b.2',
            question: 'Report number of non-technical delays (e.g., protests, permitting delays).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q27',
            code: 'EM-EP-210b.2',
            question: 'Report total duration of such delays (days).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q28',
            code: 'EM-EP-210b.2',
            question: 'Provide brief context for significant events.',
            type: 'text',
            answer: ''
        }
    ],
    'safety-performance': [
        {
            id: 'q29',
            code: 'EM-EP-320a.1',
            question: 'For (a) direct employees and (b) contractors, report: Total Recordable Incident Rate (TRIR)',
            type: 'text',
            answer: ''
        },
        {
            id: 'q30',
            code: 'EM-EP-320a.1',
            question: 'Fatality rate',
            type: 'text',
            answer: ''
        },
        {
            id: 'q31',
            code: 'EM-EP-320a.1',
            question: 'Near-miss frequency rate (NMFR)',
            type: 'text',
            answer: ''
        },
        {
            id: 'q32',
            code: 'EM-EP-320a.1',
            question: 'Average hours of health, safety, and emergency response training per worker.',
            type: 'text',
            answer: ''
        }
    ],
    'safety-culture': [
        {
            id: 'q33',
            code: 'EM-EP-320a.2',
            question: 'Describe the management systems used to foster a culture of safety throughout the E&P lifecycle.',
            type: 'text',
            answer: ''
        }
    ],
    'reserves-price-carbon': [
        {
            id: 'q34',
            code: 'EM-EP-420a.1',
            question: 'Discuss how hydrocarbon reserve levels are sensitive to future price scenarios including a price on carbon.',
            type: 'text',
            answer: ''
        }
    ],
    'embedded-co2': [
        {
            id: 'q35',
            code: 'EM-EP-420a.2',
            question: 'Estimate the CO₂ emissions embedded in proved hydrocarbon reserves (t CO₂-e).',
            type: 'text',
            answer: ''
        }
    ],
    'renewable-energy': [
        {
            id: 'q36',
            code: 'EM-EP-420a.3',
            question: 'Report amount invested in renewable energy (currency).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q37',
            code: 'EM-EP-420a.3',
            question: 'Report revenue generated from renewable energy sales (currency).',
            type: 'text',
            answer: ''
        }
    ],
    'capex-strategy': [
        {
            id: 'q38',
            code: 'EM-EP-420a.4',
            question: 'Describe how price trends, demand shifts, and climate regulation influence your capital expenditure strategies for E&P assets.',
            type: 'text',
            answer: ''
        }
    ],
    'high-corruption-countries': [
        {
            id: 'q39',
            code: 'EM-EP-510a.1',
            question: 'Provide % of proved and probable reserves in countries ranking in the bottom 20 of Transparency International\'s CPI.',
            type: 'text',
            answer: ''
        }
    ],
    'anti-corruption': [
        {
            id: 'q40',
            code: 'EM-EP-510a.2',
            question: 'Describe your system for preventing corruption and bribery across the value chain (policies, training, due diligence, governance).',
            type: 'text',
            answer: ''
        }
    ],
    'policy-engagement': [
        {
            id: 'q41',
            code: 'EM-EP-530a.1',
            question: 'Describe your corporate positions and engagement related to government regulations or policy proposals addressing environmental and social factors in the industry.',
            type: 'text',
            answer: ''
        }
    ],
    'process-safety-event': [
        {
            id: 'q42',
            code: 'EM-EP-540a.1',
            question: 'Report Process Safety Event (PSE) rates for Loss of Primary Containment (LOPC) of greater consequence (Tier 1).',
            type: 'text',
            answer: ''
        }
    ],
    'catastrophic-risk': [
        {
            id: 'q43',
            code: 'EM-EP-540a.2',
            question: 'Describe the management systems in place designed to identify and mitigate catastrophic and tail-end risks.',
            type: 'text',
            answer: ''
        }
    ],
    'production-data': [
        {
            id: 'q44',
            code: 'EM-EP-000.A',
            question: 'Report production volume for:\n• Oil (Mbbl/day)\n• Natural gas (MMscf/day)\n• Synthetic oil (if applicable)\n• Synthetic gas (if applicable)',
            type: 'text',
            answer: ''
        }
    ],
    'offshore-count': [
        {
            id: 'q45',
            code: 'EM-EP-000.B',
            question: 'Report number of offshore sites operated.',
            type: 'text',
            answer: ''
        }
    ],
    'terrestrial-count': [
        {
            id: 'q46',
            code: 'EM-EP-000.C',
            question: 'Report number of terrestrial sites operated',
            type: 'text',
            answer: ''
        }
    ]
};

// Generate HTML for SASB standards - Hierarchical structure like Toys & Sporting Goods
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
        
        // Show both disclosure topics and activity metrics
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
    
    console.log('HTML set successfully!');
    
    // Update welcome message with industry validation
    updateWelcomeMessage();
}

// Get category icon
function getCategoryIcon(categoryId) {
    const icons = {
        'disclosure-topics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(standardId) {
    const icons = {
        'greenhouse-gas-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'air-quality': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'biodiversity-impacts': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'security-human-rights': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'community-relations': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'reserves-valuation': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-ethics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'legal-regulatory': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'critical-incident-risk': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'production-volumes': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'offshore-sites': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'terrestrial-sites': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[standardId] || ''}</svg>`;
}

// Toggle section expansion
function toggleSection(sectionId) {
    const subs = document.getElementById(sectionId + '-subs');
    const expandIcon = document.querySelector(`[onclick="toggleSection('${sectionId}')"] .expand-icon svg`);
    
    if (subs) {
        if (subs.style.display === 'none' || subs.style.display === '') {
            subs.style.display = 'block';
            if (expandIcon) {
                expandIcon.style.transform = 'rotate(180deg)';
            }
        } else {
            subs.style.display = 'none';
            if (expandIcon) {
                expandIcon.style.transform = 'rotate(0deg)';
            }
        }
    }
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
        disclosure.addEventListener('click', function(e) {
            e.preventDefault();
            const disclosureId = this.getAttribute('data-disclosure') || this.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
            console.log('Disclosure clicked:', disclosureId);
            console.log('Element:', this);
            console.log('Data attribute:', this.getAttribute('data-disclosure'));
            console.log('Onclick attribute:', this.getAttribute('onclick'));
            
            if (disclosureId) {
                loadQuestions(disclosureId);
                
                // Remove active class from all disclosures
                document.querySelectorAll('.disclosure-type').forEach(d => d.classList.remove('active'));
                // Add active class to clicked disclosure
                this.classList.add('active');
            } else {
                console.error('No disclosure ID found for clicked element');
            }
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
    
    console.log('Questions found:', questions);
    console.log('Available keys in sasbQuestionsDB:', Object.keys(sasbQuestionsDB));
    
    if (!questions) {
        questionsContainer.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <h3>No Questions Found</h3>
                <p>No questions found for disclosure: <strong>${disclosureId}</strong></p>
                <p>Available disclosures: ${Object.keys(sasbQuestionsDB).join(', ')}</p>
            </div>
        `;
        return;
    }
    
    let html = `
        <div class="questions-header">
            <h2>${getDisclosureTitle(disclosureId)}</h2>
            <p>Please provide detailed responses to the following SASB-aligned questions for the Oil & Gas Exploration & Production sector.</p>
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

// Load all questions for a specific category
function loadCategoryQuestions(categoryId) {
    console.log('Loading questions for category:', categoryId);
    
    const questionsContainer = document.getElementById('sasb-questions-container');
    if (!questionsContainer) {
        console.error('Questions container not found');
        return;
    }
    
    const category = sasbStandardsData[categoryId];
    if (!category) {
        console.error('Category not found:', categoryId);
        return;
    }
    
    let questionsHTML = `
        <div class="questions-header">
            <h2>${category.name}</h2>
            <p>Complete all questions for this category. Your responses will be saved automatically.</p>
        </div>
    `;
    
    let questionNumber = 1;
    
    // Loop through all standards in the category
    Object.entries(category.standards).forEach(([standardId, standard]) => {
        questionsHTML += `
            <div class="standard-section">
                <h3 class="standard-title">${standard.name}</h3>
        `;
        
        // Loop through all disclosures in the standard
        Object.entries(standard.disclosures).forEach(([disclosureId, disclosureName]) => {
            const questions = sasbQuestionsDB[disclosureId];
            if (questions) {
                questions.forEach(question => {
                    questionsHTML += `
                        <div class="question-item">
                            <div class="question-header">
                                <div class="question-number">${questionNumber}</div>
                                <div class="question-code">${question.code}</div>
                            </div>
                            <p class="question-text">${question.question}</p>
                            <textarea class="question-textarea" 
                                data-question-id="${question.id}" 
                                placeholder="Enter your response here..."
                                onchange="saveAnswer('${question.id}', this.value)">${question.answer || ''}</textarea>
                            <div class="question-actions">
                                <button class="btn-edit" onclick="editQuestion('${question.id}')">Edit</button>
                                <button class="btn-not-relevant" onclick="markNotRelevant('${question.id}')">Not Relevant</button>
                            </div>
                        </div>
                    `;
                    questionNumber++;
                });
            }
        });
        
        questionsHTML += `</div>`;
    });
    
    // Add section actions at the bottom
    questionsHTML += `
        <div class="section-actions">
            <button class="btn-secondary" onclick="generateSASBHTML()">
                ← Back to Categories
            </button>
            <div>
                <button class="btn-primary" onclick="saveAllAnswers()">
                    💾 Save All Answers
                </button>
            </div>
        </div>
    `;
    
    questionsContainer.innerHTML = questionsHTML;
    
    // Load saved answers
    loadSavedAnswers();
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
        'scope1-emissions': 'Scope 1 Emissions Data (EM-EP-110a.1)',
        'scope1-by-source': 'Scope 1 Emissions by Source (EM-EP-110a.2)',
        'strategy-targets': 'Strategy, Targets & Performance (EM-EP-110a.3)',
        'air-emissions': 'Air Emissions Data (EM-EP-120a.1)',
        'freshwater': 'Freshwater Withdrawal & Consumption (EM-EP-140a.1)',
        'produced-water': 'Produced Water Management (EM-EP-140a.2)',
        'fracturing-chemicals': 'Fracturing Fluid Chemicals (EM-EP-140a.3)',
        'water-quality': 'Water Quality Degradation (EM-EP-140a.4)',
        'environmental-management': 'Environmental Management (EM-EP-160a.1)',
        'hydrocarbon-spills': 'Hydrocarbon Spills (EM-EP-160a.2)',
        'reserves-protected-habitats': 'Reserves Near Protected Areas (EM-EP-160a.3)',
        'reserves-conflict': 'Reserves in Conflict Areas (EM-EP-210a.1)',
        'reserves-indigenous': 'Reserves Near Indigenous Lands (EM-EP-210a.2)',
        'hr-indigenous-rights': 'HR & Indigenous Rights (EM-EP-210a.3)',
        'community-rights': 'Community Rights & Interests (EM-EP-210b.1)',
        'non-technical-delays': 'Non-Technical Delays (EM-EP-210b.2)',
        'safety-performance': 'Safety Performance Metrics (EM-EP-320a.1)',
        'safety-culture': 'Safety Culture & Management (EM-EP-320a.2)',
        'reserves-price-carbon': 'Price-Carbon Sensitivity (EM-EP-420a.1)',
        'embedded-co2': 'Embedded CO₂ in Reserves (EM-EP-420a.2)',
        'renewable-energy': 'Renewable Energy Investment (EM-EP-420a.3)',
        'capex-strategy': 'Capex Strategy & Climate (EM-EP-420a.4)',
        'high-corruption-countries': 'High-Corruption Countries (EM-EP-510a.1)',
        'anti-corruption': 'Anti-Corruption Systems (EM-EP-510a.2)',
        'policy-engagement': 'Policy Engagement & Advocacy (EM-EP-530a.1)',
        'process-safety-event': 'Process Safety Events (EM-EP-540a.1)',
        'catastrophic-risk': 'Catastrophic Risk Management (EM-EP-540a.2)',
        'production-data': 'Production Volumes by Type (EM-EP-000.A)',
        'offshore-count': 'Offshore Site Count (EM-EP-000.B)',
        'terrestrial-count': 'Terrestrial Site Count (EM-EP-000.C)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Oil & Gas Exploration & Production sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbOilGasExplorationProductionAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbOilGasExplorationProductionAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAllAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbOilGasExplorationProductionAnswers', JSON.stringify(answers));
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

// Debug function to test question loading
function testLoadQuestions() {
    console.log('Testing question loading...');
    console.log('Available questions:', Object.keys(sasbQuestionsDB));
    
    // Test loading the first disclosure
    const firstDisclosure = Object.keys(sasbQuestionsDB)[0];
    console.log('Testing with disclosure:', firstDisclosure);
    loadQuestions(firstDisclosure);
}

// Make test function available globally
window.testLoadQuestions = testLoadQuestions;
