// SASB Containers & Packaging Questionnaire Script

// SASB Standards Data for Containers & Packaging
const sasbStandards = {
    "Greenhouse Gas Emissions": {
        "RT-CP-110a.1 — Gross global Scope 1 emissions, percentage covered under emissions-limiting regulations": {
            questions: [
                "State total gross global Scope 1 greenhouse gas emissions (t CO₂-e) for the reporting period.",
                "Specify the percentage of Scope 1 emissions covered by emissions-limiting regulations (e.g., cap-and-trade, carbon taxes) and list the relevant schemes.",
                "Define organisational and operational boundaries (equity share/control approach, facilities in scope) and any changes from the prior period.",
                "Identify methodologies and emission factors used (e.g., GHG Protocol, IPCC GWPs), data sources (CEMS, mass balance), and treatment of biogenic CO₂.",
                "Disaggregate Scope 1 emissions by major source (stationary combustion, process, mobile) and by geography where material.",
                "Explain material year-over-year variances (≥10%) and key drivers (volume, fuel mix, efficiency, acquisitions/divestitures, methodology changes).",
                "Describe internal controls and third-party assurance applied to Scope 1 data (scope, provider, conclusions)."
            ]
        },
        "RT-CP-110a.2 — Discussion of long- and short-term strategy or plan to manage Scope 1 emissions, emissions-reduction targets, and analysis of performance against those targets": {
            questions: [
                "Disclose Scope 1 emissions-reduction targets (absolute or intensity), including base year, baseline value, target value, and target year.",
                "Describe the strategy and key levers to achieve targets (e.g., fuel switching, process upgrades, heat recovery, electrification, onsite renewables).",
                "Quantify progress against targets for the reporting year (absolute change and/or intensity improvement) and explain variances to interim plans.",
                "Provide capital expenditures and OPEX linked to Scope 1 reduction initiatives, with expected payback/IRR where available.",
                "Describe governance for climate strategy (management responsibilities, board oversight, incentives) and integration into budgeting and project gating.",
                "Explain dependencies and risks (policy, technology, supply, permitting) that could affect target achievement and contingency measures.",
                "Indicate whether targets are validated/aligned with external frameworks (e.g., SBTi or jurisdictional pathways) and any recalculations to base year."
            ]
        }
    },
    "Energy Management": {
        "RT-CP-130a.1 — (1) Total energy consumed, (2) percentage grid electricity, (3) percentage renewable and (4) total self-generated energy": {
            questions: [
                "Report total energy consumed (GJ) and total electricity consumed (MWh), with reporting boundary consistent with financial consolidation.",
                "Disclose percentage of total energy from purchased grid electricity and percentage from renewable energy (contracted and self-generated).",
                "Report total self-generated energy (GJ) and identify sources (cogeneration, waste heat, biomass, solar, wind).",
                "Provide energy mix by source (natural gas, other fuels, electricity—grid vs. onsite, renewables) and by major site where material.",
                "Present energy intensity (e.g., GJ per metric ton of output) for key product lines and discuss methodology/denominators.",
                "Describe significant energy-efficiency projects commissioned this period and quantify annualized savings (GJ and % of baseline).",
                "Explain material year-over-year changes (≥10%) in total energy consumption and mix (production volume, efficiency, weather, fuel pricing).",
                "Outline energy data collection systems, metering coverage, estimation methods, and any third-party assurance."
            ]
        }
    },
    "Water Management": {
        "RT-CP-140a.1 — (1) Total water withdrawn, (2) total water consumed; percentage of each in regions with High or Extremely High Baseline Water Stress": {
            questions: [
                "Report total water withdrawn (m³) by source (surface, groundwater, third-party, reclaimed) and total water consumed (m³).",
                "State the percentage of water withdrawn and consumed in regions with High or Extremely High Baseline Water Stress and identify the screening tool(s) used.",
                "Provide site-level disaggregation for facilities representing ≥80% of total consumption or all sites in high-stress regions.",
                "Describe re-use/recycling within operations (m³ and %) and process steps where water is recirculated.",
                "Explain water-intensity metrics used (e.g., m³ per metric ton of substrate) and trends versus prior year.",
                "Detail major withdrawals/consumption from shared watersheds and stakeholder engagement on allocation.",
                "Explain material year-over-year variances (≥10%) in withdrawal/consumption and underlying drivers (production mix, efficiency projects, weather).",
                "Describe data controls, metering, estimation, and any external assurance."
            ]
        },
        "RT-CP-140a.2 — Description of water management risks and discussion of strategies and practices to mitigate those risks": {
            questions: [
                "Identify key water-related risks (physical scarcity/quality, regulatory, reputational) across the portfolio and time horizons.",
                "Describe risk assessment processes (tools, thresholds, frequency) and integration into enterprise risk management and capital planning.",
                "Outline mitigation strategies (efficiency, alternative sourcing, storage, treatment upgrades, reuse) and site-specific actions in high-stress regions.",
                "Quantify outcomes where possible (m³ saved, % intensity improvement, capex deployed) and link to targets.",
                "Describe supplier engagement on water risks for fibre, glass, metal, polymers, and major chemical inputs.",
                "Summarize contingency and incident response plans for droughts, floods, and contamination events.",
                "Explain governance, roles, and performance monitoring (KPIs, thresholds, escalation)."
            ]
        },
        "RT-CP-140a.3 — Number of incidents of non-compliance associated with water quality permits, standards and regulations": {
            questions: [
                "Disclose total number of water-related non-compliance incidents for the period and classify by type (permit exceedance, unpermitted discharge, other).",
                "Provide regulatory context, enforcement outcomes (notices, fines, penalties), and corrective actions for each material incident.",
                "Indicate recurrence status and preventative measures implemented (process changes, training, monitoring upgrades).",
                "Describe incident detection methods and reporting timelines to authorities.",
                "Explain changes to controls following incidents (policy updates, engineering controls, verification)."
            ]
        }
    },
    "Waste Management": {
        "RT-CP-150a.1 — Amount of waste generated, percentage hazardous and percentage recycled": {
            questions: [
                "Report total waste generated (metric tons), total hazardous waste (metric tons and % of total), and total recycled (metric tons and % of total).",
                "Define hazardous waste by applicable jurisdictional definitions and list jurisdictions covered.",
                "Disaggregate waste by disposition (recycled, reused, recovered energy, composted, landfilled, incinerated without energy recovery) and by major site.",
                "Provide principal hazardous waste streams and treatment methods (e.g., solvent recovery, neutralization) and any cross-border shipments.",
                "Explain year-over-year changes (≥10%) in total waste, hazardous share, and recycling rate, with key drivers.",
                "Describe waste minimization programs (source reduction, process redesign, material substitution) and quantified outcomes.",
                "Outline due diligence for offsite waste vendors (qualification, audits, chain-of-custody).",
                "Describe data capture systems, estimation methods, and any third-party assurance."
            ]
        }
    },
    "Supply Chain Management": {
        "RT-CP-430a.1 — Total wood fibre procured; percentage from certified sources": {
            questions: [
                "Report total wood-fibre-based raw materials procured (metric tons) for the period.",
                "Disclose the percentage of wood fibre from certified sources and identify certification schemes used (e.g., FSC, PEFC, SFI), with % by scheme.",
                "Provide breakdown of wood fibre by source type (virgin, recycled, controlled wood/controlled sources) and by geography where material.",
                "Describe due-diligence processes for legality and sustainability (traceability, supplier risk screening, audits).",
                "Explain policies and contractual requirements for certification, including coverage targets and exceptions.",
                "Report any significant controversies or allegations regarding fibre sourcing and remediation actions.",
                "Describe systems for chain-of-custody and mass-balance claims and their assurance status.",
                "Explain year-over-year changes (≥10%) in certified percentage and drivers (supplier changes, availability, pricing, customer requirements)."
            ]
        },
        "RT-CP-430a.2 — Total aluminium purchased; percentage from certified sources": {
            questions: [
                "Report total aluminium purchased (metric tons) and the percentage sourced from certified programmes; specify the certification programme(s) used.",
                "Disaggregate aluminium purchases by form (sheet, coil, can-stock, ingot) and geography where material.",
                "Describe supplier qualification, traceability/chain-of-custody processes, and audits for certified aluminium.",
                "Explain integration of certification criteria into procurement (contract clauses, scorecards) and coverage targets.",
                "Provide information on recycled aluminium content where available and its relationship to certification claims.",
                "Explain year-over-year changes (≥10%) in certified percentage and key drivers (market availability, price differentials, customer specifications)."
            ]
        }
    },
    "Air Quality": {
        "RT-CP-120a.1 — Air emissions of: (1) NOx (excluding N₂O), (2) SOx, (3) VOCs, and (4) PM": {
            questions: [
                "Report total annual emissions (metric tons) of (a) NOx (excluding N₂O), (b) SOx, (c) VOCs, and (d) particulate matter (PM), with organizational boundary and facilities in scope.",
                "Describe measurement/estimation methods for each pollutant (e.g., CEMS, stack testing, emission factors), data frequency, and any material assumptions.",
                "Provide emission intensity for each pollutant (e.g., kg per metric ton of production) and explain methodology and denominators used.",
                "Disaggregate emissions by major source (process, combustion, fugitives) and by region/site where material; note controls installed (e.g., SCR/SNCR, scrubbers, oxidizers, filters).",
                "Identify any exceedances of permitted limits or significant air incidents during the period and summarize root causes, corrective and preventive actions.",
                "Explain material year-over-year changes (≥10%) for any pollutant and key drivers (volume, fuel mix, process changes, abatement projects, methodology).",
                "State whether air emissions data are externally assured; include scope, level, standard, and assurance provider."
            ]
        }
    },
    "Product Safety": {
        "RT-CP-250a.1 — Number of recalls issued, total units recalled": {
            questions: [
                "State the number of product safety recalls issued during the reporting period and total units recalled; describe product type, geography, and initiating authority (regulator vs. voluntary).",
                "Summarize root causes for each recall (e.g., food-contact non-compliance, contamination risk, labeling/claims), timelines from detection to action, and remediation steps.",
                "Describe how recall learnings have been embedded into design/controls (e.g., specification updates, supplier changes, process validation), and the status of any corrective actions.",
                "Disclose financial and operational impacts where material (write-offs, returns, penalties), and any litigation outcomes or settlements concluded in the period."
            ]
        },
        "RT-CP-250a.2 — Discussion of process to identify and manage emerging materials and chemicals of concern": {
            questions: [
                "Describe governance and procedures to identify and assess emerging materials/chemicals of concern (regulatory horizon scanning, customer restricted substance lists, toxicology review).",
                "Explain product stewardship and compliance processes (e.g., food-contact migration testing, NIAS assessments, Proposition 65/REACH/CLP compliance), including decision criteria for approval/phase-out.",
                "Outline supplier due diligence and data requirements (SDS/DoC, CoA, full material disclosure), audit cadence, and escalation for non-conformance.",
                "Provide examples from the period of substances mitigated/substituted, including rationale, alternatives evaluated, and communication to customers/regulators.",
                "Describe training, change control, and lifecycle documentation (specification control, MOC) ensuring ongoing product safety and regulatory alignment."
            ]
        }
    },
    "Product Lifecycle Management": {
        "RT-CP-410a.1 — Percentage of raw materials from: (1) recycled content, (2) renewable resources, and (3) renewable and recycled content": {
            questions: [
                "Report the percentage (by weight) of raw materials that are from: (1) recycled content, (2) renewable resources, and (3) renewable and recycled content; define each category and calculation boundary.",
                "Provide disaggregation by substrate (paper/wood fibre, glass, metal, plastic) and by major product lines; explain allocation methods for multi-material products.",
                "Describe data sources and controls (chain-of-custody, supplier attestations, certification claims), and any third-party assurance of recycled/renewable content.",
                "Explain year-over-year changes (≥5 percentage points) in any category and key drivers (supplier availability, customer specs, technology changes)."
            ]
        },
        "RT-CP-410a.2 — Revenue from products that are reusable, recyclable, and/or compostable": {
            questions: [
                "Disclose revenue (reporting currency) and percentage of total revenue from products that are reusable, recyclable, and/or compostable; define eligibility criteria and applicable standards.",
                "Provide revenue breakdown by attribute (reusable vs. recyclable vs. compostable) and by substrate; clarify treatment of products meeting multiple attributes.",
                "Describe methodologies and evidence for recyclability/compostability claims (design for recycling, curbside acceptance, certified compostability, actual end-of-life pathways).",
                "Explain initiatives undertaken to increase revenue share from these products (design changes, customer collaborations, certifications) and quantify results where possible."
            ]
        },
        "RT-CP-410a.3 — Discussion of strategies to reduce the environmental impact of packaging throughout its lifecycle": {
            questions: [
                "Describe lifecycle strategy and targets (design for reduction, lightweighting, modularity, reuse models, recycled content targets, elimination of problematic materials).",
                "Summarize circularity and end-of-life programs (design for recycling, take-back/EPR participation, reuse pilots), including geographies covered and performance indicators.",
                "Discuss LCA/footprint methods used to inform design choices (system boundaries, functional units, impact categories) and how results influence product development.",
                "Provide case studies from the period showing measurable environmental impact reduction (e.g., % weight reduction, GHG or water savings per functional unit).",
                "Explain trade-off management (product performance, safety/compliance, customer requirements) and how decisions are governed and documented."
            ]
        }
    },
    "Activity Metrics": {
        "RT-CP-000.A — Amount of production, by substrate": {
            questions: [
                "Report total production (metric tons) for the reporting period, disaggregated by substrate (paper/wood fibre, glass, metal, plastic).",
                "Provide definitions and inclusions (finished/semi-finished goods, tolling) and reconcile to shipped volumes where relevant.",
                "Disclose methodology for measuring production and any estimation applied.",
                "Explain material changes (≥10%) by substrate versus prior year and key drivers (mix, capacity changes, demand)."
            ]
        },
        "RT-CP-000.B — Percentage of production as: (1) paper/wood, (2) glass, (3) metal, and (4) plastic": {
            questions: [
                "Report the percentage of production by substrate category for the period (percentage by revenue), summing to 100%.",
                "Describe the basis of calculation (revenue recognition, currency, average selling prices) and how mixed-material products are allocated.",
                "Provide a two-year comparison of substrate percentages and explain notable shifts in product mix."
            ]
        },
        "RT-CP-000.C — Number of employees": {
            questions: [
                "Report total number of employees at period end and average headcount over the period, with split by permanent/temporary and region where available.",
                "Describe consolidation approach for headcount (entities included/excluded) and any major changes due to M&A or restructuring.",
                "Provide contractor workforce numbers if tracked and material to operations.",
                "Explain headcount changes (≥10%) versus prior year and operational implications (capacity, safety coverage, training)."
            ]
        }
    }
};

