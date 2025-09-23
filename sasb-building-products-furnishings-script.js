// SASB Building Products & Furnishings Questionnaire Script - Completely Separate from GRI Framework
// This file handles only SASB standards and questions for Building Products & Furnishings sector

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
        if (industryData.industryName !== 'Building Products & Furnishings') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Building Products & Furnishings" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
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

// SASB Standards Data Structure for Building Products & Furnishings
const sasbStandardsData = {
    'energy-management': {
        name: 'Energy Management in Manufacturing (CG-BF-130a.1)',
        standards: {
            'energy-metrics': {
                name: 'Metric: CG-BF-130a.1 — (1) Total energy consumed; (2) percentage grid electricity; and (3) percentage renewable',
                disclosures: {
                    'energy-data': 'Energy Consumption and Sources (CG-BF-130a.1)'
                }
            }
        }
    },
    'chemicals-management': {
        name: 'Management of Chemicals in Products (CG-BF-250a.1, CG-BF-250a.2)',
        standards: {
            'chemical-risk-assessment': {
                name: 'Metric: CG-BF-250a.1 — Discussion of processes to assess and manage risks and/or hazards associated with chemicals in products',
                disclosures: {
                    'chemical-processes': 'Chemical Risk Assessment Processes (CG-BF-250a.1)'
                }
            },
            'voc-emissions': {
                name: 'Metric: CG-BF-250a.2 — Percentage of eligible products meeting volatile organic compound (VOC) emissions and content standards',
                disclosures: {
                    'voc-standards': 'VOC Emissions and Content Standards (CG-BF-250a.2)'
                }
            }
        }
    },
    'environmental-impacts': {
        name: 'Product Lifecycle Environmental Impacts (CG-BF-410a.1, CG-BF-410a.2)',
        standards: {
            'lifecycle-management': {
                name: 'Metric: CG-BF-410a.1 — Description of efforts to manage product lifecycle impacts and meet demand for sustainable products',
                disclosures: {
                    'lifecycle-strategy': 'Lifecycle Impact Management (CG-BF-410a.1)'
                }
            },
            'end-of-life-recovery': {
                name: 'Metric: CG-BF-410a.2 — (1) Weight of end-of-life material recovered; (2) percentage of recovered materials recycled',
                disclosures: {
                    'recovery-recycling': 'End-of-Life Recovery and Recycling (CG-BF-410a.2)'
                }
            }
        }
    },
    'wood-supply-chain': {
        name: 'Wood Supply Chain Management (CG-BF-430a.1)',
        standards: {
            'wood-certification': {
                name: 'Metric: CG-BF-430a.1 — (1) Total weight of wood fiber materials purchased; (2) percentage from third-party certified forestlands; (3) percentage by standard; and (4) percentage certified to other wood fiber standards; (5) percentage by standard',
                disclosures: {
                    'wood-sourcing': 'Wood Fiber Sourcing and Certification (CG-BF-430a.1)'
                }
            }
        }
    },
    'activity-metrics': {
        name: 'Activity Metrics (CG-BF-000.A, CG-BF-000.B)',
        standards: {
            'annual-production': {
                name: 'Metric: CG-BF-000.A — Annual production',
                disclosures: {
                    'production-data': 'Annual Production Data (CG-BF-000.A)'
                }
            },
            'facility-area': {
                name: 'Metric: CG-BF-000.B — Area of manufacturing facilities',
                disclosures: {
                    'facility-data': 'Manufacturing Facility Area (CG-BF-000.B)'
                }
            }
        }
    }
};

