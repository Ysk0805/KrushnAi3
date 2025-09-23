// SASB Pulp & Paper Products Questionnaire Script

// SASB Standards Data for Pulp & Paper Products
const sasbStandards = {
    "Greenhouse Gas Emissions": {
        "RR-PP-110a.1 — Gross global Scope 1 emissions": {
            questions: [
                "Report total gross global Scope 1 GHG emissions for the reporting period (metric tons CO₂-e). Exclude offsets/credits. State the organizational boundary approach (equity share, financial control, or operational control).",
                "List the GHGs included (CO₂, CH₄, N₂O, HFCs, PFCs, SF₆, NF₃) and confirm the 100-year GWPs used (e.g., IPCC AR5).",
                "Provide a breakdown of Scope 1 emissions by: (a) stationary combustion, (b) mobile combustion, (c) process emissions, (d) flaring (if applicable), and (e) other (specify).",
                "Disclose biogenic CO₂ emissions separately (metric tons CO₂).",
                "Provide geographic breakdown (country/region) and, if applicable, mill/site-level totals.",
                "Describe calculation/measurement methods (direct measurement, fuel use x emission factors, mass balance), key assumptions, and any material estimation uncertainties.",
                "State whether figures are third-party assured (Y/N), the assurance level (limited/reasonable), scope, and assurer."
            ]
        },
        "RR-PP-110a.2 — Discussion of strategy/plan to manage Scope 1 emissions, targets, and performance": {
            questions: [
                "Describe your short- and long-term strategy/plan to manage Scope 1 emissions (operational scope, geographies, assets/processes covered).",
                "List current, approved targets (absolute or intensity), including base year, base value, target year, target value, and KPI(s).",
                "Explain mechanisms to achieve targets (process efficiency, fuel switching, electrification, CHP/cogeneration, low-carbon fuels, product/process redesign), major capex/opex initiatives, and enabling policies/PPAs.",
                "Provide annual performance against each target (actual vs. pathway), key drivers of change, and corrective actions if off-track.",
                "Identify material risks/opportunities affecting Scope 1 (e.g., carbon pricing, permits, fuel price volatility) and how they are factored into strategy and financial planning.",
                "Summarize governance (management roles, board oversight, incentives linked to Scope 1 goals)."
            ]
        }
    },
    "Air Quality": {
        "RR-PP-120a.1 — Air emissions of the following pollutants: (1) NOx (excluding N₂O), (2) SO₂, (3) volatile organic compounds (VOCs), (4) particulate matter (PM), and (5) hazardous air pollutants (HAPs)": {
            questions: [
                "Report total annual stack and significant fugitive emissions for each pollutant (metric tons): NOx (excl. N₂O), SO₂, VOCs, PM (specify PM₁₀/PM₂.₅ if available), and HAPs (sum; list major constituents if tracked).",
                "Provide measurement/estimation methods for each pollutant (CEMS, stack tests, emission factors), frequency, and QA/QC procedures.",
                "Provide emissions by facility (or major process line) and identify control technologies in place (e.g., low-NOx burners, scrubbers, ESP/baghouse, RTO).",
                "Note any significant changes year-over-year and their drivers (projects, fuel mix, production changes).",
                "State whether figures are third-party assured (Y/N) and scope of assurance."
            ]
        }
    },
    "Energy Management": {
        "RR-PP-130a.1 — (1) Total energy consumed, (2) percentage grid electricity, (3) percentage from biomass, (4) percentage from other renewable energy, (5) total self-generated energy": {
            questions: [
                "Report total energy consumed (GJ) covering all fuels, purchased electricity/steam/heat/cooling, and self-generated energy consumed on-site. State HHV used for fuels.",
                "Report the percentage of total energy that is purchased grid electricity (%). Provide total purchased electricity (MWh) and the conversion to GJ.",
                "Report the percentage of total energy from biomass (%). Describe qualifying biomass sources and any certifications/eligibility criteria (e.g., FSC/PEFC/SFI, RPS-eligible).",
                "Report the percentage of total energy from other (non-biomass) renewable energy (%), including on-site generation and purchased green power/PPAs (confirm RECs/GOs are retained and retired for any claimed renewable electricity).",
                "Report total self-generated energy (GJ). If sold/exported, disclose the amount exported (GJ/MWh).",
                "Provide an energy consumption breakdown by major fuel/type (e.g., biomass, natural gas, fuel oil, coal, purchased electricity, other renewables).",
                "Describe material methodologies, emission factors/conversions, and any material estimation uncertainty.",
                "Discuss risks/uncertainties associated with biomass use (air emissions, regulatory eligibility, sustainability/sourcing transparency) and your risk management practices (standards used, supplier due diligence, monitoring)."
            ]
        }
    },
    "Water Management": {
        "RR-PP-140a.1 — (1) Total water withdrawn, (2) total water consumed, percentage of each in regions with High or Extremely High Baseline Water Stress": {
            questions: [
                "Report total water withdrawn (thousand m³) by source: surface water, groundwater, third-party water (utilities/other), rainwater (if applicable), and other (specify). Identify fresh vs. non-fresh per local definition (or <1,000 ppm TDS).",
                "Report total water consumed (thousand m³) (i.e., not returned to the same catchment due to incorporation, evaporation, or transfer to a different basin/sea).",
                "Using WRI Aqueduct (or equivalent), identify operations in regions with High (40–80%) or Extremely High (>80%) Baseline Water Stress. Provide: a) Percentage of total water withdrawn that occurs in High/Extremely High regions (% of total withdrawn), and b) Percentage of total water consumed that occurs in High/Extremely High regions (% of total consumed).",
                "Provide site-level water withdrawal and consumption for all facilities in High/Extremely High stress regions, including the tool version/date used, catchment names, and coordinates.",
                "Describe methods, meters/estimations, any material data gaps/assumptions, and boundary differences vs. financial reporting.",
                "State whether figures are third-party assured (Y/N), level, and scope."
            ]
        },
        "RR-PP-140a.2 — Description of water management risks and strategies/practices to mitigate": {
            questions: [
                "Describe material water-related risks across withdrawals, consumption, and discharges (availability, quality, permits/compliance, temperature, competing users, seasonal variability, climate change).",
                "Explain potential business impacts (costs, revenues, capacity/continuity, reputation, liabilities) and expected time horizons.",
                "Describe strategies to mitigate risks: efficiency and intensity reduction, closed-loop/recycling, process redesign, alternative sources, treatment upgrades, collaboration with stakeholders, and compliance programs.",
                "Disclose water-related goals/targets (absolute or intensity): base year, base value, target year/value, scope (assets/geographies/processes), and mechanisms (technology, reuse, partnerships). Provide annual progress and performance vs. targets.",
                "Discuss trade-offs or lifecycle impacts of water practices (e.g., energy use, land use, GHG emissions) and why chosen.",
                "Outline governance (roles, oversight), tools used (e.g., WRI Aqueduct, WWF Water Risk Filter), and integration into capital planning."
            ]
        }
    },
    "Supply Chain Management": {
        "RR-PP-430a.1 — Percentage of wood fiber sourced from (1) third-party certified forestlands and percentage to each standard and (2) meeting other fiber sourcing standards and percentage to each standard": {
            questions: [
                "Report the percentage (by weight) of total wood fiber sourced during the period that comes from third-party certified forestlands. Provide a percentage breakdown by standard (as applicable): FSC Forest Management (FSC FM), PEFC Forest Management (incl. endorsed national schemes), SFI Forest Management, ATFS (American Tree Farm System), Other recognized FM standards (specify).",
                "Report the percentage (by weight) of total wood fiber meeting other fiber-sourcing standards, with a percentage breakdown by standard: FSC Controlled Wood, PEFC Controlled Sources, SFI Fiber Sourcing, Other fiber-sourcing standards (specify).",
                "Describe methodologies, mass-balance/credit systems (if used), and how double counting is avoided when fiber meets multiple standards.",
                "Provide geographic sourcing profile for wood fiber (country/region) and key species (if tracked).",
                "For fiber not from certified forestlands or certified to other sourcing standards: describe due-diligence policies and procedures (risk assessments, legality checks, HVC/deforestation screening, supplier audits, grievance/remediation, traceability tools)."
            ]
        },
        "RR-PP-430a.2 — Amount of recycled and recovered fiber procured": {
            questions: [
                "Report total recycled and recovered fiber procured during the period (metric tons), including fiber procured from suppliers and fiber recovered/recirculated internally.",
                "Provide, if available, split by post-consumer vs. pre-consumer recovered fiber (metric tons).",
                "State definitions applied (e.g., SFI recycled content, FSC reclaimed material, PEFC recycled wood & fibres) and how contamination and moisture are handled in weights.",
                "Describe how environmental life-cycle considerations inform decisions to source recycled/recovered vs. virgin fiber (e.g., quality/strength requirements, energy/water/emissions trade-offs, availability, customer/specification constraints).",
                "Describe data collection systems, supplier attestations, and assurance/verification (if any)."
            ]
        }
    },
    "Activity Metrics": {
        "RR-PP-000.A — Pulp production (air-dried metric tons)": {
            questions: [
                "Report total pulp production for the reporting period (air-dried metric tons).",
                "Provide production by mill and by pulp grade (e.g., kraft, mechanical, dissolving) if applicable.",
                "Explain measurement basis (ADT definition, moisture assumptions) and any restatements."
            ]
        },
        "RR-PP-000.B — Paper production (air-dried metric tons)": {
            questions: [
                "Report total paper production for the reporting period (air-dried metric tons).",
                "Provide production by mill and product category (e.g., containerboard, cartonboard, tissue, printing/writing, specialty), if applicable.",
                "Explain measurement basis (ADT definition) and any restatements."
            ]
        },
        "RR-PP-000.C — Total wood fiber sourced (metric tons)": {
            questions: [
                "Report total wood-fiber-based raw materials sourced (metric tons) that are processed to be sold as finished goods (include virgin and recycled; exclude biomass used solely for energy).",
                "Provide breakdown by source category: certified forestlands, other fiber-sourcing standards, recycled/recovered fiber, and other (specify).",
                "Provide geographic breakdown of wood fiber sourcing and key species (if tracked).",
                "Describe data collection methods, supplier declarations, and any third-party assurance."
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
    console.log('Pulp & Paper Products questionnaire initialized');
    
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
    
    if (selectedFramework !== 'SASB' || selectedSasbCategory !== 'renewable-resources' || industryName !== 'Pulp & Paper Products') {
        validationHeader.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="color: #dc3545;">⚠️</span>
                <div>
                    <strong>Industry Mismatch Detected</strong><br>
                    Expected: Renewable Resources & Alternative Energy > Pulp & Paper Products<br>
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
                    Renewable Resources & Alternative Energy > Pulp & Paper Products<br>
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
    localStorage.setItem('pulp-paper-answers', JSON.stringify(answers));
    localStorage.setItem('pulp-paper-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('pulp-paper-answers');
    const savedCustomQuestions = localStorage.getItem('pulp-paper-custom-questions');
    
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
            <h3>Welcome to the SASB Pulp & Paper Products Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Pulp & Paper Products sector. Click on any section in the left sidebar to begin answering questions.</p>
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