// Global variables
let currentSection = null;
let currentStandard = null;
let customQuestions = [];
let answers = {};

// Initialize the questionnaire
document.addEventListener('DOMContentLoaded', function() {
    console.log('Containers & Packaging questionnaire initialized');
    
    // Validate industry selection
    validateIndustrySelection();
    
    // Render SASB sections
    renderSasbSections();
    
    // Load saved answers
    loadAnswers();
    
    // Add event listeners
    setupEventListeners();
});

// Validate industry selection
function validateIndustrySelection() {
    const selectedFramework = localStorage.getItem('selectedFramework');
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    const validationHeader = document.getElementById('validation-header');
    
    // Parse the selectedSasbIndustry if it's a JSON string
    let industryName = selectedSasbIndustry;
    if (selectedSasbIndustry && selectedSasbIndustry.startsWith('{')) {
        try {
            const industryObj = JSON.parse(selectedSasbIndustry);
            industryName = industryObj.industryName || industryObj.industry;
        } catch (e) {
            console.error('Error parsing selectedSasbIndustry:', e);
        }
    }
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'resource-transformation' || industryName !== 'Containers & Packaging') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Resource Transformation > Containers & Packaging<br>
                    Found: ${selectedFramework} > ${selectedSasbCategory} > ${industryName || 'None'}<br>
                    <small>Please return to the selection page and choose the correct industry.</small>
                </div>
            </div>
        `;
        validationHeader.className = 'validation-header error';
    } else {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #28a745;">✅</span>
                <div>
                    <strong>Industry Selection Validated</strong><br>
                    Resource Transformation > Containers & Packaging<br>
                    <small>You are viewing the correct questionnaire for your selected industry.</small>
                </div>
            </div>
        `;
        validationHeader.className = 'validation-header';
    }
}