// Complete Questions Database for Building Products & Furnishings
const sasbQuestionsDB = {
    // Energy Management (CG-BF-130a.1) - 10 questions
    'energy-data': [
        {
            id: 'q1',
            code: 'CG-BF-130a.1',
            question: 'Report total energy consumed for the reporting period, disaggregated by source (e.g., electricity, natural gas, fuel oil, biomass, other) and by region/facility where feasible (units: GJ or MWh).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q2',
            code: 'CG-BF-130a.1',
            question: 'Provide the percentage of electricity sourced from the grid versus self-generated (onsite or contracted), including the calculation boundaries and period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q3',
            code: 'CG-BF-130a.1',
            question: 'Provide the percentage of total energy from renewable sources (e.g., onsite generation, certified PPAs, unbundled/bundled EACs such as RECs/GOs/I-RECs). State market-based vs. location-based results and any instruments\' vintage/matching rules.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q4',
            code: 'CG-BF-130a.1',
            question: 'Describe energy management governance (policies, roles, targets), including enterprise-level energy and intensity targets, baseline year(s), and year-over-year performance.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q5',
            code: 'CG-BF-130a.1',
            question: 'Disclose energy intensity metrics relevant to your operations (e.g., GJ per unit produced, GJ per m² facility area, GJ per revenue), methods, and boundary assumptions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q6',
            code: 'CG-BF-130a.1',
            question: 'Summarize major energy-efficiency projects completed or underway (capex/opex, realized/expected savings, M&V approach, simple payback/IRR).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q7',
            code: 'CG-BF-130a.1',
            question: 'Explain key energy risks and opportunities (price volatility, grid constraints, process electrification, fuel switching) and how they inform capital planning.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q8',
            code: 'CG-BF-130a.1',
            question: 'Describe data collection systems and controls (metering coverage, frequency, QA/QC, internal audit, external assurance if applicable).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q9',
            code: 'CG-BF-130a.1',
            question: 'Disclose onsite generation and storage (capacity, output, technology, % self-consumed, export volumes) and their contribution to renewable percentage.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q10',
            code: 'CG-BF-130a.1',
            question: 'Reconcile any differences between organizational boundaries used for energy reporting vs. financial reporting, noting exclusions and data gaps.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Chemical Risk Assessment (CG-BF-250a.1) - 7 questions
    'chemical-processes': [
        {
            id: 'q11',
            code: 'CG-BF-250a.1',
            question: 'List the chemical regulations, standards, and customer requirements applicable to your products (e.g., REACH, RoHS where relevant, CDPH/CA Section 01350, Greenguard, FloorScore) and how you monitor regulatory changes.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q12',
            code: 'CG-BF-250a.1',
            question: 'Describe your internal product-chemistry governance: ownership, RSL/MRSL scope, update cadence, and how requirements are codified in specifications and supplier contracts.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q13',
            code: 'CG-BF-250a.1',
            question: 'Explain your product chemical hazard/risk assessment methods (e.g., SVHC screening, VOC/aldehyde limits, flame retardants/phthalates policy), lifecycle stages covered, and acceptance criteria.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q14',
            code: 'CG-BF-250a.1',
            question: 'Detail verification and conformance controls: test plans (materials/components/finished goods), sampling frequency, accredited labs, Certificates of Analysis, and change-control protocols.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q15',
            code: 'CG-BF-250a.1',
            question: 'Describe non-conformance management: hold/stop-ship, corrective action plans (CAPA), retesting, supplier escalation/removal, and customer/regulator notifications.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q16',
            code: 'CG-BF-250a.1',
            question: 'Summarize supplier chemical management expectations (inventory registers, worker training, storage/handling, emergency response) and audit/assessment mechanisms.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q17',
            code: 'CG-BF-250a.1',
            question: 'Provide KPIs/targets tracked (e.g., % SKUs assessed against RSL/MRSL, # test failures, % suppliers trained/audited) and improvement initiatives undertaken during the period.',
            type: 'text',
            answer: ''
        }
    ],
    
    // VOC Standards (CG-BF-250a.2) - 7 questions
    'voc-standards': [
        {
            id: 'q18',
            code: 'CG-BF-250a.2',
            question: 'Define "eligible products" and identify the VOC emissions/content standards applied by product category and market (e.g., CDPH/CA 01350, Greenguard/Greenguard Gold, FloorScore, AgBB, Blue Angel).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q19',
            code: 'CG-BF-250a.2',
            question: 'Report the percentage of eligible products by revenue that meet the applicable VOC emissions/content standards, by standard and by product category; provide numerator/denominator and period.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q20',
            code: 'CG-BF-250a.2',
            question: 'Describe test methods and frequency (e.g., chamber testing for emissions, content testing for solvent-borne coatings/adhesives), and labs/certifiers used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q21',
            code: 'CG-BF-250a.2',
            question: 'Explain controls to maintain claims over time (bill-of-materials control, change management for coatings/adhesives, certificate renewal tracking in PLM/ERP).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q22',
            code: 'CG-BF-250a.2',
            question: 'Provide evidence of label/certification use on-pack or in marketing, and your substantiation and review processes to avoid misleading claims.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q23',
            code: 'CG-BF-250a.2',
            question: 'Discuss gaps or exemptions (e.g., legacy SKUs, regions without applicable schemes), plans/timelines to increase coverage, and customer guidance for low-emitting installations.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Lifecycle Impact Management (CG-BF-410a.1) - 7 questions
    'lifecycle-strategy': [
        {
            id: 'q24',
            code: 'CG-BF-410a.1',
            question: 'Describe your lifecycle strategy (design, sourcing, manufacturing, distribution, use, end-of-life), including tools used (LCA/EPDs, eco-design guidelines, circular design principles).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q25',
            code: 'CG-BF-410a.1',
            question: 'List relevant product sustainability certifications/labels pursued (e.g., EPD, Cradle to Cradle Certified®, Indoor Advantage Gold, FSC/PEFC for wood components) and scope by product line.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q26',
            code: 'CG-BF-410a.1',
            question: 'Explain material selection strategies to reduce impacts (recycled content, bio-based inputs, low-formaldehyde resins, solvent-free coatings) and trade-off decision criteria.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q27',
            code: 'CG-BF-410a.1',
            question: 'Describe durability/repairability approaches (design for disassembly, modular components, spare parts availability, repair networks) and how they extend product life.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q28',
            code: 'CG-BF-410a.1',
            question: 'Outline initiatives to reduce impacts in logistics and installation (packaging optimization, mode shifting, installer guidance on adhesives/finishes with low emissions).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q29',
            code: 'CG-BF-410a.1',
            question: 'Provide quantitative targets/indicators (e.g., % SKUs with EPDs, average recycled content by category, % low-emitting certifications) and progress vs. baseline.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q30',
            code: 'CG-BF-410a.1',
            question: 'Summarize customer/market demand drivers (green building standards, corporate procurements) and how product roadmaps align to these requirements.',
            type: 'text',
            answer: ''
        }
    ],
    
    // End-of-Life Recovery (CG-BF-410a.2) - 6 questions
    'recovery-recycling': [
        {
            id: 'q31',
            code: 'CG-BF-410a.2',
            question: 'Quantify end-of-life materials recovered during the reporting period (metric tons), by product/material type and geography; disclose collection channels (take-back, installer returns, retail/partner collection, EPR).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q32',
            code: 'CG-BF-410a.2',
            question: 'Report the percentage of recovered materials that were recycled (vs. reused, refurbished, energy recovery, disposal), by material type.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q33',
            code: 'CG-BF-410a.2',
            question: 'Describe program design (voluntary vs. mandatory/EPR), roles of partners (recyclers, logistics providers), consumer/installer participation mechanisms, and contamination controls.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q34',
            code: 'CG-BF-410a.2',
            question: 'Explain verification and mass-balance/accounting methods used to substantiate recovery and recycling claims; include third-party assurance if applicable.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q35',
            code: 'CG-BF-410a.2',
            question: 'Identify barriers and improvement plans (design changes to aid separation, label standards, take-back incentives, infrastructure constraints) and targets for future periods.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q36',
            code: 'CG-BF-410a.2',
            question: 'Provide case studies where design changes or partnerships increased recovery/recycling rates, with quantified outcomes.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Wood Supply Chain (CG-BF-430a.1) - 10 questions
    'wood-sourcing': [
        {
            id: 'q37',
            code: 'CG-BF-430a.1',
            question: 'Report total weight of wood fiber materials purchased during the period (units: metric tons, oven-dry tons, or m³—specify), disaggregated by product category and region where feasible.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q38',
            code: 'CG-BF-430a.1',
            question: 'Disclose the percentage of wood fiber purchased from third-party certified forestlands, by certification standard (e.g., FSC, PEFC, SFI, ATFS) and geography.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q39',
            code: 'CG-BF-430a.1',
            question: 'Disclose the percentage of total wood fiber purchased that is certified to other wood fiber standards (e.g., legality/verification schemes such as SVLK, PEFC Controlled Sources), by standard and geography.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q40',
            code: 'CG-BF-430a.1',
            question: 'Describe chain-of-custody systems (FSC/PEFC COC, due-diligence systems), coverage across facilities/suppliers, and results of audits/non-conformities and corrective actions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q41',
            code: 'CG-BF-430a.1',
            question: 'Explain sourcing policies on deforestation- and conversion-free procurement, high conservation values, indigenous/community rights, and how you assess supplier compliance (risk screening, on-site audits, remote sensing).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q42',
            code: 'CG-BF-430a.1',
            question: 'Provide traceability levels achieved (to forest management unit, concession, regional) and the % volume covered; describe tools/data sources used to verify origin.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q43',
            code: 'CG-BF-430a.1',
            question: 'Identify exposure to high-risk geographies or species and your mitigation actions (supplier diversification, expanded verification, moratoria, collaboration with NGOs/peers).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q44',
            code: 'CG-BF-430a.1',
            question: 'Summarize supplier engagement and capacity-building (training, incentives, improvement plans) and how performance influences sourcing decisions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q45',
            code: 'CG-BF-430a.1',
            question: 'Provide time-bound targets (e.g., % certified/verified wood by year, zero-deforestation date) and progress against baseline; explain any variances.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q46',
            code: 'CG-BF-430a.1',
            question: 'Describe grievance and remediation mechanisms for wood sourcing complaints and how outcomes are communicated to stakeholders.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Annual Production (CG-BF-000.A) - 5 questions
    'production-data': [
        {
            id: 'q47',
            code: 'CG-BF-000.A',
            question: 'Report total annual production (number of units) for the reporting period, disaggregated by major product categories (e.g., flooring, panels, furniture, doors/windows) and by region if material.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q48',
            code: 'CG-BF-000.A',
            question: 'Define what constitutes a "unit" for each category; explain treatment of kits/bundles, rework, and service replacements.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q49',
            code: 'CG-BF-000.A',
            question: 'Reconcile production units to shipments/sales where feasible (bridge for inventory, scrap, consignment) and explain any estimates.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q50',
            code: 'CG-BF-000.A',
            question: 'Provide prior-year comparatives and discuss significant mix changes that affect other metrics (e.g., VOC eligibility, wood content, end-of-life programs).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q51',
            code: 'CG-BF-000.A',
            question: 'Describe systems and controls used to compile production data (ERP/MES sources, QA/QC, internal audit) and any external assurance.',
            type: 'text',
            answer: ''
        }
    ],
    
    // Facility Area (CG-BF-000.B) - 5 questions
    'facility-data': [
        {
            id: 'q52',
            code: 'CG-BF-000.B',
            question: 'Disclose total area of manufacturing facilities (e.g., m² or ft²) at period end, and by facility type (primary manufacturing, finishing/coating, assembly) and region.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q53',
            code: 'CG-BF-000.B',
            question: 'Explain boundary conditions (owned/leased, JV/contract facilities included or excluded) and any material changes during the period (acquisitions, closures, expansions).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q54',
            code: 'CG-BF-000.B',
            question: 'Describe how facility area is used for intensity calculations (e.g., energy per m²) and the implications for performance trends.',
            type: 'text',
            answer: ''
        },
        {
            id: 'q55',
            code: 'CG-BF-000.B',
            question: 'Provide mapping between facility area and operational footprints relevant to other disclosures (e.g., wood COC coverage, VOC-emitting processes, end-of-life logistics hubs).',
            type: 'text',
            answer: ''
        },
        {
            id: 'q56',
            code: 'CG-BF-000.B',
            question: 'Summarize plans that may materially change area (capacity projects, consolidations) and expected effects on energy use, emissions, and supply chain oversight.',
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
        'energy-management': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'chemicals-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'environmental-impacts': '<path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" fill="none"/>',
        'wood-supply-chain': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M9 19V13H15V19M9 19H15M9 19V7H15V7M9 7V3H15V3M9 3H15" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Get standard icon
function getStandardIcon(categoryId) {
    const icons = {
        'energy-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'chemicals-management': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'environmental-impacts': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'wood-supply-chain': '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        'activity-metrics': '<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId] || ''}</svg>`;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSASBQuestionnaire);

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
            <p>Please provide detailed responses to the following SASB-aligned questions for the Building Products & Furnishings sector.</p>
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
        'energy-data': 'Energy Consumption and Sources (CG-BF-130a.1)',
        'chemical-processes': 'Chemical Risk Assessment Processes (CG-BF-250a.1)',
        'voc-standards': 'VOC Emissions and Content Standards (CG-BF-250a.2)',
        'lifecycle-strategy': 'Lifecycle Impact Management (CG-BF-410a.1)',
        'recovery-recycling': 'End-of-Life Recovery and Recycling (CG-BF-410a.2)',
        'wood-sourcing': 'Wood Fiber Sourcing and Certification (CG-BF-430a.1)',
        'production-data': 'Annual Production Data (CG-BF-000.A)',
        'facility-data': 'Manufacturing Facility Area (CG-BF-000.B)'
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
            <p>Select a section from the left sidebar to begin answering SASB-specific questions for the Building Products & Furnishings sector. Each section covers different aspects of sustainability reporting as mandated by the Sustainability Accounting Standards Board.</p>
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
    const answers = JSON.parse(localStorage.getItem('sasbBuildingProductsAnswers') || '{}');
    answers[questionId] = answer;
    localStorage.setItem('sasbBuildingProductsAnswers', JSON.stringify(answers));
}

// Load saved answers
function loadSavedAnswers() {
    // This function is called during initialization
    // Individual answers are loaded when questions are displayed
}

// Load saved answers for a specific disclosure
function loadSavedAnswersForDisclosure(disclosureId) {
    const answers = JSON.parse(localStorage.getItem('sasbBuildingProductsAnswers') || '{}');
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
    
    localStorage.setItem('sasbBuildingProductsAnswers', JSON.stringify(answers));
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
