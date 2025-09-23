// SASB Oil & Gas – Refining & Marketing Questionnaire Script

// Validate user selection
function validateUserSelection() {
    const selectedFramework = localStorage.getItem('selectedFramework');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    console.log('Validation check:', { selectedFramework, selectedSasbCategory, selectedSasbIndustry });
    
    // Temporarily bypass validation to test questionnaire
    console.log('Bypassing validation for testing...');
    return true;
    
    if (selectedFramework !== 'sasb' || selectedSasbCategory !== 'extractives-minerals' || selectedSasbIndustry !== 'Oil & Gas – Refining & Marketing') {
        console.log('Validation failed, redirecting...');
        window.location.href = 'data-upload.html';
        return false;
    }
    
    return true;
}

// SASB Standards Data Structure
const sasbStandardsData = {
    'disclosure-topics': {
        name: 'Disclosure Topics and Metrics',
        standards: {
            'ghg-emissions': {
                name: 'GHG EMISSIONS',
                disclosures: {
                    'EM-RM-110a.1': 'Gross Global Scope 1 Emissions (EM-RM-110a.1)',
                    'EM-RM-110a.2': 'Strategy/Plan to Manage Scope 1 Emissions (EM-RM-110a.2)'
                }
            },
            'air-quality': {
                name: 'AIR QUALITY',
                disclosures: {
                    'EM-RM-120a.1': 'Air Emissions by Pollutant (EM-RM-120a.1)',
                    'EM-RM-120a.2': 'Refineries in Dense Population Areas (EM-RM-120a.2)'
                }
            },
            'water-management': {
                name: 'WATER MANAGEMENT',
                disclosures: {
                    'EM-RM-140a.1': 'Fresh Water Withdrawn & Recycled (EM-RM-140a.1)',
                    'EM-RM-140a.2': 'Water Quality Non-Compliance Incidents (EM-RM-140a.2)'
                }
            },
            'hazardous-materials': {
                name: 'HAZARDOUS MATERIALS MANAGEMENT',
                disclosures: {
                    'EM-RM-150a.1': 'Hazardous Waste Generated & Recycled (EM-RM-150a.1)',
                    'EM-RM-150a.2': 'Underground Storage Tanks (EM-RM-150a.2)'
                }
            },
            'workforce-health-safety': {
                name: 'WORKFORCE HEALTH & SAFETY',
                disclosures: {
                    'EM-RM-320a.1': 'Safety Performance Rates (EM-RM-320a.1)',
                    'EM-RM-320a.2': 'Safety Management Systems (EM-RM-320a.2)'
                }
            },
            'product-specifications': {
                name: 'PRODUCT SPECIFICATIONS & CLEAN FUEL BLENDS',
                disclosures: {
                    'EM-RM-410a.1': 'Renewable Volume Obligation (EM-RM-410a.1)',
                    'EM-RM-410a.2': 'Advanced Biofuels Market Share (EM-RM-410a.2)',
                    'EM-RM-410a.3': 'Renewable Fuels for Blending (EM-RM-410a.3)'
                }
            },
            'pricing-integrity': {
                name: 'PRICING INTEGRITY & TRANSPARENCY',
                disclosures: {
                    'EM-RM-520a.1': 'Legal Losses from Price-Fixing (EM-RM-520a.1)'
                }
            },
            'legal-regulatory': {
                name: 'MANAGEMENT OF THE LEGAL & REGULATORY ENVIRONMENT',
                disclosures: {
                    'EM-RM-530a.1': 'Corporate Positions on Regulations (EM-RM-530a.1)'
                }
            },
            'critical-incident-risk': {
                name: 'CRITICAL INCIDENT RISK MANAGEMENT',
                disclosures: {
                    'EM-RM-540a.1': 'Process Safety Event Rates (EM-RM-540a.1)',
                    'EM-RM-540a.2': 'Challenges to Safety Systems (EM-RM-540a.2)',
                    'EM-RM-540a.3': 'Operating Discipline & Management (EM-RM-540a.3)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics',
        standards: {
            'refining-throughput': {
                name: 'REFINING THROUGHPUT',
                disclosures: {
                    'EM-RM-000.A': 'Refining Throughput of Crude Oil (EM-RM-000.A)'
                }
            },
            'refining-capacity': {
                name: 'REFINING CAPACITY',
                disclosures: {
                    'EM-RM-000.B': 'Refining Operating Capacity (EM-RM-000.B)'
                }
            }
        }
    }
};

// SASB Questions Database
const sasbQuestionsDB = {
    'EM-RM-110a.1': [
        {
            id: 'EM-RM-110a.1-1',
            code: 'EM-RM-110a.1',
            question: 'State total gross global Scope 1 GHG emissions (metric tons CO₂e).',
            type: 'text'
        },
        {
            id: 'EM-RM-110a.1-2',
            code: 'EM-RM-110a.1',
            question: 'Specify the percentage (%) of Scope 1 emissions covered under emissions-limiting regulations.',
            type: 'text'
        },
        {
            id: 'EM-RM-110a.1-3',
            code: 'EM-RM-110a.1',
            question: 'Describe the organizational and operational boundary used (equity vs. operational control; assets included/excluded) and the primary calculation methods used.',
            type: 'text'
        }
    ],
    'EM-RM-110a.2': [
        {
            id: 'EM-RM-110a.2-1',
            code: 'EM-RM-110a.2',
            question: 'Describe short- and long-term strategies or plans to manage Scope 1 emissions (key initiatives, technologies, operational changes).',
            type: 'text'
        },
        {
            id: 'EM-RM-110a.2-2',
            code: 'EM-RM-110a.2',
            question: 'Disclose any Scope 1 emissions reduction targets (baseline year, target year, absolute or intensity basis).',
            type: 'text'
        },
        {
            id: 'EM-RM-110a.2-3',
            code: 'EM-RM-110a.2',
            question: 'Report performance against the targets for the current year and progress since baseline (quantify reductions and variance vs. target).',
            type: 'text'
        },
        {
            id: 'EM-RM-110a.2-4',
            code: 'EM-RM-110a.2',
            question: 'Identify relevant regulations/market mechanisms (e.g., ETS, carbon taxes) and how they inform strategy.',
            type: 'text'
        }
    ],
    'EM-RM-120a.1': [
        {
            id: 'EM-RM-120a.1-1',
            code: 'EM-RM-120a.1',
            question: 'Report total emissions (metric tons) for: NOx (excl. N₂O), SOx, VOCs, PM₁₀, and H₂S.',
            type: 'text'
        },
        {
            id: 'EM-RM-120a.1-2',
            code: 'EM-RM-120a.1',
            question: 'Provide the method(s) used (continuous emissions monitoring, stack testing, calculation).',
            type: 'text'
        },
        {
            id: 'EM-RM-120a.1-3',
            code: 'EM-RM-120a.1',
            question: 'Optionally, provide facility-level totals and major sources for each pollutant.',
            type: 'text'
        }
    ],
    'EM-RM-120a.2': [
        {
            id: 'EM-RM-120a.2-1',
            code: 'EM-RM-120a.2',
            question: 'State the number of refineries located in or near areas of dense population (per SASB definition).',
            type: 'text'
        },
        {
            id: 'EM-RM-120a.2-2',
            code: 'EM-RM-120a.2',
            question: 'List the facilities counted (name, location) and the basis used to classify "dense population."',
            type: 'text'
        }
    ],
    'EM-RM-140a.1': [
        {
            id: 'EM-RM-140a.1-1',
            code: 'EM-RM-140a.1',
            question: 'Report total fresh water withdrawn (thousand m³).',
            type: 'text'
        },
        {
            id: 'EM-RM-140a.1-2',
            code: 'EM-RM-140a.1',
            question: 'Report percentage (%) of water recycled.',
            type: 'text'
        },
        {
            id: 'EM-RM-140a.1-3',
            code: 'EM-RM-140a.1',
            question: 'Report percentage (%) of water withdrawn in regions with High or Extremely High Baseline Water Stress.',
            type: 'text'
        },
        {
            id: 'EM-RM-140a.1-4',
            code: 'EM-RM-140a.1',
            question: 'Identify primary water sources and tools used to determine water-stress classification.',
            type: 'text'
        }
    ],
    'EM-RM-140a.2': [
        {
            id: 'EM-RM-140a.2-1',
            code: 'EM-RM-140a.2',
            question: 'Provide the number of incidents of non-compliance (administrative and judicial) associated with water quality for the reporting year.',
            type: 'text'
        },
        {
            id: 'EM-RM-140a.2-2',
            code: 'EM-RM-140a.2',
            question: 'Break down by type (e.g., notices of violation, penalties) and provide total monetary penalties, if applicable.',
            type: 'text'
        },
        {
            id: 'EM-RM-140a.2-3',
            code: 'EM-RM-140a.2',
            question: 'Briefly describe corrective actions for material incidents.',
            type: 'text'
        }
    ],
    'EM-RM-150a.1': [
        {
            id: 'EM-RM-150a.1-1',
            code: 'EM-RM-150a.1',
            question: 'Report total hazardous waste generated (metric tons).',
            type: 'text'
        },
        {
            id: 'EM-RM-150a.1-2',
            code: 'EM-RM-150a.1',
            question: 'Report percentage (%) of hazardous waste recycled.',
            type: 'text'
        },
        {
            id: 'EM-RM-150a.1-3',
            code: 'EM-RM-150a.1',
            question: 'Describe primary treatment/disposal methods for non-recycled hazardous waste.',
            type: 'text'
        }
    ],
    'EM-RM-150a.2': [
        {
            id: 'EM-RM-150a.2-1',
            code: 'EM-RM-150a.2',
            question: 'State the total number of USTs owned/operated at year-end.',
            type: 'text'
        },
        {
            id: 'EM-RM-150a.2-2',
            code: 'EM-RM-150a.2',
            question: 'Report the number of UST releases requiring cleanup during the year.',
            type: 'text'
        },
        {
            id: 'EM-RM-150a.2-3',
            code: 'EM-RM-150a.2',
            question: 'Report the percentage (%) of USTs located in states with UST financial assurance funds.',
            type: 'text'
        },
        {
            id: 'EM-RM-150a.2-4',
            code: 'EM-RM-150a.2',
            question: 'Describe monitoring, detection, and remediation practices for USTs.',
            type: 'text'
        }
    ],
    'EM-RM-320a.1': [
        {
            id: 'EM-RM-320a.1-1',
            code: 'EM-RM-320a.1',
            question: 'Provide TRIR (per 200,000 hours) for employees and for contractors.',
            type: 'text'
        },
        {
            id: 'EM-RM-320a.1-2',
            code: 'EM-RM-320a.1',
            question: 'Provide fatality rate (per 200,000 hours) for employees and for contractors; include absolute fatalities.',
            type: 'text'
        },
        {
            id: 'EM-RM-320a.1-3',
            code: 'EM-RM-320a.1',
            question: 'Provide NMFR (per 200,000 hours) for employees and for contractors.',
            type: 'text'
        },
        {
            id: 'EM-RM-320a.1-4',
            code: 'EM-RM-320a.1',
            question: 'State total hours worked for employees and for contractors; cite standards used (e.g., OSHA).',
            type: 'text'
        }
    ],
    'EM-RM-320a.2': [
        {
            id: 'EM-RM-320a.2-1',
            code: 'EM-RM-320a.2',
            question: 'Describe the safety management system (e.g., ISO 45001/API RP 754 integration), governance, training, and worker involvement.',
            type: 'text'
        },
        {
            id: 'EM-RM-320a.2-2',
            code: 'EM-RM-320a.2',
            question: 'Explain hazard identification, risk assessment, and change management processes.',
            type: 'text'
        },
        {
            id: 'EM-RM-320a.2-3',
            code: 'EM-RM-320a.2',
            question: 'Summarize leading indicators tracked and how they inform continuous improvement.',
            type: 'text'
        }
    ],
    'EM-RM-410a.1': [
        {
            id: 'EM-RM-410a.1-1',
            code: 'EM-RM-410a.1',
            question: 'Report percentage (%) of RVO met via own production of renewable fuels.',
            type: 'text'
        },
        {
            id: 'EM-RM-410a.1-2',
            code: 'EM-RM-410a.1',
            question: 'Report percentage (%) of RVO met via purchase of separated RINs.',
            type: 'text'
        },
        {
            id: 'EM-RM-410a.1-3',
            code: 'EM-RM-410a.1',
            question: 'Briefly describe compliance approach (e.g., blending strategy, trading).',
            type: 'text'
        }
    ],
    'EM-RM-410a.2': [
        {
            id: 'EM-RM-410a.2-1',
            code: 'EM-RM-410a.2',
            question: 'Provide total addressable market (reporting currency) for advanced biofuels relevant to your operations.',
            type: 'text'
        },
        {
            id: 'EM-RM-410a.2-2',
            code: 'EM-RM-410a.2',
            question: 'Provide your share of that market (%) and basis/method used.',
            type: 'text'
        },
        {
            id: 'EM-RM-410a.2-3',
            code: 'EM-RM-410a.2',
            question: 'Describe associated infrastructure owned/controlled (e.g., renewable diesel/ethanol capacity, blending, terminals).',
            type: 'text'
        }
    ],
    'EM-RM-410a.3': [
        {
            id: 'EM-RM-410a.3-1',
            code: 'EM-RM-410a.3',
            question: 'Report net volume of renewable fuels produced for blending (specify units, e.g., gallons or m³).',
            type: 'text'
        },
        {
            id: 'EM-RM-410a.3-2',
            code: 'EM-RM-410a.3',
            question: 'Report net volume of renewable fuels purchased for blending (same units).',
            type: 'text'
        },
        {
            id: 'EM-RM-410a.3-3',
            code: 'EM-RM-410a.3',
            question: 'Identify principal renewable fuel types (e.g., ethanol, biodiesel, renewable diesel) and blending locations.',
            type: 'text'
        }
    ],
    'EM-RM-520a.1': [
        {
            id: 'EM-RM-520a.1-1',
            code: 'EM-RM-520a.1',
            question: 'Report total monetary losses (reporting currency) from such legal proceedings during the year.',
            type: 'text'
        },
        {
            id: 'EM-RM-520a.1-2',
            code: 'EM-RM-520a.1',
            question: 'Provide the number of proceedings resolved and pending; briefly describe nature and jurisdictions of material cases.',
            type: 'text'
        }
    ],
    'EM-RM-530a.1': [
        {
            id: 'EM-RM-530a.1-1',
            code: 'EM-RM-530a.1',
            question: 'Describe corporate positions on relevant regulations/policy proposals (e.g., fuel specs, renewable fuel standards, carbon pricing).',
            type: 'text'
        },
        {
            id: 'EM-RM-530a.1-2',
            code: 'EM-RM-530a.1',
            question: 'Explain engagement approach (industry associations, direct advocacy), governance/oversight, and alignment with stated climate and environmental commitments.',
            type: 'text'
        },
        {
            id: 'EM-RM-530a.1-3',
            code: 'EM-RM-530a.1',
            question: 'Disclose any significant discrepancies between corporate positions and those of trade associations and how managed.',
            type: 'text'
        }
    ],
    'EM-RM-540a.1': [
        {
            id: 'EM-RM-540a.1-1',
            code: 'EM-RM-540a.1',
            question: 'Report PSE Tier 1 rate and PSE Tier 2 rate (per 200,000 hours), and counts for each tier.',
            type: 'text'
        },
        {
            id: 'EM-RM-540a.1-2',
            code: 'EM-RM-540a.1',
            question: 'Provide total hours worked used as the denominator and standards applied (e.g., API RP 754).',
            type: 'text'
        }
    ],
    'EM-RM-540a.2': [
        {
            id: 'EM-RM-540a.2-1',
            code: 'EM-RM-540a.2',
            question: 'Report Tier 3 "Challenges to Safety Systems" indicator rate (per 200,000 hours) and count.',
            type: 'text'
        },
        {
            id: 'EM-RM-540a.2-2',
            code: 'EM-RM-540a.2',
            question: 'Describe principal system challenges and corrective actions.',
            type: 'text'
        }
    ],
    'EM-RM-540a.3': [
        {
            id: 'EM-RM-540a.3-1',
            code: 'EM-RM-540a.3',
            question: 'Describe Tier 4 indicators tracked (e.g., MOC effectiveness, audit completion, overdue actions).',
            type: 'text'
        },
        {
            id: 'EM-RM-540a.3-2',
            code: 'EM-RM-540a.3',
            question: 'Explain how Tier 4 results are analyzed and used to prevent incidents and improve performance.',
            type: 'text'
        }
    ],
    'EM-RM-000.A': [
        {
            id: 'EM-RM-000.A-1',
            code: 'EM-RM-000.A',
            question: 'Report total refining throughput (barrels of oil equivalent) for the reporting year.',
            type: 'text'
        },
        {
            id: 'EM-RM-000.A-2',
            code: 'EM-RM-000.A',
            question: 'Break down by crude oil vs. other feedstocks, if available.',
            type: 'text'
        }
    ],
    'EM-RM-000.B': [
        {
            id: 'EM-RM-000.B-1',
            code: 'EM-RM-000.B',
            question: 'Report refining operating (operable) capacity (million barrels per calendar day) at year-end.',
            type: 'text'
        },
        {
            id: 'EM-RM-000.B-2',
            code: 'EM-RM-000.B',
            question: 'Identify major facilities and any material changes in capacity during the year.',
            type: 'text'
        }
    ]
};

// Initialize SASB Questionnaire
function initializeSASBQuestionnaire() {
    console.log('Initializing SASB Oil & Gas – Refining & Marketing questionnaire...');
    
    if (!validateUserSelection()) {
        return;
    }
    
    // Generate validation header
    generateValidationHeader();
    
    // Generate SASB HTML structure
    generateSASBHTML();
    
    // Setup event handlers
    setupEventHandlers();
    
    console.log('SASB Oil & Gas – Refining & Marketing questionnaire initialized successfully');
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
                <strong>Category:</strong> ${selectedSasbCategory?.replace('-', ' ').toUpperCase() || 'EXTRACTIVES & MINERALS PROCESSING'} | 
                <strong>Industry:</strong> ${selectedSasbIndustry || 'Oil & Gas – Refining & Marketing'}
            </div>
        </div>
    `;
}

// Generate SASB HTML structure
function generateSASBHTML() {
    const container = document.getElementById('sasb-sections');
    
    if (!container) {
        console.error('SASB sections container not found');
        return;
    }
    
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
        'ghg-emissions': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'air-quality': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'water-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'hazardous-materials': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'workforce-health-safety': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'product-specifications': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'pricing-integrity': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'legal-regulatory': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'critical-incident-risk': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        // Activity Metrics icons
        'refining-throughput': '<path d="M3 3H21V21H3V3ZM5 5V19H19V5H5ZM7 7H17V9H7V7ZM7 11H17V13H7V11ZM7 15H17V17H7V15Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'refining-capacity': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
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
            <h3>Welcome to the SASB Oil & Gas – Refining & Marketing Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Oil & Gas – Refining & Marketing sector. Click on any section in the left sidebar to begin answering questions.</p>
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
function addCustomQuestion() {
    alert('Add custom question functionality would be implemented here.');
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing SASB Oil & Gas – Refining & Marketing questionnaire...');
    initializeSASBQuestionnaire();
});