// Render SASB sections in sidebar
function renderSasbSections() {
    const sectionsContainer = document.getElementById('sasb-sections');
    
    // Clear loading message
    sectionsContainer.innerHTML = '';
    
    // Add disclosure topics
    const disclosureTopics = document.createElement('div');
    disclosureTopics.className = 'category-header';
    disclosureTopics.innerHTML = '<h4>Disclosure Topics</h4>';
    sectionsContainer.appendChild(disclosureTopics);
    
    Object.keys(sasbStandards).forEach(sectionName => {
        if (sectionName !== 'Activity Metrics') {
            const sectionElement = createSectionElement(sectionName);
            sectionsContainer.appendChild(sectionElement);
        }
    });
    
    // Add activity metrics
    const activityMetrics = document.createElement('div');
    activityMetrics.className = 'category-header';
    activityMetrics.innerHTML = '<h4>Activity Metrics</h4>';
    sectionsContainer.appendChild(activityMetrics);
    
    const activityMetricsSection = createSectionElement('Activity Metrics');
    sectionsContainer.appendChild(activityMetricsSection);
}

// Create section element
function createSectionElement(sectionName) {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'sasb-section';
    
    const sectionHeader = document.createElement('div');
    sectionHeader.className = 'section-header';
    sectionHeader.onclick = () => toggleSection(sectionName);
    
    sectionHeader.innerHTML = `
        <div class="section-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
        <span>${sectionName}</span>
        <div class="expand-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
    `;
    
    const subStandards = document.createElement('div');
    subStandards.className = 'sub-standards';
    subStandards.style.display = 'none';
    
    Object.keys(sasbStandards[sectionName]).forEach(standardKey => {
        const standard = sasbStandards[sectionName][standardKey];
        const disclosureDiv = document.createElement('div');
        disclosureDiv.className = 'disclosure-type';
        disclosureDiv.onclick = (e) => {
            e.stopPropagation();
            showQuestions(sectionName, standardKey, standard);
        };
        
        disclosureDiv.innerHTML = `
            <div class="disclosure-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <span>${standardKey}</span>
        `;
        
        subStandards.appendChild(disclosureDiv);
    });
    
    sectionDiv.appendChild(sectionHeader);
    sectionDiv.appendChild(subStandards);
    
    return sectionDiv;
}

