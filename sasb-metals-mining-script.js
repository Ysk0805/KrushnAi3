// SASB Metals & Mining Questionnaire Script
// This file handles only SASB standards and questions for Metals & Mining sector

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
        if (industryData.industryName !== 'Metals & Mining') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Metals & Mining" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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
    console.log('Initializing SASB Metals & Mining Questionnaire...');
    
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

// SASB Standards Data Structure for Metals & Mining
const sasbStandardsData = {
    'greenhouse-gas-emissions': {
        name: 'Greenhouse Gas Emissions',
        standards: {
            'scope1-emissions': {
                name: 'EM-MM-110a.1 — Scope 1 emissions & coverage by emissions-limiting regulations',
                disclosures: {
                    'scope1-data': 'Scope 1 Emissions Data (EM-MM-110a.1)'
                }
            },
            'emissions-strategy': {
                name: 'EM-MM-110a.2 — Strategy, targets, and performance on Scope 1',
                disclosures: {
                    'strategy-analysis': 'Emissions Strategy & Analysis (EM-MM-110a.2)'
                }
            }
        }
    },
    'air-quality': {
        name: 'Air Quality',
        standards: {
            'air-emissions': {
                name: 'EM-MM-120a.1 — Air emissions by pollutant (metric tons)',
                disclosures: {
                    'air-emissions-data': 'Air Emissions Data (EM-MM-120a.1)'
                }
            }
        }
    },
    'energy-management': {
        name: 'Energy Management',
        standards: {
            'energy-use': {
                name: 'EM-MM-130a.1 — Energy use and sourcing',
                disclosures: {
                    'energy-data': 'Energy Use & Sourcing Data (EM-MM-130a.1)'
                }
            }
        }
    },
    'water-management': {
        name: 'Water Management',
        standards: {
            'freshwater-withdrawal': {
                name: 'EM-MM-140a.1 — Freshwater withdrawal & consumption; water-stress split',
                disclosures: {
                    'freshwater-data': 'Freshwater Withdrawal & Consumption (EM-MM-140a.1)'
                }
            },
            'water-quality': {
                name: 'EM-MM-140a.2 — Water quality non-compliance incidents',
                disclosures: {
                    'water-quality-data': 'Water Quality Non-Compliance (EM-MM-140a.2)'
                }
            }
        }
    },
    'waste-hazardous-materials': {
        name: 'Waste & Hazardous Materials Management',
        standards: {
            'non-mineral-waste': {
                name: 'EM-MM-150a.4 — Total non-mineral waste generated (t)',
                disclosures: {
                    'non-mineral-waste-data': 'Non-Mineral Waste Data (EM-MM-150a.4)'
                }
            },
            'tailings-produced': {
                name: 'EM-MM-150a.5 — Total tailings produced (t)',
                disclosures: {
                    'tailings-data': 'Tailings Production Data (EM-MM-150a.5)'
                }
            },
            'waste-rock': {
                name: 'EM-MM-150a.6 — Total waste rock generated (t)',
                disclosures: {
                    'waste-rock-data': 'Waste Rock Data (EM-MM-150a.6)'
                }
            },
            'hazardous-waste': {
                name: 'EM-MM-150a.7 — Total hazardous waste generated (t)',
                disclosures: {
                    'hazardous-waste-data': 'Hazardous Waste Data (EM-MM-150a.7)'
                }
            },
            'hazardous-waste-recycled': {
                name: 'EM-MM-150a.8 — Total hazardous waste recycled (t)',
                disclosures: {
                    'hazardous-waste-recycled-data': 'Hazardous Waste Recycled Data (EM-MM-150a.8)'
                }
            },
            'significant-incidents': {
                name: 'EM-MM-150a.9 — Significant incidents (hazardous materials & waste management)',
                disclosures: {
                    'incidents-data': 'Significant Incidents Data (EM-MM-150a.9)'
                }
            },
            'policies-procedures': {
                name: 'EM-MM-150a.10 — Policies & procedures (active and inactive operations)',
                disclosures: {
                    'policies-data': 'Policies & Procedures Data (EM-MM-150a.10)'
                }
            }
        }
    },
    'biodiversity-impacts': {
        name: 'Biodiversity Impacts',
        standards: {
            'environmental-management': {
                name: 'EM-MM-160a.1 — Environmental management at active sites',
                disclosures: {
                    'environmental-management-data': 'Environmental Management Data (EM-MM-160a.1)'
                }
            },
            'acid-rock-drainage': {
                name: 'EM-MM-160a.2 — Acid rock drainage (ARD) status by site',
                disclosures: {
                    'ard-data': 'Acid Rock Drainage Data (EM-MM-160a.2)'
                }
            },
            'reserves-protected-areas': {
                name: 'EM-MM-160a.3 — Reserves near protected/conservation or endangered species areas',
                disclosures: {
                    'reserves-protected-data': 'Reserves Near Protected Areas (EM-MM-160a.3)'
                }
            }
        }
    },
    'security-human-rights': {
        name: 'Security, Human Rights & Rights of Indigenous Peoples',
        standards: {
            'reserves-conflict': {
                name: 'EM-MM-210a.1 — Reserves in/near areas of conflict',
                disclosures: {
                    'reserves-conflict-data': 'Reserves in Conflict Areas (EM-MM-210a.1)'
                }
            },
            'reserves-indigenous': {
                name: 'EM-MM-210a.2 — Reserves in/near Indigenous lands',
                disclosures: {
                    'reserves-indigenous-data': 'Reserves Near Indigenous Lands (EM-MM-210a.2)'
                }
            },
            'human-rights-due-diligence': {
                name: 'EM-MM-210a.3 — Human rights/Indigenous rights due diligence',
                disclosures: {
                    'human-rights-data': 'Human Rights Due Diligence (EM-MM-210a.3)'
                }
            }
        }
    },
    'community-relations': {
        name: 'Community Relations',
        standards: {
            'community-rights': {
                name: 'EM-MM-210b.1 — Managing community rights & interests',
                disclosures: {
                    'community-rights-data': 'Community Rights Management (EM-MM-210b.1)'
                }
            },
            'non-technical-delays': {
                name: 'EM-MM-210b.2 — Non-technical delays',
                disclosures: {
                    'non-technical-delays-data': 'Non-Technical Delays Data (EM-MM-210b.2)'
                }
            }
        }
    },
    'labor-relations': {
        name: 'Labor Relations',
        standards: {
            'collective-bargaining': {
                name: 'EM-MM-310a.1 — Collective bargaining coverage',
                disclosures: {
                    'collective-bargaining-data': 'Collective Bargaining Data (EM-MM-310a.1)'
                }
            },
            'strikes-lockouts': {
                name: 'EM-MM-310a.2 — Strikes and lockouts',
                disclosures: {
                    'strikes-lockouts-data': 'Strikes & Lockouts Data (EM-MM-310a.2)'
                }
            }
        }
    },
    'workforce-health-safety': {
        name: 'Workforce Health & Safety',
        standards: {
            'safety-rates': {
                name: 'EM-MM-320a.1 — Safety rates & training',
                disclosures: {
                    'safety-rates-data': 'Safety Rates & Training Data (EM-MM-320a.1)'
                }
            }
        }
    },
    'business-ethics-transparency': {
        name: 'Business Ethics & Transparency',
        standards: {
            'anti-corruption': {
                name: 'EM-MM-510a.1 — Anti-corruption management system',
                disclosures: {
                    'anti-corruption-data': 'Anti-Corruption Management (EM-MM-510a.1)'
                }
            },
            'high-risk-corruption': {
                name: 'EM-MM-510a.2 — Production in high-risk corruption countries',
                disclosures: {
                    'high-risk-corruption-data': 'High-Risk Corruption Countries (EM-MM-510a.2)'
                }
            }
        }
    },
    'tailings-storage-facilities': {
        name: 'Tailings Storage Facilities Management',
        standards: {
            'tsf-inventory': {
                name: 'EM-MM-540a.1 — Tailings storage facility (TSF) inventory table',
                disclosures: {
                    'tsf-inventory-data': 'TSF Inventory Table (EM-MM-540a.1)'
                }
            },
            'tailings-systems': {
                name: 'EM-MM-540a.2 — Tailings systems & governance',
                disclosures: {
                    'tailings-systems-data': 'Tailings Systems & Governance (EM-MM-540a.2)'
                }
            },
            'emergency-preparedness': {
                name: 'EM-MM-540a.3 — Emergency preparedness & response (TSFs)',
                disclosures: {
                    'emergency-preparedness-data': 'Emergency Preparedness & Response (EM-MM-540a.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'production-output': {
                name: 'EM-MM-000.A — Production by output class',
                disclosures: {
                    'production-output-data': 'Production by Output Class (EM-MM-000.A)'
                }
            },
            'workforce-size': {
                name: 'EM-MM-000.B — Workforce size and contractor share',
                disclosures: {
                    'workforce-size-data': 'Workforce Size & Contractor Share (EM-MM-000.B)'
                }
            }
        }
    }
};

// Questions Database for Metals & Mining
const sasbQuestionsDB = {
    'scope1-data': [
        {
            id: 'q1',
            code: 'EM-MM-110a.1',
            question: 'Report gross global Scope 1 GHG emissions for the reporting year (metric tons CO₂e).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'EM-MM-110a.1',
            question: 'Provide the calculation methodology, GWP set used, and any estimation methods.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'EM-MM-110a.1',
            question: 'Report the percentage of Scope 1 emissions covered under emissions-limiting regulations (%).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'EM-MM-110a.1',
            question: 'List jurisdictions/regimes, scopes, and basis for coverage calculation.',
            type: 'text',
            answer: ''
        }
    ],
    'strategy-analysis': [
        {
            id: 'q5',
            code: 'EM-MM-110a.2',
            question: 'Describe short- and long-term strategies/plans to manage or reduce Scope 1 emissions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q6',
            code: 'EM-MM-110a.2',
            question: 'Provide emissions reduction targets (type, baseline year, target year, boundary).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'EM-MM-110a.2',
            question: 'Report performance versus targets this year (absolute/percent change, key actions, variances).',
            type: 'text',
            answer: ''
        }
    ],
    'air-emissions-data': [
        {
            id: 'q8',
            code: 'EM-MM-120a.1',
            question: 'Provide total annual emissions of: CO, NOx (excluding N₂O), SOx, PM10, Mercury (Hg), Lead (Pb), and VOCs.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q9',
            code: 'EM-MM-120a.1',
            question: 'Describe methods (continuous/periodic monitoring, factors), major sources, and controls installed.',
            type: 'text',
            answer: ''
        }
    ],
    'energy-data': [
        {
            id: 'q10',
            code: 'EM-MM-130a.1',
            question: 'Report total energy consumed (GJ).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q11',
            code: 'EM-MM-130a.1',
            question: 'Provide percentage grid electricity (% of total energy).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'EM-MM-130a.1',
            question: 'Provide percentage renewable (% of total energy, including renewable grid share that meets SASB criteria).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q13',
            code: 'EM-MM-130a.1',
            question: 'Note any exclusions and accounting approach (market/location-based).',
            type: 'text',
            answer: ''
        }
    ],
    'freshwater-data': [
        {
            id: 'q14',
            code: 'EM-MM-140a.1',
            question: 'Report total fresh water withdrawn (m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'EM-MM-140a.1',
            question: 'Report total fresh water consumed (m³).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q16',
            code: 'EM-MM-140a.1',
            question: 'Provide percentage of each occurring in High or Extremely High Baseline Water Stress regions (%).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q17',
            code: 'EM-MM-140a.1',
            question: 'Describe method, tools, and site classification approach.',
            type: 'text',
            answer: ''
        }
    ],
    'water-quality-data': [
        {
            id: 'q18',
            code: 'EM-MM-140a.2',
            question: 'Report number of incidents of non-compliance with water quality permits/standards/regulations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q19',
            code: 'EM-MM-140a.2',
            question: 'Describe nature, severity, fines/penalties, and corrective actions.',
            type: 'text',
            answer: ''
        }
    ],
    'non-mineral-waste-data': [
        {
            id: 'q20',
            code: 'EM-MM-150a.4',
            question: 'Report Total non-mineral waste generated (t)',
            type: 'text',
            answer: ''
        }
    ],
    'tailings-data': [
        {
            id: 'q21',
            code: 'EM-MM-150a.5',
            question: 'Report Total tailings produced (t)',
            type: 'text',
            answer: ''
        }
    ],
    'waste-rock-data': [
        {
            id: 'q22',
            code: 'EM-MM-150a.6',
            question: 'Report Total waste rock generated (t)',
            type: 'text',
            answer: ''
        }
    ],
    'hazardous-waste-data': [
        {
            id: 'q23',
            code: 'EM-MM-150a.7',
            question: 'Report Total hazardous waste generated (t)',
            type: 'text',
            answer: ''
        }
    ],
    'hazardous-waste-recycled-data': [
        {
            id: 'q24',
            code: 'EM-MM-150a.8',
            question: 'Report Total hazardous waste recycled (t)',
            type: 'text',
            answer: ''
        }
    ],
    'incidents-data': [
        {
            id: 'q25',
            code: 'EM-MM-150a.9',
            question: 'Report number of significant incidents during the year.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q26',
            code: 'EM-MM-150a.9',
            question: 'For each incident, summarize date, site, material(s), impact, and remedial action.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q27',
            code: 'EM-MM-150a.9',
            question: 'Provide organization\'s criteria for "significant."',
            type: 'text',
            answer: ''
        }
    ],
    'policies-data': [
        {
            id: 'q28',
            code: 'EM-MM-150a.10',
            question: 'Describe waste & hazardous materials management policies/procedures, covering both active and inactive sites.',
            type: 'text',
            answer: ''
        }
    ],
    'environmental-management-data': [
        {
            id: 'q29',
            code: 'EM-MM-160a.1',
            question: 'Describe environmental management policies and practices at active sites.',
            type: 'text',
            answer: ''
        }
    ],
    'ard-data': [
        {
            id: 'q30',
            code: 'EM-MM-160a.2',
            question: 'Provide percentage of mine sites where ARD is predicted to occur.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q31',
            code: 'EM-MM-160a.2',
            question: 'Provide percentage of sites actively mitigated.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q32',
            code: 'EM-MM-160a.2',
            question: 'Provide percentage under treatment or remediation.',
            type: 'text',
            answer: ''
        }
    ],
    'reserves-protected-data': [
        {
            id: 'q33',
            code: 'EM-MM-160a.3',
            question: 'Report percentage of proved reserves in or near such areas.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q34',
            code: 'EM-MM-160a.3',
            question: 'Report percentage of probable reserves in or near such areas.',
            type: 'text',
            answer: ''
        }
    ],
    'reserves-conflict-data': [
        {
            id: 'q35',
            code: 'EM-MM-210a.1',
            question: 'Report percentage of proved reserves in or near areas of conflict.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q36',
            code: 'EM-MM-210a.1',
            question: 'Report percentage of probable reserves in or near areas of conflict.',
            type: 'text',
            answer: ''
        }
    ],
    'reserves-indigenous-data': [
        {
            id: 'q37',
            code: 'EM-MM-210a.2',
            question: 'Report percentage of proved reserves in or near Indigenous lands.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q38',
            code: 'EM-MM-210a.2',
            question: 'Report percentage of probable reserves in or near Indigenous lands.',
            type: 'text',
            answer: ''
        }
    ],
    'human-rights-data': [
        {
            id: 'q39',
            code: 'EM-MM-210a.3',
            question: 'Describe engagement and due diligence processes related to human rights and Indigenous rights.',
            type: 'text',
            answer: ''
        }
    ],
    'community-rights-data': [
        {
            id: 'q40',
            code: 'EM-MM-210b.1',
            question: 'Describe the process to identify, assess, and manage risks/opportunities related to community rights and interests.',
            type: 'text',
            answer: ''
        }
    ],
    'non-technical-delays-data': [
        {
            id: 'q41',
            code: 'EM-MM-210b.2',
            question: 'Report the number of non-technical delays during the year.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q42',
            code: 'EM-MM-210b.2',
            question: 'Report the total duration of these delays (days).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q43',
            code: 'EM-MM-210b.2',
            question: 'Provide brief context for material events.',
            type: 'text',
            answer: ''
        }
    ],
    'collective-bargaining-data': [
        {
            id: 'q44',
            code: 'EM-MM-310a.1',
            question: 'Report percentage of active workforce covered by collective bargaining agreements (U.S. and foreign separately).',
            type: 'text',
            answer: ''
        }
    ],
    'strikes-lockouts-data': [
        {
            id: 'q45',
            code: 'EM-MM-310a.2',
            question: 'Report number of strikes and lockouts during the year.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q46',
            code: 'EM-MM-310a.2',
            question: 'Report total duration (days).',
            type: 'text',
            answer: ''
        }
    ],
    'safety-rates-data': [
        {
            id: 'q47',
            code: 'EM-MM-320a.1',
            question: 'For full-time employees and contract employees: Report MSHA all-incidence rate.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q48',
            code: 'EM-MM-320a.1',
            question: 'Report fatality rate.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q49',
            code: 'EM-MM-320a.1',
            question: 'Report near-miss frequency rate (NMFR).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q50',
            code: 'EM-MM-320a.1',
            question: 'Report average hours of health, safety, and emergency response training per worker.',
            type: 'text',
            answer: ''
        }
    ],
    'anti-corruption-data': [
        {
            id: 'q51',
            code: 'EM-MM-510a.1',
            question: 'Describe the management system for preventing corruption and bribery across the value chain.',
            type: 'text',
            answer: ''
        }
    ],
    'high-risk-corruption-data': [
        {
            id: 'q52',
            code: 'EM-MM-510a.2',
            question: 'Report percentage of production in countries ranked in the bottom 20 of Transparency International\'s CPI.',
            type: 'text',
            answer: ''
        }
    ],
    'tsf-inventory-data': [
        {
            id: 'q53',
            code: 'EM-MM-540a.1',
            question: 'Provide a table with: facility name, location, ownership status, operational status, construction method, max permitted storage capacity, current amount of tailings stored, consequence classification, date of most recent independent technical review, material findings, mitigation measures, site-specific EPRP.',
            type: 'text',
            answer: ''
        }
    ],
    'tailings-systems-data': [
        {
            id: 'q54',
            code: 'EM-MM-540a.2',
            question: 'Summarize tailings management systems and governance.',
            type: 'text',
            answer: ''
        }
    ],
    'emergency-preparedness-data': [
        {
            id: 'q55',
            code: 'EM-MM-540a.3',
            question: 'Describe the approach to emergency preparedness and response plans for TSFs.',
            type: 'text',
            answer: ''
        }
    ],
    'production-output-data': [
        {
            id: 'q56',
            code: 'EM-MM-000.A',
            question: 'Report production of metal ores (t).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q57',
            code: 'EM-MM-000.A',
            question: 'Report production of finished metal products (t).',
            type: 'text',
            answer: ''
        }
    ],
    'workforce-size-data': [
        {
            id: 'q58',
            code: 'EM-MM-000.B',
            question: 'Report total number of employees.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q59',
            code: 'EM-MM-000.B',
            question: 'Report percentage of contractors.',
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
        'waste-hazardous-materials': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>',
        'biodiversity-impacts': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'security-human-rights': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'community-relations': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labor-relations': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-ethics-transparency': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'tailings-storage-facilities': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
        'waste-hazardous-materials': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'biodiversity-impacts': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'security-human-rights': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'community-relations': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'labor-relations': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'business-ethics-transparency': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'tailings-storage-facilities': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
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
            <p>Please provide detailed responses to the following SASB-aligned questions for the Metals & Mining sector.</p>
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
        'scope1-data': 'Scope 1 Emissions Data (EM-MM-110a.1)',
        'strategy-analysis': 'Emissions Strategy & Analysis (EM-MM-110a.2)',
        'air-emissions-data': 'Air Emissions Data (EM-MM-120a.1)',
        'energy-data': 'Energy Use & Sourcing Data (EM-MM-130a.1)',
        'freshwater-data': 'Freshwater Withdrawal & Consumption (EM-MM-140a.1)',
        'water-quality-data': 'Water Quality Non-Compliance (EM-MM-140a.2)',
        'non-mineral-waste-data': 'Non-Mineral Waste Data (EM-MM-150a.4)',
        'tailings-data': 'Tailings Production Data (EM-MM-150a.5)',
        'waste-rock-data': 'Waste Rock Data (EM-MM-150a.6)',
        'hazardous-waste-data': 'Hazardous Waste Data (EM-MM-150a.7)',
        'hazardous-waste-recycled-data': 'Hazardous Waste Recycled Data (EM-MM-150a.8)',
        'incidents-data': 'Significant Incidents Data (EM-MM-150a.9)',
        'policies-data': 'Policies & Procedures Data (EM-MM-150a.10)',
        'environmental-management-data': 'Environmental Management Data (EM-MM-160a.1)',
        'ard-data': 'Acid Rock Drainage Data (EM-MM-160a.2)',
        'reserves-protected-data': 'Reserves Near Protected Areas (EM-MM-160a.3)',
        'reserves-conflict-data': 'Reserves in Conflict Areas (EM-MM-210a.1)',
        'reserves-indigenous-data': 'Reserves Near Indigenous Lands (EM-MM-210a.2)',
        'human-rights-data': 'Human Rights Due Diligence (EM-MM-210a.3)',
        'community-rights-data': 'Community Rights Management (EM-MM-210b.1)',
        'non-technical-delays-data': 'Non-Technical Delays Data (EM-MM-210b.2)',
        'collective-bargaining-data': 'Collective Bargaining Data (EM-MM-310a.1)',
        'strikes-lockouts-data': 'Strikes & Lockouts Data (EM-MM-310a.2)',
        'safety-rates-data': 'Safety Rates & Training Data (EM-MM-320a.1)',
        'anti-corruption-data': 'Anti-Corruption Management (EM-MM-510a.1)',
        'high-risk-corruption-data': 'High-Risk Corruption Countries (EM-MM-510a.2)',
        'tsf-inventory-data': 'TSF Inventory Table (EM-MM-540a.1)',
        'tailings-systems-data': 'Tailings Systems & Governance (EM-MM-540a.2)',
        'emergency-preparedness-data': 'Emergency Preparedness & Response (EM-MM-540a.3)',
        'production-output-data': 'Production by Output Class (EM-MM-000.A)',
        'workforce-size-data': 'Workforce Size & Contractor Share (EM-MM-000.B)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Metals & Mining sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
        </div>
    `;
    
    updateWelcomeMessage();
}

// Save answer to localStorage
function saveAnswer(questionId, answer) {
    const answers = JSON.parse(localStorage.getItem('sasbMetalsMiningAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbMetalsMiningAnswers', JSON.stringify(answers));
}

// Save all answers
function saveAnswers() {
    const answers = {};
    document.querySelectorAll('.question-textarea').forEach(textarea => {
        const questionId = textarea.getAttribute('data-question-id');
        answers[questionId] = textarea.value;
    });
    
    localStorage.setItem('sasbMetalsMiningAnswers', JSON.stringify(answers));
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