// Toggle section expansion
function toggleSection(sectionName) {
    const sectionElement = event.currentTarget.closest('.sasb-section');
    const subStandards = sectionElement.querySelector('.sub-standards');
    const header = sectionElement.querySelector('.section-header');
    
    if (subStandards.style.display === 'none') {
        subStandards.style.display = 'block';
        header.classList.add('expanded');
    } else {
        subStandards.style.display = 'none';
        header.classList.remove('expanded');
    }
}

// Show questions for selected standard
function showQuestions(sectionName, standardKey, standard) {
    currentSection = sectionName;
    currentStandard = standardKey;
    
    // Extract code from the key (everything before the first " — ")
    const standardCode = standardKey.split(' — ')[0];
    
    // Update content header
    document.getElementById('content-title').textContent = standardKey;
    document.getElementById('content-description').textContent = `Answer the following questions for ${standardCode}`;
    
    // Render questions
    const questionsContainer = document.getElementById('questions-container');
    questionsContainer.innerHTML = '';
    
    standard.questions.forEach((question, index) => {
        const questionElement = createQuestionElement(standardCode, index, question);
        questionsContainer.appendChild(questionElement);
    });
    
    // Add section actions
    const sectionActions = document.createElement('div');
    sectionActions.className = 'section-actions';
    sectionActions.innerHTML = `
        <button class="btn btn-secondary" onclick="backToSections()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Back to Sections
        </button>
        <div style="display: flex; gap: 1rem;">
            <button class="btn-add-question" onclick="addCustomQuestion()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Add Question
            </button>
            <button class="btn btn-primary" onclick="saveAnswers()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16L21 8V19C21 20.1046 20.1046 21 19 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M17 21V13H7V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M7 3V8H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Save Answers
            </button>
        </div>
    `;
    questionsContainer.appendChild(sectionActions);
}

// Create question element
function createQuestionElement(standardCode, questionIndex, questionText) {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    questionDiv.id = `question-${standardCode}-${questionIndex}`;
    
    const answerKey = `${standardCode}-${questionIndex}`;
    const savedAnswer = answers[answerKey] || '';
    
    questionDiv.innerHTML = `
        <div class="question-header">
            <div class="question-code">${standardCode}</div>
            <div class="question-text">${questionText}</div>
        </div>
        <textarea 
            class="answer-input" 
            placeholder="Enter your answer here..."
            data-question-id="${answerKey}"
        >${savedAnswer}</textarea>
        <div class="question-actions">
            <button class="btn btn-outline" onclick="editQuestion('${answerKey}')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Edit
            </button>
            <button class="btn btn-secondary" onclick="markNotRelevant('${answerKey}')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Not Relevant
            </button>
        </div>
    `;
    
    return questionDiv;
}

// Edit question text
function editQuestion(questionId) {
    const questionElement = document.getElementById(`question-${questionId}`);
    const questionText = questionElement.querySelector('.question-text');
    const currentText = questionText.textContent;
    
    const newText = prompt('Edit question text:', currentText);
    if (newText && newText.trim() !== currentText) {
        questionText.textContent = newText.trim();
        // Save the edited question
        answers[`${questionId}-edited`] = newText.trim();
        saveAnswers();
    }
}

// Mark question as not relevant
function markNotRelevant(questionId) {
    const questionElement = document.getElementById(`question-${questionId}`);
    const answerInput = questionElement.querySelector('.answer-input');
    
    answerInput.value = 'Not Relevant';
    answerInput.style.backgroundColor = '#f8f9fa';
    answerInput.style.color = '#6c757d';
    answerInput.disabled = true;
    
    // Save the answer
    answers[questionId] = 'Not Relevant';
    saveAnswers();
}

// Add custom question
function addCustomQuestion() {
    const questionText = prompt('Enter your custom question:');
    if (questionText && questionText.trim()) {
        const customQuestionId = `custom-${Date.now()}`;
        customQuestions.push({
            id: customQuestionId,
            text: questionText.trim(),
            standard: currentStandard || 'Custom'
        });
        
        // Add to current questions display
        const questionsContainer = document.getElementById('questions-container');
        const sectionActions = questionsContainer.querySelector('.section-actions');
        
        const customQuestionElement = createQuestionElement('CUSTOM', customQuestions.length - 1, questionText.trim());
        customQuestionElement.id = `question-${customQuestionId}`;
        customQuestionElement.querySelector('.question-code').textContent = 'CUSTOM';
        
        questionsContainer.insertBefore(customQuestionElement, sectionActions);
    }
}

// Save answers
function saveAnswers() {
    // Collect all answers
    const answerInputs = document.querySelectorAll('.answer-input');
    answerInputs.forEach(input => {
        const questionId = input.getAttribute('data-question-id');
        if (questionId) {
            answers[questionId] = input.value;
        }
    });
    
    // Save to localStorage
    localStorage.setItem('containers-packaging-answers', JSON.stringify(answers));
    localStorage.setItem('containers-packaging-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('containers-packaging-answers');
    const savedCustomQuestions = localStorage.getItem('containers-packaging-custom-questions');
    
    if (savedAnswers) {
        answers = JSON.parse(savedAnswers);
    }
    
    if (savedCustomQuestions) {
        customQuestions = JSON.parse(savedCustomQuestions);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Auto-save on input change
    document.addEventListener('input', function(e) {
        if (e.target.classList.contains('answer-input')) {
            const questionId = e.target.getAttribute('data-question-id');
            if (questionId) {
                answers[questionId] = e.target.value;
            }
        }
    });
}

// Back to sections (show welcome message)
function backToSections() {
    // Update content header
    document.getElementById('content-title').textContent = 'Select a section to begin';
    document.getElementById('content-description').textContent = 'Choose a disclosure topic or activity metric from the left sidebar to view and answer questions.';
    
    // Show welcome message
    const questionsContainer = document.getElementById('questions-container');
    questionsContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#FF6B35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to the SASB Containers & Packaging Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Containers & Packaging sector. Click on any section in the left sidebar to begin answering questions.</p>
        </div>
    `;
    
    // Reset current section
    currentSection = null;
    currentStandard = null;
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
}
